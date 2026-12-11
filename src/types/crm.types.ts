export type CustomerType = 'Retail' | 'Wholesale' | 'Distributor';
export type CustomerStatus = 'Lead' | 'Active' | 'Inactive';

export interface Customer {
  id: number;
  name: string;
  mobile: string;
  email: string;
  business_name: string;
  gst_no: string | null;
  type: CustomerType;
  address: string;
  status: CustomerStatus;
  follow_up_date: string | null;
  notes: string | null;
  created_at: string;
}

export interface CreateCustomerDTO {
  name: string;
  mobile?: string;
  email?: string;
  business_name?: string;
  gst_no?: string | null;
  type: CustomerType;
  address?: string;
  status?: CustomerStatus;
  follow_up_date?: string | null;
  notes?: string | null;
}

export type UpdateCustomerDTO = Partial<CreateCustomerDTO>;
