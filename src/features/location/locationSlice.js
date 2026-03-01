import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  pickup: "",
  drop: "",
};

const locationSlice = createSlice({
  name: "location",
  initialState,
  reducers: {
    setLocation: (state, action) => {
      state.pickup = action.payload.pickup;
      state.drop = action.payload.drop;
    },
    clearLocation: (state) => {
      state.pickup = "";
      state.drop = "";
    },
  },
});

export const { setLocation, clearLocation } = locationSlice.actions;
export default locationSlice.reducer;