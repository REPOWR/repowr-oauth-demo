import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
} from '@mui/material';
import { Error as ErrorIcon } from '@mui/icons-material';

interface ErrorProps {
  error: string;
  errorDescription: string;
}

const Error: React.FC<ErrorProps> = ({ error, errorDescription }) => {
  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 500,
          width: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          borderRadius: 2,
        }}
      >
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <ErrorIcon
              sx={{
                color: '#f44336',
                mr: 2,
                fontSize: '2rem',
              }}
            />
            <Typography
              variant="h5"
              component="h1"
              sx={{
                fontWeight: 'bold',
                color: '#1f2024',
              }}
            >
              OAuth2 Authorization Error
            </Typography>
          </Box>

          <Alert severity="error" sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 1 }}>
              Error: {error}
            </Typography>
            <Typography variant="body2">
              {errorDescription}
            </Typography>
          </Alert>

          <Typography
            variant="body2"
            sx={{
              color: '#666',
              textAlign: 'center',
            }}
          >
            Please try again or contact support if the problem persists.
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export { Error };
