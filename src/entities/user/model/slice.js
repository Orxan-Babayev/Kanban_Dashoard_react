import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  isAuthenticated: false,
  session: null,
  isInitializing: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setAuth: (state, action) => {
      const payload = action.payload;

      if (payload) {
        ((state.user = payload.user),
          (state.session = payload.session),
          (state.isAuthenticated = true));
      } else {
        ((state.user = null),
          (state.session = null),
          (state.isAuthenticated = false));
      }

      if (state.isInitializing) {
        state.isInitializing = false;
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.session = null;
      state.isInitializing = false;
    },
  },
});

export const { setAuth, logout } = userSlice.actions;

export default userSlice.reducer;
