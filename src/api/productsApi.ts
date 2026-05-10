import client from './client';
import type { ApiResponse, Product, PageResponse } from '../types';

type ProductPayload = Pick<Product, 'name' | 'price' | 'stockQty' | 'madeIn'>;

export const listProducts = (page: number, size = 10) =>
  client.get<ApiResponse<PageResponse<Product>>>(`/products?page=${page}&size=${size}`);

export const listProductsNoPage = () =>
  client.get<ApiResponse<PageResponse<Product>>>('/products?page=0&size=9999');

export const getProduct = (id: number) =>
  client.get<ApiResponse<Product>>(`/products/${id}`);

export const createProduct = (data: ProductPayload) =>
  client.post<ApiResponse<Product>>('/products', data);

export const updateProduct = (id: number, data: ProductPayload) =>
  client.put<ApiResponse<Product>>(`/products/${id}`, data);

export const deleteProduct = (id: number) =>
  client.delete(`/products/${id}`);
