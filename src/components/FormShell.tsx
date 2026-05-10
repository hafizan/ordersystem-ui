import type { ReactNode, FormEvent } from 'react';
import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined';

interface Props {
  title: string;
  loading?: boolean;
  error?: string;
  saving?: boolean;
  submitLabel: string;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
  children: ReactNode;
}

export default function FormShell({
  title,
  loading,
  error,
  saving,
  submitLabel,
  onSubmit,
  onCancel,
  children,
}: Props) {
  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', pt: 8 }}>
      <CircularProgress color="primary" />
    </Box>
  );

  return (
    <Stack sx={{ maxWidth: 540 }}>
      <Paper sx={{ border: '1px solid', borderColor: 'divider', p: 3 }}>
        <Typography variant="h6" fontWeight={600} color="text.primary" mb={3}>
          {title}
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Box component="form" onSubmit={onSubmit}>
          <Stack spacing={2.5}>
            {children}

            <Stack direction="row" spacing={1.5} justifyContent="flex-end" pt={1}>
              <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={onCancel}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={saving}
                startIcon={saving ? <CircularProgress size={16} color="inherit" /> : <SaveOutlinedIcon />}
              >
                {submitLabel}
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Paper>
    </Stack>
  );
}
