/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mode: "login",
  user: null,
  loading: false,
  error: null,
};

const slice = createSlice({
  name: "authApp",
  initialState: initialState,
  reducers: {
    setMode(state, action) {
      state.mode = action.payload;
    },
    setField: (state, action) => {
      state[action.payload.key] = action.payload.value;
    },
    startLoading(state) {
      state.loading = true;
      state.error = null;
    },
    finishLoading(state, action) {
      state.loading = false;
      state.user = action.payload;
    },
    setError(state, action) {
      state.loading = false;
      state.error = action.payload;
    },
    logout(state) {
      state.user = null;
    },
  },
});

export const {
  setMode,
  setField,
  startLoading,
  finishLoading,
  setError,
  logout,
} = slice.actions;
export default slice.reducer;
