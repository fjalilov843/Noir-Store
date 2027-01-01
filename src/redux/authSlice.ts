import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import {
  loginRequest,
  registerRequest,
  type LoginResponse,
} from "../data/authApi";
import { toAppError, type AppError } from "../utils/appError";

export type LoginPayLoad = {
  email: string;
  password: string;
};

export type RegisterPayLoad = {
  name: string;
  email: string;
  password: string;
};

export type AuthState = {
  token: string | null;
  loading: boolean;
  error: AppError | null;
};

const initialState: AuthState = {
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
};

export const loginUser = createAsyncThunk<
  LoginResponse,
  LoginPayLoad,
  { rejectValue: AppError }
>("auth/login", async ({ email, password }, { rejectWithValue }) => {
  try {
    const data = await loginRequest(email, password);
    return data;
  } catch (err: unknown) {
    return rejectWithValue(toAppError(err));
  }
});

export const registerUser = createAsyncThunk<
  LoginResponse,
  RegisterPayLoad,
  { rejectValue: AppError }
>("auth/register", async ({ name, email, password }, { rejectWithValue }) => {
  try {
    const data = await registerRequest({ name, email, password });
    return data;
  } catch (err: unknown) {
    return rejectWithValue(toAppError(err));
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("refresh_token");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.loading = false;
          state.token = action.payload.access_token;
          localStorage.setItem("token", action.payload.access_token);
          localStorage.setItem("refresh_token", action.payload.refresh_token);
        },
      )
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? null;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        registerUser.fulfilled,
        (state, action: PayloadAction<LoginResponse>) => {
          state.loading = false;
          state.token = action.payload.access_token;
          localStorage.setItem("token", action.payload.access_token);
          localStorage.setItem("refresh_token", action.payload.refresh_token);
        },
      )
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? null;
      });
  },
});

export const { logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
