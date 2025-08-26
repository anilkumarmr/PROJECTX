import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    loading: false,
    isAuthenticated: false,
    username: null,
    token: null,
  },
  reducers: {
    signin: (state, action) => {
      state.loading = true;
    },
    signinSuccess: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      // state.username = action.payload.username;
      state.token = action.payload.token;
    },
    signinFailure: (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.username = action.payload.username;
      state.email = action.payload.email;
      state.token = action.payload.token;
    },
  },
});

export const { signin, signinSuccess, signinFailure } = authSlice.actions;
export default authSlice.reducer;
