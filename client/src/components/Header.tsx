import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Logout } from '@mui/icons-material';
import { useUser } from '../context';

const Header: React.FC = () => {
  const { isAuthenticated, logout } = useUser();
  return (
    <AppBar position="fixed" sx={{ backgroundColor: '#1f2024' }}>
      <Toolbar>
        {/* Left side - Logo and Company Name */}
        <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 0 }}>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              ml: 2, 
              fontWeight: 'bold',
              color: '#ff9800'
            }}
          >
            Foobar Trailer Management
          </Typography>
        </Box>

        {/* Spacer to push button to the right */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Right side - Logout Button (only show when logged in) */}
        {isAuthenticated && (
          <Button
            color="inherit"
            startIcon={<Logout />}
            onClick={logout}
            sx={{
              backgroundColor: 'rgba(255, 152, 0, 0.1)',
              color: '#ff9800',
              border: '1px solid rgba(255, 152, 0, 0.3)',
              '&:hover': {
                backgroundColor: 'rgba(255, 152, 0, 0.2)',
                border: '1px solid rgba(255, 152, 0, 0.5)',
              }
            }}
          >
            Logout
          </Button>
        )}
      </Toolbar>
    </AppBar>
  );
};

export { Header };
