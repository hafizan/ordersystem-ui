import client from './client';
import type { ApiResponse, Order, OrderStatus, PageResponse } from '../types';

interface OrderPayload { customerId: number; productId: number; quantity: number; }

export const listOrders = (page: number, size = 10) =>
  client.get<ApiResponse<PageResponse<Order>>>(`/orders?page=${page}&size=${size}`);

export const getOrder = (id: number) =>
  client.get<ApiResponse<Order>>(`/orders/${id}`);

export const createOrder = (data: OrderPayload) =>
  client.post<ApiResponse<Order>>('/orders', data);

export const updateOrderStatus = (id: number, status: OrderStatus) =>
  client.put<ApiResponse<Order>>(`/orders/${id}/status`, { status });

export const cancelOrder = (id: number) =>
  client.delete(`/orders/${id}`);
