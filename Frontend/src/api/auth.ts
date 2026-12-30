import axios, { AxiosError } from "axios";

const API = import.meta.env.VITE_API_URL as string;
if (!API) console.error("VITE_API_URL is not set");

// per-request flag: don't try to refresh the token if this request gets a 401
declare module "axios" {
  interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
  }
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
}

interface StatusResponse {
  status: string;
  message: string;
}

interface RegisterResponse extends StatusResponse {
  email: string;
  expires_at: string;
}

// UserResponse
export interface User {
  id: number;
  username: string;
  email: string;
  is_admin: boolean;
  created_at: string;
  updated_at: string | null;
}

const api = axios.create({
  baseURL: API,
  withCredentials: true, // send and receive cookies
});

let refreshing: Promise<boolean> | null = null; // shared, because refresh token rotates

const refreshSession = () =>
  (refreshing ??= api
    .post("/auth/refresh", null, { skipAuthRefresh: true })
    .then(
      () => true,
      () => false,
    )
    .finally(() => (refreshing = null)));

api.interceptors.response.use(
  (res) => {
    // axios hands back a string if the body isn't valid JSON
    if (typeof res.data !== "object" || res.data === null) {
      throw new Error("Invalid response from server");
    }
    return res;
  },
  async (error: AxiosError<{ detail?: string | { msg: string }[] }>) => {
    const { config, response } = error;
    if (!response) throw error; // network error, CORS, timeout

    if (response.status === 401 && config && !config.skipAuthRefresh) {
      if (await refreshSession()) {
        return api({ ...config, skipAuthRefresh: true }); // retry only once
      }
    }

    // 422 errors return detail as an array
    const detail = response.data?.detail;
    const msg = Array.isArray(detail) ? detail[0]?.msg : detail;
    throw new Error(msg || "Something went wrong");
  },
);

// every POST below skips the refresh, except changePassword
const post = <T>(url: string, data?: unknown, skipAuthRefresh = true) =>
  api.post<T>(url, data, { skipAuthRefresh }).then((res) => res.data);

// login expects FORM data, not JSON (axios sets the header for URLSearchParams)
export const login = (username: string, password: string) =>
  post<StatusResponse>(
    "/auth/login",
    new URLSearchParams({ username, password }),
  );

export const register = (user: RegisterData) =>
  post<RegisterResponse>("/auth/register", user);

export const verifyOtp = (email: string, otp: string) =>
  post<StatusResponse>("/auth/register/verify", { email, otp });

export const getMe = () => api.get<User>("/auth/me").then((res) => res.data);

export const logout = () => post<StatusResponse>("/auth/logout");

export const forgotPassword = (email: string) =>
  post<StatusResponse>("/auth/forgot-password", { email });

export const verifyResetToken = (token: string) =>
  post<StatusResponse>("/auth/verify-reset-token", { token });

export const resetPassword = (token: string, new_password: string) =>
  post<StatusResponse>("/auth/reset-password", { token, new_password });

export const changePassword = (curr_password: string, new_password: string) =>
  post<StatusResponse>(
    "/auth/change-password",
    { curr_password, new_password },
    false,
  );