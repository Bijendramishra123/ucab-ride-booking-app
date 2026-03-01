import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  vehicles: [
    { id: 1, type: "Bike", price: 80, available: true },
    { id: 2, type: "Auto", price: 120, available: true },
    { id: 3, type: "Economy", price: 200, available: true },
    { id: 4, type: "Premium", price: 350, available: true },
    { id: 5, type: "6 Seater", price: 500, available: true },
  ],
  selectedVehicle: null,
  filter: "all",
  sort: "lowToHigh",
};

const vehicleSlice = createSlice({
  name: "vehicle",
  initialState,
  reducers: {
    // Future API integration ke liye
    setVehicles: (state, action) => {
      state.vehicles = action.payload;
    },

    selectVehicle: (state, action) => {
      state.selectedVehicle = action.payload;
    },

    addVehicle: (state, action) => {
      state.vehicles.push(action.payload);
    },

    updateVehicle: (state, action) => {
      const { id, price, available } = action.payload;
      const vehicle = state.vehicles.find((v) => v.id === id);
      if (vehicle) {
        if (price !== undefined) vehicle.price = price;
        if (available !== undefined) vehicle.available = available;
      }
    },

    deleteVehicle: (state, action) => {
      state.vehicles = state.vehicles.filter(
        (v) => v.id !== action.payload
      );
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },
  },
});

export const {
  setVehicles,
  selectVehicle,
  addVehicle,
  updateVehicle,
  deleteVehicle,
  setFilter,
  setSort,
} = vehicleSlice.actions;

export default vehicleSlice.reducer;