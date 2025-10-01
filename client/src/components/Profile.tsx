import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
} from '@mui/material';
import { Person, Business } from '@mui/icons-material';
import { useUser } from '../context';

const Profile: React.FC = () => {
  const { user, org, isAuthenticated } = useUser();

  // Throw error if not authenticated
  if (!isAuthenticated || !user) {
    throw new Error('Profile component can only be used when user is authenticated');
  }

  return (
    <Card
      sx={{
        width: '100%',
        backgroundColor: '#ffffff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        borderRadius: 2,
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            sx={{
              backgroundColor: '#ff9800',
              color: '#1f2024',
              mr: 2,
              width: 48,
              height: 48,
            }}
          >
            <Person />
          </Avatar>
          <Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 'bold',
                color: '#1f2024',
                fontSize: '1.1rem',
              }}
            >
              {user.email}
            </Typography>
            <Chip
              label={user.role}
              size="small"
              sx={{
                backgroundColor: user.role === 'admin' ? '#4caf50' : '#2196f3',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.75rem',
              }}
            />
          </Box>
        </Box>

        {org && (
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Business
              sx={{
                color: '#ff9800',
                mr: 1.5,
                fontSize: '1.2rem',
              }}
            />
            <Typography
              variant="body1"
              sx={{
                color: '#666',
                fontWeight: 'medium',
              }}
            >
              {org.name}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export { Profile };
