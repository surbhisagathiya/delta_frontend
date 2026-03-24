import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import api from "../api/axios";

interface User {
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  token: localStorage.getItem("token") || null,
  loading: false,
  error: null,
};

// ===== Thunk for login API =====
export const loginUser =
  (email: string, password: string) => async (dispatch: any) => {
    dispatch(loginRequest());
    try {
      const res = await api.post("/auth/login", { email, password });
      dispatch(loginSuccess({ user: res.data.user, token: res.data.token }));
    } catch (err: any) {
      dispatch(loginFailure(err.response?.data?.message || "Login failed"));
    }
  };

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ user: User; token: string }>,
    ) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      localStorage.setItem("token", action.payload.token);
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
    },
  },
});

export const { loginRequest, loginSuccess, loginFailure, logout } =
  authSlice.actions;
export default authSlice.reducer;
