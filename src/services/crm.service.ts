import { AppError } from '@/lib/response';
import { crmRepo } from '@/repositories/crm.repo';
import type { CreateCustomerDTO, UpdateCustomerDTO } from '@/types';

export const crmService = {
  async getAllCustomers(
    page: number,
    limit: number,
    search?: string,
    status?: string,
    type?: string
  ) {
    return crmRepo.findAllCustomers(page, limit, search, status, type);
  },

  async getCustomerById(id: number) {
    const customer = await crmRepo.findCustomerById(id);
    if (!customer) {
      throw new AppError('Customer not found', 404);
    }
    return customer;
  },

  async createCustomer(data: CreateCustomerDTO) {
    return crmRepo.createCustomer(data);
  },

  async updateCustomer(id: number, data: UpdateCustomerDTO) {
    await this.getCustomerById(id);
    const updated = await crmRepo.updateCustomer(id, data);
    if (!updated) {
      throw new AppError('No fields to update', 400);
    }
    return updated;
  },

  async addFollowUpNote(id: number, note: string) {
    const customer = await this.getCustomerById(id);
    const existingNotes = customer.notes || '';
    const timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const newNotes = existingNotes
      ? `${existingNotes}\n\n[${timestamp}] ${note}`
      : `[${timestamp}] ${note}`;

    return crmRepo.updateNotes(id, newNotes);
  },
};
