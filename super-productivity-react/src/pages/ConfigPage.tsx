import MainLayout from '../components/layout/MainLayout';
import { Typography, Paper, Box } from '@mui/material';

/**
 * Config Page Component
 * Settings and preferences page
 */
function ConfigPage() {
  return (
    <MainLayout>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>
          Configuration
        </Typography>
        <Typography color="text.secondary">
          Settings page - full implementation pending component migration
        </Typography>
      </Paper>
    </MainLayout>
  );
}

export default ConfigPage;
