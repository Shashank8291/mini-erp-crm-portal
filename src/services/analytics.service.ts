import { analyticsRepo } from '@/repositories/analytics.repo';

export const analyticsService = {
  async getDashboardStats() {
    return analyticsRepo.getDashboardStats();
  },
};
