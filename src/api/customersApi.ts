import client from './client';
import type { ApiResponse, Customer, PageResponse } from '../types';

type CustomerPayload = Pick<Customer, 'name' | 'email' | 'phone'>;

export const listCustomers = (page: number, size = 10) =>
  client.get<ApiResponse<PageResponse<Customer>>>(`/customers?page=${page}&size=${size}`);

export const listCustomersNoPage = () =>
  client.get<ApiResponse<PageResponse<Customer>>>('/customers?page=0&size=99999');

export const getCustomer = (id: number) =>
  client.get<ApiResponse<Customer>>(`/customers/${id}`);

export const createCustomer = (data: CustomerPayload) =>
  client.post<ApiResponse<Customer>>('/customers', data);

export const updateCustomer = (id: number, data: CustomerPayload) =>
  client.put<ApiResponse<Customer>>(`/customers/${id}`, data);

export const deleteCustomer = (id: number) =>
  client.delete(`/customers/${id}`);
