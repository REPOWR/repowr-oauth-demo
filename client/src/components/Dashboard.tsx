import { Box } from "@mui/material";
import { Profile } from "./Profile";
import { Plugins } from "./Plugins";
import { Trailers } from "./Trailers";

function Dashboard() {
  return (
    <Box
      sx={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 2,
        gap: 3,
      }}
    >
      {/* Top row: Profile and Plugins side by side */}
      <Box
        sx={{
          display: 'flex',
          gap: 3,
          width: '100%',
          maxWidth: 800,
          justifyContent: 'center',
          paddingX: 3,
        }}
      >
        <Profile />
        <Plugins />
      </Box>
      
      {/* Bottom row: Trailers full width */}
      <Box
        sx={{
          width: '100%',
          maxWidth: 800,
          display: 'flex',
          justifyContent: 'center',
          paddingX: 3,
        }}
      >
        <Trailers />
      </Box>
    </Box>
  );
}

export { Dashboard };
