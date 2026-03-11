import { createSlice } from '@reduxjs/toolkit';

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    isAuthenticated: false,
    adminUser: null,
  },
  reducers: {
    login: (state, action) => {
      state.adminUser = action.payload;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.adminUser = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login, logout } = adminSlice.actions;
export default adminSlice.reducer;