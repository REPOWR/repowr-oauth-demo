import React, { useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
} from '@mui/material';
import { Extension, CheckCircle, Cancel } from '@mui/icons-material';
import { useNavigate } from "react-router";
import { useUser } from '../context';

const Plugins: React.FC = () => {
  const navigate = useNavigate();
  const { org, isAuthenticated } = useUser();

  // Throw error if not authenticated
  if (!isAuthenticated || !org) {
    throw new Error('Plugins component can only be used when user is authenticated');
  }

  const handleEnableRepowr = useCallback(() => {
    navigate('/repowr/authorize');
  }, [navigate]);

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
            <Extension />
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
              Plugins
            </Typography>
          </Box>
        </Box>

        {/* Repowr Status */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Enable Repowr Button (only show if disabled) */}
          {!org.isRepowrEnabled && (
            <Button
              variant="contained"
              onClick={handleEnableRepowr}
              sx={{
                backgroundColor: '#ff9800',
                color: '#1f2024',
                fontWeight: 'bold',
                py: 1.5,
                '&:hover': {
                  backgroundColor: '#e68900',
                },
              }}
            >
              Enable Repowr
            </Button>
          )}
          {org.isRepowrEnabled && (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, gap: 1 }}>
              <Box
                component="img"
                src="https://res.cloudinary.com/repowr/image/upload/v1718739305/static/brand/Original_Logo_with_New_Spacing_Locked_Aspect_Ratio_az93la.svg"
                alt="Repowr Logo"
                sx={{
                  height: '16px',
                  width: 'auto',
                }}
              />
              <Chip
                icon={org.isRepowrEnabled ? <CheckCircle /> : <Cancel />}
                size="small"
                sx={{
                  backgroundColor: org.isRepowrEnabled ? '#4caf50' : '#f44336',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '0.75rem',
                  '& .MuiChip-icon': {
                    color: 'white',
                  },
                }}
              />
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export { Plugins };
