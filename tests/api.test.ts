import assert from 'node:assert/strict';
import { GET as healthGET } from '../src/app/api/health/route';
import { POST as loginPOST } from '../src/app/api/auth/login/route';
import { GET as meGET } from '../src/app/api/auth/me/route';
import { GET as statsGET } from '../src/app/api/dashboard/stats/route';
import { GET as customersGET, POST as customersPOST } from '../src/app/api/customers/route';
import { POST as customerNotePOST } from '../src/app/api/customers/[id]/notes/route';
import { GET as productsGET, POST as productsPOST } from '../src/app/api/products/route';
import { GET as productByIdGET } from '../src/app/api/products/[id]/route';
import { POST as stockPOST } from '../src/app/api/stock/movement/route';
import { GET as stockListGET } from '../src/app/api/stock/movements/route';
import { GET as ordersGET, POST as ordersPOST } from '../src/app/api/orders/route';
import { PUT as orderStatusPUT } from '../src/app/api/orders/[id]/status/route';

function makeRequest(
  path: string,
  options: { method?: string; body?: unknown; token?: string } = {}
): Request {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  return new Request(`http://localhost:3000${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

async function loginAs(email: string, password: string): Promise<string> {
  const res = await loginPOST(
    makeRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    })
  );
  assert.equal(res.status, 200, `Login should succeed for ${email}`);
  const json = await res.json();
  assert.equal(json.success, true);
  assert.ok(json.data.token);
  return json.data.token as string;
}

async function runTests() {
  console.log('🧪 Starting ERP + CRM Next.js API, RBAC & Transaction Integrity Tests...\n');

  // 1. Health Check
  const healthRes = await healthGET();
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.status, 'OK');
  console.log('✅ 1. Health check passed');

  // 2. Auth & Invalid Credentials
  const badLogin = await loginPOST(
    makeRequest('/api/auth/login', {
      method: 'POST',
      body: { email: 'admin@erp.com', password: 'WrongPassword!' },
    })
  );
  assert.equal(badLogin.status, 401);

  const unauthStats = await statsGET(makeRequest('/api/dashboard/stats'));
  assert.equal(unauthStats.status, 401);

  const adminToken = await loginAs('admin@erp.com', 'Admin@123');
  const salesToken = await loginAs('sales@erp.com', 'Sales@123');
  const warehouseToken = await loginAs('warehouse@erp.com', 'Warehouse@123');
  const accountsToken = await loginAs('accounts@erp.com', 'Accounts@123');
  console.log('✅ 2. JWT Authentication passed for all 4 roles');

  // 3. Profile check (/api/auth/me)
  const meRes = await meGET(makeRequest('/api/auth/me', { token: salesToken }));
  assert.equal(meRes.status, 200);
  const meJson = await meRes.json();
  assert.equal(meJson.data.role, 'Sales');
  console.log('✅ 3. /api/auth/me returned authenticated role profile');

  // 4. Seeded Enterprise Dataset Counts & Dashboard Stats
  const statsRes = await statsGET(makeRequest('/api/dashboard/stats', { token: adminToken }));
  assert.equal(statsRes.status, 200);
  const statsJson = await statsRes.json();
  assert.equal(statsJson.data.customers.total, 65);
  assert.equal(statsJson.data.customers.active, 55);
  assert.equal(statsJson.data.customers.leads, 8);
  assert.equal(statsJson.data.products.total, 80);
  assert.equal(statsJson.data.orders.total, 150);
  assert.equal(statsJson.data.orders.confirmed, 102);
  assert.equal(statsJson.data.orders.drafts, 33);
  console.log('✅ 4. Dashboard KPI aggregations verified (65 customers, 80 products, 150 orders)');

  // 5. 4-Role RBAC Permission Matrix Checks
  // Warehouse cannot read customers or create orders
  const whCust = await customersGET(makeRequest('/api/customers', { token: warehouseToken }));
  assert.equal(whCust.status, 403);
  const whOrder = await ordersPOST(
    makeRequest('/api/orders', {
      method: 'POST',
      token: warehouseToken,
      body: { customer_id: 1, status: 'Draft', items: [{ product_id: 1, quantity: 1 }] },
    })
  );
  assert.equal(whOrder.status, 403);

  // Accounts can read customers & orders, cannot create them
  const accCustRead = await customersGET(makeRequest('/api/customers', { token: accountsToken }));
  assert.equal(accCustRead.status, 200);
  const accOrdRead = await ordersGET(makeRequest('/api/orders', { token: accountsToken }));
  assert.equal(accOrdRead.status, 200);
  const accCustWrite = await customersPOST(
    makeRequest('/api/customers', {
      method: 'POST',
      token: accountsToken,
      body: { name: 'Blocked Test', type: 'Retail' },
    })
  );
  assert.equal(accCustWrite.status, 403);

  // Sales cannot create products or manual stock movements
  const salesProdWrite = await productsPOST(
    makeRequest('/api/products', {
      method: 'POST',
      token: salesToken,
      body: { name: 'Test SKU', sku: 'SKU-BLOCKED-1', unit_price: 100 },
    })
  );
  assert.equal(salesProdWrite.status, 403);
  const salesStockWrite = await stockPOST(
    makeRequest('/api/stock/movement', {
      method: 'POST',
      token: salesToken,
      body: { product_id: 1, quantity: 1, movement_type: 'IN', reason: 'Test' },
    })
  );
  assert.equal(salesStockWrite.status, 403);
  console.log('✅ 5. 4-Role RBAC matrix enforcement verified');

  // 6. Zod Schema Validation
  const invalidCust = await customersPOST(
    makeRequest('/api/customers', {
      method: 'POST',
      token: salesToken,
      body: { name: '', type: 'InvalidType' },
    })
  );
  assert.equal(invalidCust.status, 400);
  const invalidJson = await invalidCust.json();
  assert.equal(invalidJson.message, 'Validation failed');
  console.log('✅ 6. Zod validation error responses verified');

  // 7. CRM Customer Creation & Follow-Up Note
  const newCustRes = await customersPOST(
    makeRequest('/api/customers', {
      method: 'POST',
      token: salesToken,
      body: {
        name: 'Vikram Desai',
        business_name: 'Desai Precision Corp',
        type: 'Wholesale',
        status: 'Lead',
        email: 'vikram@desaiprecision.in',
      },
    })
  );
  assert.equal(newCustRes.status, 201);
  const newCust = (await newCustRes.json()).data;

  const noteRes = await customerNotePOST(
    makeRequest(`/api/customers/${newCust.id}/notes`, {
      method: 'POST',
      token: salesToken,
      body: { note: 'Discussed initial wholesale pricing tier.' },
    }),
    { params: Promise.resolve({ id: String(newCust.id) }) }
  );
  assert.equal(noteRes.status, 200);
  const updatedCust = (await noteRes.json()).data;
  assert.ok(updatedCust.notes.includes('Discussed initial wholesale pricing tier.'));
  console.log('✅ 7. CRM customer creation & timestamped follow-up notes verified');

  // 8. Atomic Transaction Integrity: Product Creation, Stock Adjustment & Order Lifecycle
  const prodCreateRes = await productsPOST(
    makeRequest('/api/products', {
      method: 'POST',
      token: warehouseToken,
      body: {
        name: 'Test Industrial Relay 24V',
        sku: 'SKU-TEST-REL-999',
        category: 'Electrical & Switchgear',
        unit_price: 1500,
        current_stock: 20,
        min_stock_alert: 5,
        location: 'Test Bay 1',
      },
    })
  );
  assert.equal(prodCreateRes.status, 201);
  const testProd = (await prodCreateRes.json()).data;

  // Over-consumption stock adjustment must fail and roll back cleanly
  const badStockRes = await stockPOST(
    makeRequest('/api/stock/movement', {
      method: 'POST',
      token: warehouseToken,
      body: {
        product_id: testProd.id,
        quantity: 999,
        movement_type: 'OUT',
        reason: 'Overdraw test',
      },
    })
  );
  assert.equal(badStockRes.status, 400);

  // Confirm stock stayed 20
  const checkProdAfterBadOut = await productByIdGET(
    makeRequest(`/api/products/${testProd.id}`, { token: adminToken }),
    { params: Promise.resolve({ id: String(testProd.id) }) }
  );
  assert.equal((await checkProdAfterBadOut.json()).data.current_stock, 20);

  // Create Draft order -> stock stays 20
  const draftOrderRes = await ordersPOST(
    makeRequest('/api/orders', {
      method: 'POST',
      token: salesToken,
      body: {
        customer_id: newCust.id,
        status: 'Draft',
        items: [{ product_id: testProd.id, quantity: 7 }],
      },
    })
  );
  assert.equal(draftOrderRes.status, 201);
  const draftOrder = (await draftOrderRes.json()).data;
  assert.equal(draftOrder.status, 'Draft');

  const checkProdAfterDraft = await productByIdGET(
    makeRequest(`/api/products/${testProd.id}`, { token: adminToken }),
    { params: Promise.resolve({ id: String(testProd.id) }) }
  );
  assert.equal((await checkProdAfterDraft.json()).data.current_stock, 20);

  // Confirm Draft order -> stock becomes 13
  const confirmRes = await orderStatusPUT(
    makeRequest(`/api/orders/${draftOrder.id}/status`, {
      method: 'PUT',
      token: salesToken,
      body: { status: 'Confirmed' },
    }),
    { params: Promise.resolve({ id: String(draftOrder.id) }) }
  );
  assert.equal(confirmRes.status, 200);
  const checkProdAfterConfirm = await productByIdGET(
    makeRequest(`/api/products/${testProd.id}`, { token: adminToken }),
    { params: Promise.resolve({ id: String(testProd.id) }) }
  );
  assert.equal((await checkProdAfterConfirm.json()).data.current_stock, 13);

  // Cancel Confirmed order -> stock restored back to 20
  const cancelRes = await orderStatusPUT(
    makeRequest(`/api/orders/${draftOrder.id}/status`, {
      method: 'PUT',
      token: salesToken,
      body: { status: 'Cancelled' },
    }),
    { params: Promise.resolve({ id: String(draftOrder.id) }) }
  );
  assert.equal(cancelRes.status, 200);
  const checkProdAfterCancel = await productByIdGET(
    makeRequest(`/api/products/${testProd.id}`, { token: adminToken }),
    { params: Promise.resolve({ id: String(testProd.id) }) }
  );
  assert.equal((await checkProdAfterCancel.json()).data.current_stock, 20);

  // Verify stock movements list includes both OUT and IN restoration
  const movListRes = await stockListGET(
    makeRequest('/api/stock/movements?page=1&limit=10', { token: warehouseToken })
  );
  assert.equal(movListRes.status, 200);
  const movs = (await movListRes.json()).data;
  assert.ok(movs.some((m: any) => m.reason.includes(draftOrder.order_number) && m.movement_type === 'OUT'));
  assert.ok(movs.some((m: any) => m.reason.includes(draftOrder.order_number) && m.movement_type === 'IN'));
  console.log('✅ 8. Atomic transaction stock deduction, rollback & cancellation restoration verified');

  // Verify GET /api/products works
  const prodList = await productsGET(makeRequest('/api/products?lowStock=true', { token: adminToken }));
  assert.equal(prodList.status, 200);
  assert.ok((await prodList.json()).pagination.total >= 10);
  console.log('✅ 9. Low-stock filtering verified');

  console.log('\n🎉 ALL TESTS PASSED!');
}

runTests().catch((err) => {
  console.error('❌ Test failed:', err);
  process.exit(1);
});
