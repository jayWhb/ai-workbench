import { request } from './request';
import type { PageResult, User } from '../types/user';

export function getUsers() {
  return request<PageResult<User>>('/mock/user.json');
}
