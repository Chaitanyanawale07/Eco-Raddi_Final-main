import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  signupData: any; // Change `any` to a specific type if possible
  loading: boolean;
  token: string | null;
}

const initialState: AuthState = {
  signupData: null,
  loading: false,
  token: localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token") as string) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSignupData(state, action: PayloadAction<any>) {
      // Change `any` to the specific type of signupData
      state.signupData = action.payload;
      console.log("signupData", state.signupData);
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setToken(state, action: PayloadAction<string | null>) {
      state.token = action.payload;
      console.log("token", state.token);
    },
  },
});

export const { setSignupData, setLoading, setToken } = authSlice.actions;

export default authSlice.reducer;
