import { useEffect } from "react";
import config from "../../config";
import { Box } from "@mui/material";

function Authorize() {
  useEffect(() => {
    const params = new URLSearchParams({
      response_type: 'code',
      client_id: config.REPOWR_CLIENT_ID,
      redirect_uri: config.REPOWR_REDIRECT_URI,
      scope: config.REPOWR_SCOPE,
      audience: config.REPOWR_API_AUDIENCE,
      state: config.REPOWR_STATE,
      screen_hint: config.REPOWR_SCREEN_HINT,
    });

    const authUrl = `${config.REPOWR_AUTHORIZE_URL}?${params.toString()}`;
    window.location.href = authUrl;
  }, []);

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
      <h3>Redirecting to OAuth Authorization Endpoints...</h3>
    </Box>
  );
}

export { Authorize };
