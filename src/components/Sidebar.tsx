import { NavLink } from 'react-router-dom';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import StorefrontIcon from '@mui/icons-material/Storefront';

const links = [
  { to: '/products', label: 'Products', Icon: Inventory2OutlinedIcon },
  { to: '/orders', label: 'Orders', Icon: ShoppingCartOutlinedIcon },
  { to: '/customers', label: 'Customers', Icon: PeopleAltOutlinedIcon },
];

export const SIDEBAR_WIDTH = 240;

export default function Sidebar() {
  return (
    <Box
      component="aside"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        bgcolor: '#1a1a3e',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
      }}
    >
      <Box sx={{ px: 3, py: 2.5, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <StorefrontIcon sx={{ color: '#7c6ef7', fontSize: 28 }} />
          <Typography
            variant="h6"
            sx={{ color: '#fff', fontWeight: 700, fontSize: '1rem', letterSpacing: 0.3 }}
          >
            OrderSystem
          </Typography>
        </Box>
      </Box>

      <List sx={{ px: 1, pt: 1.5 }}>
        {links.map(({ to, label, Icon }) => (
          <ListItem key={to} disablePadding sx={{ mb: 0.5 }}>
            <NavLink to={to} style={{ width: '100%', textDecoration: 'none' }}>
              {({ isActive }) => (
                <ListItemButton
                  selected={isActive}
                  sx={{
                    borderRadius: 2,
                    color: isActive ? '#fff' : 'rgba(255,255,255,0.65)',
                    bgcolor: isActive ? 'rgba(124,110,247,0.25)' : 'transparent',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.07)', color: '#fff' },
                    '&.Mui-selected': { bgcolor: 'rgba(124,110,247,0.25)' },
                    '&.Mui-selected:hover': { bgcolor: 'rgba(124,110,247,0.35)' },
                    '& .MuiListItemIcon-root': { minWidth: 38, color: 'inherit' },
                  }}
                >
                  <ListItemIcon>
                    <Icon sx={{ color: 'inherit', fontSize: 20 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={label}
                    slotProps={{ primary: { sx: { fontSize: 14, fontWeight: 500 } } }}
                  />
                </ListItemButton>
              )}
            </NavLink>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
