import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: { main: '#4f46e5', dark: '#4338ca' },
    error:   { main: '#ef4444' },
    text:    { primary: '#1e293b', secondary: '#64748b' },
    background: { default: '#f1f5f9', paper: '#ffffff' },
    divider: '#e2e8f0',
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: 'Roboto, system-ui, sans-serif',
    button: { textTransform: 'none', fontWeight: 500 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 8 },
        outlined: { borderColor: '#e2e8f0', color: '#475569' },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
      defaultProps: { elevation: 0 },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { backgroundColor: '#f8fafc' },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontWeight: 600,
          fontSize: 12,
          color: '#64748b',
          textTransform: 'uppercase' as const,
          letterSpacing: 0.5,
          borderBottom: '1px solid #e2e8f0',
        },
        body: {
          borderBottom: '1px solid #e2e8f0',
          color: '#1e293b',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { borderRadius: 6 },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small' as const },
    },
  },
});

export default theme;
