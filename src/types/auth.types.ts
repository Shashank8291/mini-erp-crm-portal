export type UserRole = 'Admin' | 'Sales' | 'Warehouse' | 'Accounts';

export interface User {
  id: number;
  name: string;
  email: string;
  mobile?: string | null;
  role: UserRole;
  created_at?: string;
}

export interface JwtPayload {
  userId: number;
  email: string;
  role: UserRole;
}
