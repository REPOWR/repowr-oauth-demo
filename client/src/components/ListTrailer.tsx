import { Box, Button } from "@mui/material";
import { Trailer } from "../context/api_client";
import { useUser } from "../context";

interface ListTrailerProps {
  trailerId: Trailer['id'];
}

function ListTrailer({ trailerId }: ListTrailerProps) {
  const { org } = useUser();

  if (!org) {
    throw new Error('Organization not found');
  }

  if (!org.isRepowrEnabled) {
    return null;
  }

  return (
    <Box>
      <Button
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
        List Trailer
      </Button>
    </Box>
  );
}

export { ListTrailer };
