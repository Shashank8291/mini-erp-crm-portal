'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { dashboardApi } from '@/lib/api-client';
import type { DashboardStats } from '@/types';
import PageHeader from '@/components/ui/PageHeader';
import KpiCard from '@/components/ui/KpiCard';
import {
  RolodexBadgeIcon,
  CrateStampIcon,
  InvoiceClipboardIcon,
  AlertBeaconIcon,
  PlusCrosshairIcon,
  ArrowTicketIcon,
  EyeApertureIcon,
  ArchiveSealIcon,
  ClockChronometerIcon,
} from '@/components/icons/BespokeIcons';

export default function DashboardView() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const loadStats = async () => {
    try {
      const res = await dashboardApi.getStats();
      setStats(res.data.data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  const hasLowStock = (stats?.products?.lowStock || 0) > 0;

  return (
    <div>
      <PageHeader
        title="Operations Studio"
        subtitle="Real-time order dispatch, CRM pipeline pulse, and warehouse reserve thresholds"
        breadcrumb="Overview"
        actions={
          <>
            <button
              className="btn btn-secondary btn-sm"
              onClick={() => router.push('/customers')}
            >
              <RolodexBadgeIcon size={16} /> Add Customer
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => router.push('/orders')}
            >
              <PlusCrosshairIcon size={15} /> New Sales Order
            </button>
          </>
        }
      />

      {/* Asymmetric Executive KPI Split */}
      <div className="editorial-split">
        <KpiCard
          featured
          label="Total Sales Orders"
          value={stats?.orders?.total || 0}
          icon={InvoiceClipboardIcon}
          badgeText={`${stats?.orders?.confirmed || 0} Confirmed`}
          badgeType="positive"
          subtext={`${stats?.orders?.drafts || 0} pending draft quotes`}
          onClick={() => router.push('/orders')}
        />

        <div className="kpi-grid-compact">
          <KpiCard
            label="CRM Accounts"
            value={stats?.customers?.total || 0}
            icon={RolodexBadgeIcon}
            tint="blue"
            badgeText={`${stats?.customers?.active || 0} Active`}
            badgeType="positive"
            subtext={`${stats?.customers?.leads || 0} leads`}
            onClick={() => router.push('/customers')}
          />

          <KpiCard
            label="Catalog SKUs"
            value={stats?.products?.total || 0}
            icon={CrateStampIcon}
            tint="sky"
            badgeText="Tracked"
            badgeType="neutral"
            subtext="Warehouse items"
            onClick={() => router.push('/products')}
          />
        </div>
      </div>

      {/* Main Asymmetric Content Grid: Orders Ledger + Reserve Monitor */}
      <div className="editorial-main-grid">
        <div className="card" style={{ marginBottom: 0 }}>
          <div className="card-header">
            <div>
              <h2 className="card-title">
                <ClockChronometerIcon size={19} style={{ color: 'var(--color-primary)' }} />
                Recent Sales Orders
              </h2>
              <p className="card-description">
                Latest customer orders across active distribution accounts
              </p>
            </div>
            <Link href="/orders" className="btn btn-secondary btn-sm">
              All Orders <ArrowTicketIcon size={14} />
            </Link>
          </div>

          <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order Reference</th>
                  <th>Client Account</th>
                  <th>Volume</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th style={{ textAlign: 'right' }}>Inspect</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      onClick={() => router.push('/orders')}
                      style={{ cursor: 'pointer' }}
                    >
                      <td className="td-mono">{order.order_number}</td>
                      <td>{order.customer_name}</td>
                      <td>{order.total_quantity} units</td>
                      <td>
                        <span className={`badge badge-${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>{new Date(order.created_at).toLocaleDateString()}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          className="btn btn-ghost btn-sm"
                          style={{ padding: '6px 10px' }}
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push('/orders');
                          }}
                          title="View Order Details"
                        >
                          <EyeApertureIcon size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6}>
                      <div className="empty-state">
                        <div className="empty-state-icon">
                          <ArchiveSealIcon size={24} />
                        </div>
                        <div className="empty-state-title">No Orders Recorded</div>
                        <div className="empty-state-text">
                          Create your first sales order to start tracking dispatch and ledger activity.
                        </div>
                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => router.push('/orders')}
                        >
                          <PlusCrosshairIcon size={14} /> Create Order
                        </button>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Side Rail: Stock Reserve & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <KpiCard
            label="Stock Reserve Monitor"
            value={stats?.products?.lowStock || 0}
            icon={AlertBeaconIcon}
            tint={hasLowStock ? 'amber' : 'emerald'}
            badgeText={hasLowStock ? 'Restock Required' : 'All Stock Healthy'}
            badgeType={hasLowStock ? 'negative' : 'positive'}
            subtext={hasLowStock ? 'SKUs at or below safety threshold' : 'All safety thresholds satisfied'}
            onClick={() => router.push('/products')}
          />

          <div className="card" style={{ marginBottom: 0 }}>
            <div className="card-header">
              <div>
                <h3 className="card-title">Quick Navigation</h3>
                <p className="card-description">Jump directly to operational modules</p>
              </div>
            </div>
            <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                className="btn btn-ghost"
                style={{ justifyContent: 'space-between', width: '100%', borderRadius: 14 }}
                onClick={() => router.push('/customers')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <RolodexBadgeIcon size={18} style={{ color: 'var(--color-cobalt)' }} />
                  Manage B2B Customers
                </span>
                <ArrowTicketIcon size={15} />
              </button>

              <button
                className="btn btn-ghost"
                style={{ justifyContent: 'space-between', width: '100%', borderRadius: 14 }}
                onClick={() => router.push('/products')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <CrateStampIcon size={18} style={{ color: 'var(--color-amber)' }} />
                  Audit Low-Stock Products
                </span>
                <ArrowTicketIcon size={15} />
              </button>

              <button
                className="btn btn-ghost"
                style={{ justifyContent: 'space-between', width: '100%', borderRadius: 14 }}
                onClick={() => router.push('/orders')}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                  <InvoiceClipboardIcon size={18} style={{ color: 'var(--color-primary)' }} />
                  Generate Sales Order
                </span>
                <ArrowTicketIcon size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
