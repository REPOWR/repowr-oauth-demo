import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { useNavigate } from "react-router";
import * as API from './api_client';
import config from '../config';

// Context type
interface UserContextType {
  user: API.User | null;
  org: API.Organization | null;
  trailers: API.Trailer[] | null;
  token: string | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  isInitialized: boolean;
  enableRepowr: (code: string) => Promise<void>;
}

// Create context
const UserContext = createContext<UserContextType | null>(null);

// Provider component
interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<API.User | null>(null);
  const [org, setOrg] = useState<API.Organization | null>(null);
  const [trailers, setTrailers] = useState<API.Trailer[] | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isInitialized, setIsInitialized] = useState(false);

  // Check if user is authenticated
  const isAuthenticated = !!user && !!token;

  // Function to logout
  const logout = useCallback((): void => {
    localStorage.removeItem(config.TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
    setOrg(null);
    setTrailers(null);
    
  }, [setToken, setUser, setOrg, setTrailers]);

  // Function to login
  const login = useCallback(async (username: string, password: string): Promise<void> => {
    try {
      setIsLoading(true);
      const newToken = await API.login(username, password);
      // Store token in localStorage
      localStorage.setItem(config.TOKEN_STORAGE_KEY, newToken);
      setToken(newToken);

      // Fetch user data
      const userData = await API.fetchUserData(newToken);
      setUser(userData);

      // Fetch organization data
      const orgData = await API.fetchOrgData(newToken);
      setOrg(orgData);

      // Fetch trailers data
      const trailersData = await API.fetchTrailersData(newToken);
      setTrailers(trailersData);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [
    setIsLoading,
    setToken,
    setUser,
    setOrg,
    setTrailers,
  ]);

  // Initialize authentication state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const storedToken = localStorage.getItem(config.TOKEN_STORAGE_KEY);
        
        if (storedToken) {
          // Verify token by fetching user data
          const userData = await API.fetchUserData(storedToken);
          setToken(storedToken);
          setUser(userData);

          // Fetch organization data
          const orgData = await API.fetchOrgData(storedToken);
          setOrg(orgData);

          // Fetch trailers data
          const trailersData = await API.fetchTrailersData(storedToken);
          setTrailers(trailersData);
        }
        setIsInitialized(true);
      } catch (error) {
        logout();
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, [logout, setIsInitialized]);

  const enableRepowr = useCallback(async (code: string): Promise<void> => {
    if (!token) {
      throw new Error('Token is not set');
    }
    await API.enableRepowr(token, code);
    const orgData = await API.fetchOrgData(token);
    setOrg(orgData);
  }, [token, setOrg]);

  const value: UserContextType = {
    user,
    org,
    trailers,
    token,
    isLoading,
    login,
    logout,
    isAuthenticated,
    isInitialized,
    enableRepowr,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

// Hook to use the context
export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === null) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
