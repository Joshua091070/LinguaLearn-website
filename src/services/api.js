
const API_URL = import.meta.env.VITE_API_URL;

let accessToken = null;

// Store the access token in memory
export function setAccessToken(token) {
  accessToken = token;
}

// Make API requests
export async function apiRequest(
  endpoint,
  { method = "GET", body, auth = false, retry = true } = {}
) {
  const headers = {
    "Content-Type": "application/json",
  };

  if (auth && accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  let response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    credentials: "include",
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  });

  // Refresh expired access token and retry once
  if (response.status === 401 && auth && retry) {
    const refreshed = await fetch(`${API_URL}/api/auth/refresh`, {
      method: "POST",
      credentials: "include",
    });

    if (refreshed.ok) {
      const data = await refreshed.json();
      setAccessToken(data.accessToken);

      return apiRequest(endpoint, {
        method,
        body,
        auth,
        retry: false,
      });
    }

    setAccessToken(null);
  }

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.error || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return null;

  return response.json();
}

// Register
export async function registerUser(name, email, password) {
  const data = await apiRequest("/api/auth/register", {
    method: "POST",
    body: { name, email, password },
  });

  setAccessToken(data.accessToken);
  return data;
}

// Login
export async function loginUser(email, password) {
  const data = await apiRequest("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });

  setAccessToken(data.accessToken);
  return data;
}

// Logout
export async function logoutUser() {
  try {
    await apiRequest("/api/auth/logout", {
      method: "POST",
      auth: true,
    });
  } finally {
    setAccessToken(null);
  }
}

// Load dashboard
export function getDashboard() {
  return apiRequest("/api/dashboard", { auth: true });
}

// Get available languages
export function getLanguages() {
  return apiRequest("/api/languages", { auth: true });
}

// Get courses
export function getCourses(languagePairId) {
  return apiRequest(
    `/api/courses?languagePairId=${encodeURIComponent(languagePairId)}`,
    { auth: true }
  );
}
