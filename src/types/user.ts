export type UserStatus = 'active' | 'disabled';

export interface User {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
}

export interface PageResult<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}