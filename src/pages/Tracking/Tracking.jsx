import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearBooking } from "../../features/booking/bookingSlice";
import { useNavigate } from "react-router-dom";
import "./Tracking.css";

function Tracking() {
  const { rideDetails } = useSelector((state) => state.booking);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [status, setStatus] = useState("Confirmed");
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const stages = [
      { text: "Driver Assigned", progress: 40 },
      { text: "Driver Arriving", progress: 60 },
      { text: "Ride Started", progress: 80 },
      { text: "Ride Completed", progress: 100 },
    ];

    let index = 0;

    const interval = setInterval(() => {
      if (index < stages.length) {
        setStatus(stages[index].text);
        setProgress(stages[index].progress);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleCancel = () => {
    dispatch(clearBooking());
    navigate("/location");
  };

  if (!rideDetails) {
    return (
      <div className="container mt-5 text-center">
        <h3>No active ride</h3>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Ride Tracking</h2>

      <div className="card p-4 shadow">
        <p><strong>Pickup:</strong> {rideDetails.pickup}</p>
        <p><strong>Drop:</strong> {rideDetails.drop}</p>
        <p><strong>Vehicle:</strong> {rideDetails.vehicle.type}</p>
        <p><strong>Total Fare:</strong> ₹{rideDetails.total}</p>

        <hr />

        <h5 className="text-primary">{status}</h5>

        <div className="progress mt-3">
          <div
            className="progress-bar progress-bar-striped progress-bar-animated"
            style={{ width: `${progress}%` }}
          >
            {progress}%
          </div>
        </div>

        <button
          className="btn btn-danger mt-4 w-100"
          onClick={handleCancel}
        >
          Cancel Ride
        </button>
      </div>
    </div>
  );
}

export default Tracking;