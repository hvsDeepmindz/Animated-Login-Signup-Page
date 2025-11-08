import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../services/toolkit/authKit/authSlice.js";
export default configureStore({
  reducer: {
    authApp: authReducer,
  },
});
