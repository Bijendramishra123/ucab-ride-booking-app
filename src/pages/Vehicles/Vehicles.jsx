import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setVehicles,
  selectVehicle,
  setFilter,
  setSort,
} from "../../features/vehicle/vehicleSlice";
import { useNavigate } from "react-router-dom";
import "./Vehicles.css";

function Vehicles() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { vehicles, filter, sort, selectedVehicle } = useSelector(
    (state) => state.vehicle
  );

  const { pickup, drop } = useSelector((state) => state.location);

  // Dummy API Data
  useEffect(() => {
    const dummyVehicles = [
      { id: 1, type: "Bike", price: 80 },
      { id: 2, type: "Auto", price: 120 },
      { id: 3, type: "Economy", price: 200 },
      { id: 4, type: "Premium", price: 350 },
      { id: 5, type: "6 Seater", price: 500 },
    ];

    dispatch(setVehicles(dummyVehicles));
  }, [dispatch]);

  // Filter
  let filteredVehicles =
    filter === "all"
      ? vehicles
      : vehicles.filter((v) => v.type === filter);

  // Sort
  if (sort === "lowToHigh") {
    filteredVehicles = [...filteredVehicles].sort(
      (a, b) => a.price - b.price
    );
  } else {
    filteredVehicles = [...filteredVehicles].sort(
      (a, b) => b.price - a.price
    );
  }

  const handleSelect = (vehicle) => {
    dispatch(selectVehicle(vehicle));
  };

  const handleNext = () => {
    if (!selectedVehicle) {
      alert("Please select a vehicle");
      return;
    }
    navigate("/summary");
  };

  return (
    <div className="container mt-4">
      <div className="alert alert-info text-center">
        Route: {pickup} → {drop}
      </div>

      <h2 className="text-center mb-4">Choose Your Ride</h2>

      {/* Filter */}
      <div className="d-flex justify-content-between mb-3">
        <select
          className="form-select w-50 me-2"
          onChange={(e) => dispatch(setFilter(e.target.value))}
        >
          <option value="all">All</option>
          <option value="Bike">Bike</option>
          <option value="Auto">Auto</option>
          <option value="Economy">Economy</option>
          <option value="Premium">Premium</option>
          <option value="6 Seater">6 Seater</option>
        </select>

        <select
          className="form-select w-50"
          onChange={(e) => dispatch(setSort(e.target.value))}
        >
          <option value="lowToHigh">Price: Low to High</option>
          <option value="highToLow">Price: High to Low</option>
        </select>
      </div>

      {/* Vehicle Cards */}
      <div className="row">
        {filteredVehicles.map((vehicle) => (
          <div key={vehicle.id} className="col-md-4 mb-4">
            <div
              className={`card p-3 shadow-sm vehicle-card ${
                selectedVehicle?.id === vehicle.id ? "selected" : ""
              }`}
              onClick={() => handleSelect(vehicle)}
            >
              <h5>{vehicle.type}</h5>
              <p>₹ {vehicle.price}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary w-100 mt-3" onClick={handleNext}>
        Continue
      </button>
    </div>
  );
}

export default Vehicles;