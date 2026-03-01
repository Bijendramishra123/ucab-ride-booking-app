import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();
  const [method, setMethod] = useState("UPI");

  const handlePayment = () => {
    alert("Payment Successful ✅");
    navigate("/tracking");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Select Payment Method</h2>

      <div className="card p-4 shadow">
        <div className="form-check">
          <input
            type="radio"
            className="form-check-input"
            checked={method === "UPI"}
            onChange={() => setMethod("UPI")}
          />
          <label className="form-check-label">UPI</label>
        </div>

        <div className="form-check mt-2">
          <input
            type="radio"
            className="form-check-input"
            checked={method === "Card"}
            onChange={() => setMethod("Card")}
          />
          <label className="form-check-label">Credit / Debit Card</label>
        </div>

        <button
          className="btn btn-success mt-4 w-100"
          onClick={handlePayment}
        >
          Pay Now
        </button>
      </div>
    </div>
  );
}

export default Payment;