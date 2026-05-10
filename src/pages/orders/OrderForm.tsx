import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MenuItem, TextField } from '@mui/material';
import { getOrder, createOrder, updateOrderStatus } from '../../api/ordersApi';
import { listCustomersNoPage } from '../../api/customersApi';
import { listProductsNoPage } from '../../api/productsApi';
import type { Customer, OrderStatus, Product } from '../../types';
import { ORDER_STATUS_OPTIONS } from '../../constants/orderStatus';
import FormShell from '../../components/FormShell';

export default function OrderForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [customerId, setCustomerId] = useState('');
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [status, setStatus] = useState<OrderStatus>('PENDING');
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [dropdownLoading, setDropdownLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([listCustomersNoPage(), listProductsNoPage()])
      .then(([cRes, pRes]) => {
        setCustomers(cRes.data.data.content);
        setProducts(pRes.data.data.content);
      })
      .catch(() => setError('Failed to load customers or products.'))
      .finally(() => setDropdownLoading(false));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    getOrder(Number(id))
      .then((res) => {
        const o = res.data.data;
        setCustomerId(String(o.customer.id));
        setProductId(String(o.product.id));
        setQuantity(String(o.quantity));
        setStatus(o.status);
      })
      .catch(() => setError('Failed to load order.'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (isEdit) {
        await updateOrderStatus(Number(id), status);
      } else {
        await createOrder({ customerId: Number(customerId), productId: Number(productId), quantity: Number(quantity) });
      }
      navigate('/orders');
    } catch {
      setError('Save failed. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormShell
      title={isEdit ? 'Update Order Status' : 'Place New Order'}
      loading={loading || dropdownLoading}
      error={error}
      saving={saving}
      submitLabel={isEdit ? 'Update Status' : 'Place Order'}
      onSubmit={handleSubmit}
      onCancel={() => navigate('/orders')}
    >
      <TextField select label="Customer" value={customerId} onChange={(e) => setCustomerId(e.target.value)} required fullWidth disabled={isEdit}>
        {customers.map((c) => (
          <MenuItem key={c.id} value={String(c.id)}>{c.name} — {c.email}</MenuItem>
        ))}
      </TextField>

      <TextField select label="Product" value={productId} onChange={(e) => setProductId(e.target.value)} required fullWidth disabled={isEdit}>
        {products.map((p) => (
          <MenuItem key={p.id} value={String(p.id)}>{p.name} — RM {p.price.toFixed(2)} (stock: {p.stockQty})</MenuItem>
        ))}
      </TextField>

      <TextField label="Quantity" type="number" inputProps={{ min: '1' }} value={quantity} onChange={(e) => setQuantity(e.target.value)} required fullWidth disabled={isEdit} />

      {isEdit && (
        <TextField select label="Status" value={status} onChange={(e) => setStatus(e.target.value as OrderStatus)} fullWidth>
          {ORDER_STATUS_OPTIONS.map((s) => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      )}
    </FormShell>
  );
}
