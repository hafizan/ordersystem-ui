import type { OrderStatus } from '../types';

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  'PENDING',
  'CONFIRMED',
  'COMPLETED',
  'CANCELLED',
];

export const ORDER_STATUS_STYLES: Record<OrderStatus, { bgcolor: string; color: string }> = {
  PENDING:   { bgcolor: '#fef9c3', color: '#b45309' },
  CONFIRMED: { bgcolor: '#dbeafe', color: '#1d4ed8' },
  COMPLETED: { bgcolor: '#dcfce7', color: '#15803d' },
  CANCELLED: { bgcolor: '#fee2e2', color: '#b91c1c' },
};
