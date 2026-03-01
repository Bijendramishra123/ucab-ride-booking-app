import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import "./Summary.css";

function Summary() {
  const navigate = useNavigate();

  const { pickup, drop } = useSelector((state) => state.location);
  const { selectedVehicle } = useSelector((state) => state.vehicle);

  if (!selectedVehicle) {
    return (
      <div className="container mt-5 text-center">
        <h3>No vehicle selected</h3>
      </div>
    );
  }

  const tax = 20;
  const total = selectedVehicle.price + tax;

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Ride Summary</h2>

      <div className="card p-4 shadow">
        <p><strong>Pickup:</strong> {pickup}</p>
        <p><strong>Drop:</strong> {drop}</p>
        <p><strong>Vehicle:</strong> {selectedVehicle.type}</p>
        <p><strong>Base Fare:</strong> ₹{selectedVehicle.price}</p>
        <p><strong>Tax:</strong> ₹{tax}</p>

        <hr />

        <h4>Total: ₹{total}</h4>

        <button
          className="btn btn-success w-100 mt-3"
          onClick={() => navigate("/confirmation")}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Summary;