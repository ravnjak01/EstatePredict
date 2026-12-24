import { api, setAccessToken } from "./axios";
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest
} from "../models/auth";

export const login = async (data: LoginRequest) => {
  const response = await api.post<AuthResponse>(
    "/auth/login",
    data
  );

  setAccessToken(response.data.accessToken);

  return response.data;
};

export const register = async (data: RegisterRequest) => {
  const response = await api.post<AuthResponse>(
    "/auth/register",
    data
  );

  setAccessToken(response.data.accessToken);

  return response.data;
};

export const refresh = async () => {
  const response = await api.post<AuthResponse>(
    "/auth/refresh"
  );

  setAccessToken(response.data.accessToken);

  return response.data;
};

export const logout = async () => {
  try {
    await api.post("/auth/logout");
  } finally {
    setAccessToken(null);
  }
};