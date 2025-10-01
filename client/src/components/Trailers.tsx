import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import { LocalShipping } from '@mui/icons-material';
import { ListTrailer } from './ListTrailer';
import { useUser } from '../context';

const Trailers: React.FC = () => {
  const { trailers, isAuthenticated } = useUser();

  // Throw error if not authenticated
  if (!isAuthenticated) {
    throw new Error('Trailers component can only be used when user is authenticated');
  }

  // Throw error if no trailers
  if (!trailers || trailers.length === 0) {
    throw new Error('No trailers found for this organization');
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
            <LocalShipping />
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
              Trailers
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                fontSize: '0.85rem',
              }}
            >
              {trailers.length} trailer{trailers.length !== 1 ? 's' : ''}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <List sx={{ p: 0 }}>
          {trailers.map((trailer, index) => (
            <React.Fragment key={trailer.id}>
              <ListItem sx={{ px: 0, py: 1 }} secondaryAction={<ListTrailer trailerId={trailer.id} />}>
                <ListItemText
                  primary={
                    <Typography
                      variant="body1"
                      sx={{
                        fontWeight: 'medium',
                        color: '#1f2024',
                      }}
                    >
                      {trailer.name}
                    </Typography>
                  }
                  secondary={
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        fontSize: '0.8rem',
                      }}
                    >
                      ID: {trailer.id}, Repowr Listing: {trailer.repowrListingId || '-'}
                    </Typography>
                  }
                />
              </ListItem>
              {index < trailers.length - 1 && (
                <Divider variant="inset" component="li"  />
              )}
            </React.Fragment>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export { Trailers };
