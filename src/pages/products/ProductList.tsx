import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import { listProducts, deleteProduct } from '../../api/productsApi';
import { useTableData } from '../../hooks/useTableData';
import DataTable, { type Column } from '../../components/DataTable';
import type { Product } from '../../types';

const PAGE_SIZE = 10;

export default function ProductList() {
  const navigate = useNavigate();
  const { rows, page, totalPages, totalElements, loading, error, load } =
    useTableData<Product>((p) => listProducts(p, PAGE_SIZE), PAGE_SIZE);

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this product?')) return;
    try {
      await deleteProduct(id);
      load(page);
    } catch {
      alert('Delete failed.');
    }
  };

  const columns: Column<Product>[] = [
    { key: 'id',     label: '#',          render: (p) => <Typography variant="body2" color="text.disabled">{p.id}</Typography> },
    { key: 'name',   label: 'Name',       render: (p) => <Typography variant="body2" fontWeight={500}>{p.name}</Typography> },
    { key: 'price',  label: 'Price',      render: (p) => <Typography fontWeight={600}>RM {p.price.toFixed(2)}</Typography> },
    { key: 'madeIn', label: 'Made In',    render: (p) => p.madeIn ?? <Typography variant="body2" color="text.disabled">—</Typography> },
    {
      key: 'stock', label: 'Stock',
      render: (p) => (
        <Chip
          label={p.stockQty}
          size="small"
          sx={{
            fontWeight: 600,
            bgcolor: p.stockQty > 0 ? '#dcfce7' : '#fee2e2',
            color: p.stockQty > 0 ? '#15803d' : '#b91c1c',
          }}
        />
      ),
    },
    {
      key: 'actions', label: 'Actions',
      render: (p) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="Edit">
            <IconButton size="small" color="primary" onClick={() => navigate(`/products/${p.id}`)}>
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={p.stockQty > 0 ? 'Reduce stock to 0 before deleting' : 'Delete'}>
            <span>
              <IconButton
                size="small"
                color="error"
                disabled={p.stockQty > 0}
                onClick={() => handleDelete(p.id)}
              >
                <DeleteOutlineIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Stack>
      ),
    },
  ];

  return (
    <Stack spacing={2}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Inventory2OutlinedIcon color="primary" />
          <Typography variant="subtitle1" fontWeight={600}>All Products</Typography>
        </Stack>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/products/new')}>
          New Product
        </Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(p) => p.id}
        loading={loading}
        emptyText="No products found."
        page={page}
        totalPages={totalPages}
        totalElements={totalElements}
        size={PAGE_SIZE}
        onPageChange={load}
      />
    </Stack>
  );
}
