import { forgotPasswordApi, resetPasswordApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { SerializedError } from '@reduxjs/toolkit';

type TPasswordState = {
  isLoading: boolean;
  error: SerializedError | null;
};

const initialState: TPasswordState = {
  isLoading: false,
  error: null,
};

export const forgotPassword = createAsyncThunk(
  'password/forgotPassword',
  forgotPasswordApi
);

export const resetPassword = createAsyncThunk(
  'password/resetPassword',
  resetPasswordApi
);

const passwordSlice = createSlice({
  name: 'password',
  initialState,
  reducers: {
    clearPasswordError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error;
      })
      .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(resetPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(resetPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error;
      });
  },
});

export const { clearPasswordError } = passwordSlice.actions;

export default passwordSlice.reducer;
