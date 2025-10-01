import { Box } from "@mui/material";
import { useUser } from "../../context";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Error as ErrorComponent } from "./Error";

interface FinalizeProps {
  code: string;
}

function Finalize({ code }: FinalizeProps) {
  const { enableRepowr, isAuthenticated, isLoading, isInitialized } = useUser();
  const [error, setError] = useState<Error | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isInitialized || isLoading) {
      return;
    }

    if (!isAuthenticated) {
      throw new Error('User is not authenticated');
    }

    const fn = async () => {
      try {
        await enableRepowr(code);
        navigate('/');
      } catch (error) {
        setError(error as Error);
      }
    };

    fn();
  }, [
    isInitialized,
    isLoading,
    isAuthenticated,
    enableRepowr,
    code,
    navigate,
    setError,
  ]);

  if (error) {
    return <ErrorComponent error={error.message} errorDescription={error.message} />;
  }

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
      <h3>Finalizing Repowr Integration...</h3>
    </Box>
  );
}

export { Finalize };
