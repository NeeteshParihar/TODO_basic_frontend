import api from "./axios";
import axios from "axios";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface LoginData {
  email: string;
  password: string;
}

export interface SignupData {
  username: string;
  email: string;
  password: string;
}

export interface UpdateUserData {
  username: string;
  dob: string;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

/**
 * Pure service — only makes the network request and returns data.
 * Redux state dispatch is handled at the component / hook level.
 */
export const login = async ({ email, password }: LoginData) => {
  const res = await api.post(
    "/user/auth/login",
    { email, password },
    { withCredentials: true },
  );
  console.log("loginning user");
  console.log(res);
  return res.data;
};

export const signup = async ({ username, email, password }: SignupData) => {
  const res = await api.post(
    "/user/auth/signup",
    { username, email, password },
    { withCredentials: true },
  );
  return res.data;
};

/**
 * Uses raw axios (not the intercepted `api` instance) to avoid an
 * infinite refresh loop — this endpoint IS the token refresh endpoint.
 */
export const refreshAccessToken = async () => {
  const baseURL = import.meta.env.VITE_APP_ENVIRONMENT === "production" ? 
  import.meta.env.VITE_API_URL : "http://localhost:3000/api";
  const res = await axios.post(
    `${baseURL}/user/auth/refreshToken`,
    {},
    { withCredentials: true }, 
  );
  return res;
};

export const logoutUser = async () => {
  try {
    const res = await api.post(
      "/user/auth/logout",
      {},
      { withCredentials: true },
    );
    return res;
  } catch (error: any) {
    if (!error.response) {
      console.error("Network Error: Please check your internet connection.");
    }
    throw error;
  }
};

// ─── Profile ──────────────────────────────────────────────────────────────────

export const getUser = async () => {
  const res = await api.get("/user/profile", {
    withCredentials: true,
  });
  return res.data;
};

export const updateUser = async (data: UpdateUserData) => {
  const res = await api.patch("/user/", data, {
    withCredentials: true,
  });
  return res.data;
};
