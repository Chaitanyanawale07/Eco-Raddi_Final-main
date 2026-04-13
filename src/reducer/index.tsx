import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";

// Define the root state type
const rootReducer = combineReducers({
  auth: authReducer,
});

// Export the root reducer type
export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;
