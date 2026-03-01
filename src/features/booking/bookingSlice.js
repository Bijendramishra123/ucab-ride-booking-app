import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  rideDetails: null,
  history: [],
  status: "idle",
};

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    setBooking: (state, action) => {
      state.rideDetails = action.payload;
      state.history.push(action.payload);
      state.status = "confirmed";
    },
    clearBooking: (state) => {
      state.rideDetails = null;
      state.status = "idle";
    },
  },
});

export const { setBooking, clearBooking } = bookingSlice.actions;
export default bookingSlice.reducer;