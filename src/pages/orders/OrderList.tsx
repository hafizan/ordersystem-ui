import { useNavigate } from 'react-router-dom';
import { Alert, Box, Button, Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { listOrders, cancelOrder } from '../../api/ordersApi';
import { useTableData } from '../../hooks/useTableData';
import DataTable, { type Column } from '../../components/DataTable';
import type { Order } from '../../types';
import { ORDER_STATUS_STYLES } from '../../constants/orderStatus';

const PAGE_SIZE = 10;

export default function OrderList() {
  const navigate = useNavigate();
  const { rows, page, totalPages, totalElements, loading, error, load } =
    useTableData<Order>((p) => listOrders(p, PAGE_SIZE), PAGE_SIZE);

  const handleCancel = async (id: number) => {
    if (!confirm('Cancel this order?')) return;
    try {
      await cancelOrder(id);
      load(page);
    } catch {
      alert('Cancel failed.');
    }
  };

  const columns: Column<Order>[] = [
    { key: 'id',         label: 'Order #',    render: (o) => <Typography variant="body2" fontWeight={600} color="primary">#{o.id}</Typography> },
    { key: 'customer',   label: 'Customer',   render: (o) => <Typography variant="body2" fontWeight={500}>{o.customer.name}</Typography> },
    { key: 'product',    label: 'Product',    render: (o) => <Typography variant="body2">{o.product.name}</Typography> },
    { key: 'qty',        label: 'Qty',        render: (o) => o.quantity },
    { key: 'totalPrice', label: 'Total (RM)', render: (o) => <Typography fontWeight={600}>RM {o.totalPrice.toFixed(2)}</Typography> },
    {
      key: 'status', label: 'Status',
      render: (o) => {
        const s = ORDER_STATUS_STYLES[o.status];
        return <Chip label={o.status} size="small" sx={{ bgcolor: s.bgcolor, color: s.color, fontWeight: 600, fontSize: 11 }} />;
      },
    },
    {
      key: 'actions', label: 'Actions',
      render: (o) => (
        <Stack direction="row" spacing={0.5}>
          <Tooltip title="Update Status">
            <IconButton size="small" color="primary" onClick={() => navigate(`/orders/${o.id}`)}>
              <EditOutlinedIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Cancel Order">
            <IconButton size="small" color="error" onClick={() => handleCancel(o.id)}>
              <CancelOutlinedIcon fontSize="small" />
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
          <ShoppingCartOutlinedIcon color="primary" />
          <Typography variant="subtitle1" fontWeight={600}>All Orders</Typography>
        </Stack>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate('/orders/new')}>
          Place Order
        </Button>
      </Box>

      {error && <Alert severity="error">{error}</Alert>}

      <DataTable
        columns={columns}
        rows={rows}
        rowKey={(o) => o.id}
        loading={loading}
        emptyText="No orders found."
        page={page}
        totalPages={totalPages}
        totalElements={totalElements}
        size={PAGE_SIZE}
        onPageChange={load}
      />
    </Stack>
  );
}
