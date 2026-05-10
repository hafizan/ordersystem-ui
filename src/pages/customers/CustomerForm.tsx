import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { TextField } from '@mui/material';
import { getCustomer, createCustomer, updateCustomer } from '../../api/customersApi';
import FormShell from '../../components/FormShell';

interface FormState { name: string; email: string; phone: string; }
const empty: FormState = { name: '', email: '', phone: '' };

export default function CustomerForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>(empty);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    getCustomer(Number(id))
      .then((res) => {
        const c = res.data.data;
        setForm({ name: c.name, email: c.email, phone: c.phone });
      })
      .catch(() => setError('Failed to load customer.'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (isEdit) await updateCustomer(Number(id), form);
      else await createCustomer(form);
      navigate('/customers');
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
      title={isEdit ? 'Edit Customer' : 'New Customer'}
      loading={loading}
      error={error}
      saving={saving}
      submitLabel={isEdit ? 'Update Customer' : 'Create Customer'}
      onSubmit={handleSubmit}
      onCancel={() => navigate('/customers')}
    >
      <TextField label="Name" value={form.name} onChange={set('name')} required fullWidth placeholder="Ahmad Hafizan" />
      <TextField label="Email" type="email" value={form.email} onChange={set('email')} required fullWidth placeholder="hafizan@example.com" />
      <TextField label="Phone" value={form.phone} onChange={set('phone')} required fullWidth placeholder="+60123456789" />
    </FormShell>
  );
}
