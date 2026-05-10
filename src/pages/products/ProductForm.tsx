import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { InputAdornment, MenuItem, TextField } from '@mui/material';
import { getProduct, createProduct, updateProduct } from '../../api/productsApi';
import { listCountries } from '../../api/countriesApi';
import type { CountryResponse } from '../../types';
import FormShell from '../../components/FormShell';

interface FormState { name: string; price: string; stockQty: string; madeIn: string; }
const empty: FormState = { name: '', price: '', stockQty: '', madeIn: '' };

export default function ProductForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(empty);
  const [countries, setCountries] = useState<CountryResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    listCountries()
      .then((res) => setCountries(res.data.data))
      .catch(() => setError('Failed to load countries.'));
  }, []);

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    getProduct(Number(id))
      .then((res) => {
        const p = res.data.data;
        setForm({ name: p.name, price: String(p.price), stockQty: String(p.stockQty), madeIn: p.madeIn ?? '' });
      })
      .catch(() => setError('Failed to load product.'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      name: form.name,
      price: Number(form.price),
      stockQty: Number(form.stockQty),
      madeIn: form.madeIn || null,
    };
    try {
      if (isEdit) await updateProduct(Number(id), payload);
      else await createProduct(payload);
      navigate('/products');
    } catch {
      setError('Save failed. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <FormShell
      title={isEdit ? 'Edit Product' : 'New Product'}
      loading={loading}
      error={error}
      saving={saving}
      submitLabel={isEdit ? 'Update Product' : 'Create Product'}
      onSubmit={handleSubmit}
      onCancel={() => navigate('/products')}
    >
      <TextField label="Product Name" value={form.name} onChange={set('name')} required fullWidth placeholder="Mechanical Keyboard" />
      <TextField
        label="Price"
        type="number"
        inputProps={{ step: '0.01', min: '0' }}
        value={form.price}
        onChange={set('price')}
        required
        fullWidth
        InputProps={{ startAdornment: <InputAdornment position="start">RM</InputAdornment> }}
      />
      <TextField label="Stock Quantity" type="number" inputProps={{ min: '0' }} value={form.stockQty} onChange={set('stockQty')} required fullWidth />
      <TextField select label="Made In" value={form.madeIn} onChange={set('madeIn')} fullWidth>
        <MenuItem value=""><em>— None —</em></MenuItem>
        {countries.map((c) => (
          <MenuItem key={c.alpha3Code} value={c.name}>{c.name}</MenuItem>
        ))}
      </TextField>
    </FormShell>
  );
}
