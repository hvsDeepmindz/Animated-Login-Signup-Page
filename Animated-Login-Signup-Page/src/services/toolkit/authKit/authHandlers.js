import {
  setMode,
  setField,
  startLoading,
  finishLoading,
  setError,
} from "./authSlice";

export const handleModeChange = (dispatch, mode) => dispatch(setMode(mode));

export const handleInputChange = (dispatch, key, value) =>
  dispatch(setField({ key, value }));

export const handleLogin = async (dispatch, email, password) => {
  dispatch(startLoading());
  await new Promise((r) => setTimeout(r, 900));
  if (email.includes("@") && password.length >= 6)
    dispatch(finishLoading({ email }));
  else dispatch(setError("Invalid credentials"));
};

export const handleSignup = async (dispatch, name, email, password) => {
  dispatch(startLoading());
  await new Promise((r) => setTimeout(r, 900));
  if (name.length > 1 && email.includes("@") && password.length >= 6)
    dispatch(finishLoading({ name, email }));
  else dispatch(setError("Invalid input"));
};
