const API = import.meta.env.VITE_API_URL as string;
let refreshing: Promise<Response> | null = null; // shared, because refresh token rotates
if (!API) console.error("VITE_API_URL is not set");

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

// match this to your UserResponse schema
export interface User {
  username: string;
  email: string;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  retry = true,
): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    ...options,
    credentials: "include",
  });

  if (res.status === 401 && retry) {
    refreshing ??= fetch(`${API}/auth/refresh`, {
      method: "POST",
      credentials: "include",
    }).finally(() => (refreshing = null));
    if ((await refreshing).ok) return request<T>(path, options, false);
  }

  const data = await res.json().catch(() => null);
  if (res.ok && data === null) throw new Error("Invalid response from server");
  if (!res.ok) {
    // 422 errors return detail as an array
    const msg = Array.isArray(data?.detail)
      ? data.detail[0]?.msg
      : data?.detail;
    throw new Error(msg || "Something went wrong");
  }
  return data as T;
}

const json = (body: unknown): RequestInit => ({
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

// login expects FORM data, not JSON
export const login = (username: string, password: string) =>
  request<StatusResponse>(
    "/auth/login",
    { method: "POST", body: new URLSearchParams({ username, password }) },
    false,
  );

export const register = (user: RegisterData) =>
  request<RegisterResponse>("/auth/register", json(user), false);

export const verifyOtp = (email: string, otp: string) =>
  request<StatusResponse>("/auth/register/verify", json({ email, otp }), false);

export const getMe = () => request<User>("/auth/me");

export const logout = () =>
  request<StatusResponse>("/auth/logout", { method: "POST" }, false);

export const forgotPassword = (email: string) =>
  request<StatusResponse>("/auth/forgot-password", json({ email }), false);

export const verifyResetToken = (token: string) =>
  request<StatusResponse>("/auth/verify-reset-token", json({ token }), false);

export const resetPassword = (token: string, new_password: string) =>
  request<StatusResponse>(
    "/auth/reset-password",
    json({ token, new_password }),
    false,
  );

export const changePassword = (curr_password: string, new_password: string) =>
  request<StatusResponse>(
    "/auth/change-password",
    json({ curr_password, new_password }),
  );
