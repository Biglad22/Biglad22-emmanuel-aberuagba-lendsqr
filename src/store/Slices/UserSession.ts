import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type UserSessionState = {
  userId: string;
  fullName: string;
  userName: string;
  email: string;
  profilePicture: string;
  accessToken: string | null;
  refreshToken: string | null;
};

const initialState: UserSessionState = {
  userId: "",
  fullName: "",
  userName: "",
  email: "",
  profilePicture: "",
  accessToken: null,
  refreshToken: null,
};

const userSessionSlice = createSlice({
  name: "userSession",
  initialState,
  reducers: {
    setUserSession(state, action: PayloadAction<Partial<UserSessionState>>) {
      return { ...state, ...action.payload };
    },
    clearUserSession() {
      return { ...initialState };
    },
    updateProfile(
      state,
      action: PayloadAction<
        Partial<Pick<UserSessionState, "fullName" | "userName" | "email" | "profilePicture">>
      >
    ) {
      Object.assign(state, action.payload);
    },
    setAccessToken(state, action: PayloadAction<string | null>) {
      state.accessToken = action.payload ?? "";
    },
    setRefreshToken(state, action: PayloadAction<string | null>) {
      state.refreshToken = action.payload ?? "";
    },
  },
});

export const {
  setUserSession,
  clearUserSession,
  updateProfile,
  setAccessToken,
  setRefreshToken,
} = userSessionSlice.actions;


export default userSessionSlice.reducer;