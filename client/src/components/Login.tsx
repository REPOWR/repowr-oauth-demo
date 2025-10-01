import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
} from '@mui/material';
import { useUser } from '../context';

const Login: React.FC = () => {
  const { login, isLoading } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState('');

  // Demo users data
  const demoUsers = [
    { name: 'Alice', email: 'tech+alice@repowr.com' },
    { name: 'Bob', email: 'tech+bob@repowr.com' },
    { name: 'Charlie', email: 'tech+charlie@repowr.com' },
    // { name: 'Ed', email: 'tech+ed@repowr.com' },
    // { name: 'Frida', email: 'tech+frida@repowr.com' },
  ];

  const handleUserSelect = (userName: string) => {
    setSelectedUser(userName);
    const user = demoUsers.find(u => u.name === userName);
    if (user) {
      setEmail(user.email);
      setPassword('Demo1234');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    try {
      await login(email, password);
    } catch (err) {
      setError('Login failed. Please check your credentials.');
      console.error('Login error:', err);
    }
  };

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
      <Card sx={{ maxWidth: 400, width: '100%' }}>
        <CardContent sx={{ p: 4 }}>
          <Typography
            variant="h4"
            component="h1"
            gutterBottom
            sx={{
              textAlign: 'center',
              fontWeight: 'bold',
              color: '#1f2024',
              mb: 3,
            }}
          >
            Login
          </Typography>

          {/* Demo User Selection */}
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel
              sx={{
                '&.Mui-focused': {
                  color: '#ff9800',
                },
              }}
            >
              Select Demo User
            </InputLabel>
            <Select
              value={selectedUser}
              onChange={(e) => handleUserSelect(e.target.value)}
              label="Select Demo User"
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#e0e0e0',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#ff9800',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#ff9800',
                },
              }}
            >
              {demoUsers.map((user) => (
                <MenuItem key={user.name} value={user.name}>
                  {user.name} ({user.email})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <Divider sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              OR
            </Typography>
          </Divider>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              margin="normal"
              required
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: '#ff9800',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#ff9800',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#ff9800',
                },
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
              disabled={isLoading}
              sx={{
                '& .MuiOutlinedInput-root': {
                  '&:hover fieldset': {
                    borderColor: '#ff9800',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: '#ff9800',
                  },
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: '#ff9800',
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={isLoading}
              sx={{
                mt: 3,
                mb: 2,
                backgroundColor: '#ff9800',
                color: '#1f2024',
                fontWeight: 'bold',
                py: 1.5,
                '&:hover': {
                  backgroundColor: '#e68900',
                },
                '&:disabled': {
                  backgroundColor: '#ccc',
                  color: '#666',
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CircularProgress size={20} sx={{ color: '#1f2024' }} />
                  Logging in...
                </Box>
              ) : (
                'Login'
              )}
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export { Login };
