import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setBooking } from "../../features/booking/bookingSlice";
import "./Confirmation.css";

function Confirmation() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { pickup, drop } = useSelector((state) => state.location);
  const { selectedVehicle } = useSelector((state) => state.vehicle);

  if (!selectedVehicle) {
    return (
      <div className="container mt-5 text-center">
        <h3>No booking found</h3>
      </div>
    );
  }

  const tax = 20;
  const total = selectedVehicle.price + tax;

  const handleConfirm = () => {
    const bookingData = {
      pickup,
      drop,
      vehicle: selectedVehicle,
      total,
      status: "confirmed",
    };

    dispatch(setBooking(bookingData));
    navigate("/tracking");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Confirm Your Ride</h2>

      <div className="card p-4 shadow">
        <p><strong>Pickup:</strong> {pickup}</p>
        <p><strong>Drop:</strong> {drop}</p>
        <p><strong>Vehicle:</strong> {selectedVehicle.type}</p>
        <p><strong>Total Fare:</strong> ₹{total}</p>

        <button
          className="btn btn-success w-100 mt-3"
          onClick={handleConfirm}
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default Confirmation;