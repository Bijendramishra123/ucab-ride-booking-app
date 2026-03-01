import { useSelector } from "react-redux";
import "./History.css";

function History() {
  const { history } = useSelector((state) => state.booking);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Ride History</h2>

      {history.length === 0 ? (
        <p className="text-center">No rides yet</p>
      ) : (
        history.map((ride, index) => (
          <div key={index} className="card p-3 mb-3 shadow-sm">
            <p><strong>Pickup:</strong> {ride.pickup}</p>
            <p><strong>Drop:</strong> {ride.drop}</p>
            <p><strong>Vehicle:</strong> {ride.vehicle.type}</p>
            <p><strong>Total:</strong> ₹{ride.total}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;