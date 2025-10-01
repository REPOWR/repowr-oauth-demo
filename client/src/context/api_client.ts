import config from '../config';

// User type from the backend
export type Role = "admin" | "user";

export type User = {
  id: string;
  email: string;
  role: Role;
}

export type Organization = {
  id: string;
  name: string;
  isRepowrEnabled: boolean;
  // repowrCredentials: RepowrCredentials;
}

export type Trailer = {
  id: string;
  name: string;
  orgId: string;
  repowrListingId?: string;
}

function getHeaders(authToken?: string) {
  const headers: RequestInit['headers'] = {
    "ngrok-skip-browser-warning": "69420",
    'Content-Type': 'application/json',
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
}

const login = async (email: string, password: string): Promise<string> => {
  const response = await fetch(`${config.API_BASE_URL}/login`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, password }),
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || 'Login failed');
  }
  
  const { token } = await response.json();
  return token;
}

// Function to fetch user data from /me endpoint
const fetchUserData = async (authToken: string): Promise<User> => {
  const response = await fetch(`${config.API_BASE_URL}/me`, {
    headers: getHeaders(authToken),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }

  return response.json();
};

const fetchOrgData = async (authToken: string): Promise<Organization> => {
  const response = await fetch(`${config.API_BASE_URL}/my-org`, {
    headers: getHeaders(authToken),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch organization data');
  }

  return response.json();
};

const fetchTrailersData = async (authToken: string): Promise<Trailer[]> => {
  const response = await fetch(`${config.API_BASE_URL}/my-trailers`, {
    headers: getHeaders(authToken),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch trailers data');
  }

  return response.json();
};

const enableRepowr = async (authToken: string, code: string): Promise<void> => {
  const response = await fetch(`${config.API_BASE_URL}/enable-repowr`, {
    method: 'POST',
    headers: getHeaders(authToken),
    body: JSON.stringify({ code }),
  });

  if (!response.ok) {
    throw new Error('Failed to enable Repowr');
  }
};

export { fetchUserData, login, fetchOrgData, fetchTrailersData, enableRepowr };
