import { useLocation } from 'react-router-dom';
import { AppBar, Avatar, Box, Toolbar, Typography } from '@mui/material';
import { SIDEBAR_WIDTH } from './Sidebar';

const titles: Record<string, string> = {
  '/products': 'Products',
  '/products/new': 'New Product',
  '/orders': 'Orders',
  '/orders/new': 'New Order',
  '/customers': 'Customers',
  '/customers/new': 'New Customer',
};

function resolveTitle(pathname: string) {
  if (titles[pathname]) return titles[pathname];
  if (pathname.includes('/products/')) return 'Edit Product';
  if (pathname.includes('/orders/')) return 'Edit Order';
  if (pathname.includes('/customers/')) return 'Edit Customer';
  return 'Dashboard';
}

export default function Header() {
  const { pathname } = useLocation();
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        color: 'text.primary',
        left: SIDEBAR_WIDTH,
        width: `calc(100% - ${SIDEBAR_WIDTH}px)`,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: '64px !important' }}>
        <Typography variant="h6" fontWeight={600} fontSize="1.05rem">
          {resolveTitle(pathname)}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14, fontWeight: 700 }}>
            A
          </Avatar>
          <Typography variant="body2" color="text.secondary" fontWeight={500}>
            Admin
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
