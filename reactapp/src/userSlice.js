import { createSlice } from '@reduxjs/toolkit';

const savedUser = (() => {
  try {
    const raw = localStorage.getItem('userInfo');
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
})();

const initialState = savedUser || {
  userId: null,
  userName: null,
  role: null,
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserInfo: (state, action) => {
      state.userId = action.payload.userId;
      state.userName = action.payload.userName;
      state.role = action.payload.role;
      state.isAuthenticated = true;
      localStorage.setItem('userInfo', JSON.stringify({
        userId: action.payload.userId,
        userName: action.payload.userName,
        role: action.payload.role,
        isAuthenticated: true,
      }));
    },
    clearUserInfo: (state) => {
      state.userId = null;
      state.userName = null;
      state.role = null;
      state.isAuthenticated = false;
      localStorage.removeItem('userInfo');
    },
  },
});

export const { setUserInfo, clearUserInfo } = userSlice.actions;
export default userSlice.reducer;
