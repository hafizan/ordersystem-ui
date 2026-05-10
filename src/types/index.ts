export interface BaseDomain {
  id: number;
  createdBy: string | null;
  updatedBy: string | null;
  createdOn: string;
  updatedOn: string;
}

export interface Customer extends BaseDomain {
  name: string;
  email: string;
  phone: string;
}

export interface Product extends BaseDomain {
  name: string;
  price: number;
  stockQty: number;
  madeIn: string | null;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Order extends BaseDomain {
  customer: Customer;
  product: Product;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
}

export interface CountryResponse {
  name: string;
  alpha3Code: string;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  page: number;
  size: number;
}

export interface ApiResponse<T> {
  data: T;
}
