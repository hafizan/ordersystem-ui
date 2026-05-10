import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import { listCustomers, deleteCustomer } from '../../api/customersApi';
import { useTableData } from '../../hooks/useTableData';
import DataTable, { type Column } from '../../components/DataTable';
import type { Customer } from '../../types';

const PAGE_SIZE = 10;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-MY', { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function CustomerList() {
  const navigate = useNavigate();
  const { rows, page, totalPages, totalElements, loading, error, load } =
    useTableData<Customer>((p) => listCustomers(p, PAGE_SIZE), PAGE_SIZE);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this customer?')) return;
    try {
      await deleteCustomer(id);
      load(page);
    } catch {
      alert('Delete failed.');
    }
  };

  const columns: Column<Customer>[] = [
    { key: 'id',        label: '#',         render: (c) => <Typography variant="body2" color="text.disabled">{c.id}</Typography> },
    { key: 'name',      label: 'Name',      render: (c) => <Typography variant="body2" fontWeight={500}>{c.name}</Typography> },
    { key: 'email',     label: 'Email',     render: (c) => c.email },
    { key: 'phone',     label: 'Phone',     render: (c) => <Chip label={c.phone} size="small" sx={{ bgcolor: 'grey.100', color: 'text.secondary', fontWeight: 500 }} /> },
    { key: 'createdOn', label: 'Created',   render: (c) => <Typography variant="body2" color="text.secondary">{formatDate(c.createdOn)}</Typography> },
    {
      key: 'actions', label: 'Actions',
      render: (c) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="Edit">
            <IconButton size="small" color="primary" onClick={() => navigate(`/customers/${c.id}`)}>
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => handleDelete(c.id)}>
              <DeleteOutlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <Stack spacing={2}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <PeopleAltOutlinedIcon color="primary" />
          <Typography variant="subtitle1" fontWeight={600}>All Customers</Typography>
        </Stack>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/customers/new')}>
          New Customer
        </Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(c) => c.id}
        loading={loading}
        emptyText="No customers found."
        page={page}
        totalPages={totalPages}
        totalElements={totalElements}
        size={PAGE_SIZE}
        onPageChange={load}
      />
    </Stack>
  );
}
