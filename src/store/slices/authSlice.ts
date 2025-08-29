import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { ValidationErrors } from "../../types/auth";
import {
  checkEmailExists,
  loginUser,
  registerUser,
} from "../../services/authService";

interface AuthState {
  email: string;
  password: string;
  displayName?: string;
  birthday?: string;
  gender?: string;
  step: number;
  isLoading: boolean;
  error: string | null;
  agreeTerms: boolean;
  agreePolicy: boolean;
  token: string | null;
  validationErrors: ValidationErrors;
}

const init: AuthState = {
  email: "",
  password: "",
  displayName: "",
  birthday: "",
  gender: "",
  step: 1,
  isLoading: false,
  error: null,
  agreeTerms: false,
  agreePolicy: false,
  token: null,
  validationErrors: {},
};

export const checkEmail = createAsyncThunk(
  "auth/check-email",
  async (email: string, { rejectWithValue }) => {
    const response = await checkEmailExists(email);
    if (response.status === 409) {
      return rejectWithValue(response.message);
    }
    return response;
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (
    data: {
      email: string;
      password: string;
      displayName?: string;
      birthday?: string;
      gender?: string;
    },
    { rejectWithValue }
  ) => {
    const response = await registerUser(data);
    if (response.status === 400) {
      return rejectWithValue(response.message);
    }
    return response;
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (data: { email: string; password: string }, { rejectWithValue }) => {
    const response = await loginUser(data);
    if (response.status === 401) {
      return rejectWithValue(response.message);
    }
    return response;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: init,
  reducers: {
    setEmail: (state, action) => {
      state.email = action.payload;
      state.error = null;
      state.validationErrors = {};
    },
    setPassword: (state, action) => {
      state.password = action.payload;
      state.validationErrors = {};
    },
    setDisplayName: (state, action) => {
      state.displayName = action.payload;
      state.validationErrors = {};
    },
    setBirthday: (state, action) => {
      state.birthday = action.payload;
      state.validationErrors = {};
    },
    setGender: (state, action) => {
      state.gender = action.payload;
      state.validationErrors = {};
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
    setAgreeTerms: (state, action) => {
      state.agreeTerms = action.payload;
    },
    setAgreePolicy: (state, action) => {
      state.agreePolicy = action.payload;
    },
    setValidationErrors: (state, action: { payload: ValidationErrors }) => {
      state.validationErrors = action.payload;
    },
    clearError: (state) => {
      state.error = null;
      state.validationErrors = {};
    },
    resetAuth: () => {
      return init;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(checkEmail.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(checkEmail.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(checkEmail.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state) => {
        state.isLoading = false;
        state.step = 5;
        state.email = "";
        state.password = "";
        state.displayName = undefined;
        state.birthday = undefined;
        state.gender = undefined;
        state.agreeTerms = false;
        state.agreePolicy = false;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.data;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const {
  setEmail,
  setPassword,
  setDisplayName,
  setBirthday,
  setGender,
  setStep,
  setAgreeTerms,
  setAgreePolicy,
  setValidationErrors,
  clearError,
  resetAuth,
} = authSlice.actions;
export default authSlice.reducer;
