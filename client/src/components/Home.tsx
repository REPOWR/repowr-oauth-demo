import { Box } from "@mui/material";
import { useUser } from "../context";
import { Login } from "./Login";
import { Dashboard } from "./Dashboard";

function Home() {
  const { isAuthenticated, isInitialized, isLoading } = useUser();

  if (!isInitialized || isLoading) {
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
        <h3>Loading...</h3>
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return <Dashboard />;
}
  
export { Home };
