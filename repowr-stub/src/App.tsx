import React, { useCallback, useState } from 'react';
import auth0 from 'auth0-js';

function App() {
  // Get URL search parameters
  const urlParams = new URLSearchParams(window.location.search);
  
  // Extract required parameters
  const redirectUri = urlParams.get('redirect_uri');
  const state = urlParams.get('state');
  const responseType = urlParams.get('response_type');
  const scope = urlParams.get('scope');
  
  // Log the parameters
  console.log('OAuth2 Parameters:', {
    redirectUri,
    state,
    responseType,
    scope
  });
  
  // Validate required parameters
  const requiredParams = {
    redirectUri,
    state,
    responseType,
    scope
  };
  
  const missingParams = Object.entries(requiredParams)
    .filter(([key, value]) => !value)
    .map(([key]) => key);
  
  if (missingParams.length > 0) {
    throw new Error(`Missing required OAuth2 parameters: ${missingParams.join(', ')}`);
  }
  
  const webAuth = new auth0.WebAuth({
    domain: 'https://repowr-staging.us.auth0.com',
    clientID: 'hPJA4Rg2AIRZ2j2fGMiUtvPBlohXx0YQ',
    leeway: 30,
    redirectUri: redirectUri!,
    state: state!,
    responseType: responseType!,
    scope: scope!,
  });

  // Form state
  const [values, setValues] = useState({
    identifier: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState('');

  // Demo users data
  const demoUsers = [
    { name: 'Alice', email: 'tech+alice@repowr.com' },
    { name: 'Bob', email: 'tech+bob@repowr.com' },
    { name: 'Deb', email: 'tech+deb@repowr.com' },
  ];

  const handleUserSelect = (userName: string) => {
    setSelectedUser(userName);
    const user = demoUsers.find(u => u.name === userName);
    if (user) {
      setValues({
        identifier: user.email,
        password: 'Demo1234!',
      });
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues(prev => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (error) setError(null);
  };

  const handleAuthError = (err: any) => {
    console.error('Auth error:', err);
    setError(err.description || err.error || 'Authentication failed');
  };

  const onSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!values.identifier || !values.password) {
      setError('Please fill in all fields');
      return;
    }

    webAuth.login(
      {
        realm: 'Username-Password-Authentication',
        email: values.identifier,
        password: values.password,
      },
      handleAuthError
    );
  }, [values.identifier, values.password]);

  return (
    <div className="App">
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px',
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '8px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          width: '100%',
          maxWidth: '400px',
        }}>
          <h2 style={{
            textAlign: 'center',
            marginBottom: '30px',
            color: '#333',
          }}>
            Repowr Login
          </h2>

          {/* Demo User Selection */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: 'bold',
              color: '#555',
            }}>
              Select Demo User:
            </label>
            <select
              value={selectedUser}
              onChange={(e) => handleUserSelect(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
              }}
            >
              <option value="">Choose a demo user...</option>
              {demoUsers.map((user) => (
                <option key={user.name} value={user.name}>
                  {user.name} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div style={{
            height: '1px',
            backgroundColor: '#eee',
            margin: '20px 0',
            position: 'relative',
          }}>
            <span style={{
              position: 'absolute',
              top: '-10px',
              left: '50%',
              transform: 'translateX(-50%)',
              backgroundColor: 'white',
              padding: '0 10px',
              color: '#999',
              fontSize: '12px',
            }}>
              OR
            </span>
          </div>

          {/* Error Display */}
          {error && (
            <div style={{
              backgroundColor: '#fee',
              color: '#c33',
              padding: '10px',
              borderRadius: '4px',
              marginBottom: '20px',
              fontSize: '14px',
            }}>
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={onSubmit}>
            <div style={{ marginBottom: '20px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: 'bold',
                color: '#555',
              }}>
                Email:
              </label>
              <input
                type="email"
                name="identifier"
                value={values.identifier}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
                placeholder="Enter your email"
                required
              />
            </div>

            <div style={{ marginBottom: '30px' }}>
              <label style={{
                display: 'block',
                marginBottom: '8px',
                fontWeight: 'bold',
                color: '#555',
              }}>
                Password:
              </label>
              <input
                type="password"
                name="password"
                value={values.password}
                onChange={handleInputChange}
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                }}
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '12px',
                backgroundColor: '#ff9800',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.backgroundColor = '#e68900';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.backgroundColor = '#ff9800';
              }}
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
