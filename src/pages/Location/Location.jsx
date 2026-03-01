import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setLocation } from "../../features/location/locationSlice";
import "./Location.css";

function Location() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    pickup: "",
    drop: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = (e) => {
    e.preventDefault();

    if (!formData.pickup || !formData.drop) {
      alert("Please enter both locations");
      return;
    }

    dispatch(setLocation(formData));
    navigate("/vehicles");
  };

  return (
    <div className="location-container container mt-5">
      <h2>Select Your Route</h2>

      <div className="card p-4 shadow mt-4">
        <form onSubmit={handleNext}>
          <input
            type="text"
            name="pickup"
            placeholder="Pickup Location"
            className="form-control mb-3"
            value={formData.pickup}
            onChange={handleChange}
          />

          <input
            type="text"
            name="drop"
            placeholder="Drop Location"
            className="form-control mb-3"
            value={formData.drop}
            onChange={handleChange}
          />

          <button className="btn btn-primary w-100">
            Find Vehicles
          </button>
        </form>
      </div>
    </div>
  );
}

export default Location;