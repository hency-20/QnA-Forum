import { type PayloadAction, createSlice } from "@reduxjs/toolkit";

export type UserState = {
  id: string;
  name: string;
  email: string;
  role: string;
  img: string;
  isLoggedIn: boolean;
};

const initialState: UserState = {
  id: "",
  name: "",
  email: "",
  role: "",
  img: "",
  isLoggedIn: false,
};

const user = createSlice({
  name: "person",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Partial<UserState>>) => {
      return { ...state, ...action.payload, isLoggedIn: true };
    },
    clearUser: () => {
      return {
        ...initialState,
      };
    },
  },
});

export const currentUser = (state: { user: UserState }) => state.user;
console.log(currentUser,"reduxxxxx");


export const { setUser, clearUser } = user.actions;
export default user.reducer;
