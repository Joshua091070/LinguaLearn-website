
import api, { setAccessToken } from "./api";

export const registerUser = async (userData) => {
  const response = await api.post(
    "/api/auth/register",
    userData
  );

  setAccessToken(response.data.accessToken);
  return response.data;
};

export const loginUser = async (userData) => {
  const response = await api.post(
    "/api/auth/login",
    userData
  );

  setAccessToken(response.data.accessToken);
  return response.data;
};

export const logoutUser = async () => {
  try {
    await api.post("/api/auth/logout");
  } finally {
    setAccessToken(null);
  }
};

export const restoreSession = async () => {
  const response = await api.post("/api/auth/refresh");

  setAccessToken(response.data.accessToken);

  return response.data;
};