import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type UIState = {
  isSidebarOpen: boolean;
};

const initialState: UIState = {
  isSidebarOpen: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    openSidebar(state) {
      state.isSidebarOpen = true;
    },
    closeSidebar(state) {
      state.isSidebarOpen = false;
    },
    setSidebar(state, action: PayloadAction<boolean>) {
      state.isSidebarOpen = action.payload;
    },
  },
});

export const { toggleSidebar, openSidebar, closeSidebar, setSidebar } = uiSlice.actions;

export const selectIsSidebarOpen = (state: any) => !!state.ui?.isSidebarOpen;

export default uiSlice.reducer;