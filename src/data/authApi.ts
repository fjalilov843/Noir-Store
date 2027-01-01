import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL || "https://auth-api-tau-neon.vercel.app";

const authApi = axios.create({
  baseURL,
});

export type LoginResponse = {
  access_token: string;
  refresh_token: string;
  token_type: string;
};

export async function refreshRequest(refreshToken: string) {
  const res = await authApi.post<LoginResponse>("/auth/refresh", {
    refresh_token: refreshToken,
  });
  return res.data;
}

export async function loginRequest(email: string, password: string) {
  const res = await authApi.post<LoginResponse>("/auth/login", {
    email,
    password,
  });
  return res.data;
}

export async function registerRequest(data: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await authApi.post("/auth/register", data);
  return res.data;
}
