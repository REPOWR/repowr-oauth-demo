import React from 'react';
import { useSearchParams } from 'react-router';
import { Error } from './Error';
import { Finalize } from './Finalize';
import config from '../../config';

function Callback() {
  const [searchParams] = useSearchParams();
  
  // Check for error parameters first
  const error = searchParams.get('error');
  const errorDescription = searchParams.get('error_description');
  
  // If we have error parameters, show the error widget
  if (error && errorDescription) {
    console.error(`OAuth2 Authorization Error: ${error} - ${errorDescription}`);
    return <Error error={error} errorDescription={errorDescription} />;
  }
  
  // Check for code and state parameters
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  
  // Validate code parameter
  if (!code || typeof code !== 'string') {
    console.error('Missing or invalid code parameter');
    return <Error 
      error="missing_code" 
      errorDescription="Authorization code is missing or invalid" 
    />;
  }
  
  // Validate state parameter
  if (!state || typeof state !== 'string') {
    console.error('Missing or invalid state parameter');
    return <Error 
      error="missing_state" 
      errorDescription="State parameter is missing or invalid" 
    />;
  }
  
  // Validate state matches config
  if (state !== config.REPOWR_STATE) {
    console.error(`Invalid state parameter. Expected: ${config.REPOWR_STATE}, Got: ${state}`);
    return <Error 
      error="invalid_state" 
      errorDescription={`State parameter does not match expected value. Expected: ${config.REPOWR_STATE}`} 
    />;
  }
  
  // All validations passed, pass code to Finalize component
  return <Finalize code={code} />;
}

export { Callback };
