import { useSelector, useDispatch } from "react-redux";
import {
  addVehicle,
  updateVehicle,
  deleteVehicle,
} from "../../features/vehicle/vehicleSlice";
import { useState } from "react";
import "./Admin.css";

function Admin() {
  const dispatch = useDispatch();
  const { vehicles } = useSelector((state) => state.vehicle);

  const [formData, setFormData] = useState({
    type: "",
    price: "",
  });

  const handleAdd = () => {
    if (!formData.type || !formData.price) return;

    dispatch(
      addVehicle({
        id: Date.now(),
        type: formData.type,
        price: Number(formData.price),
        available: true,
      })
    );

    setFormData({ type: "", price: "" });
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Admin Dashboard</h2>

      {/* Add Vehicle */}
      <div className="card p-3 shadow mb-4">
        <h5>Add New Vehicle</h5>
        <input
          type="text"
          placeholder="Vehicle Type"
          className="form-control mb-2"
          value={formData.type}
          onChange={(e) =>
            setFormData({ ...formData, type: e.target.value })
          }
        />
        <input
          type="number"
          placeholder="Price"
          className="form-control mb-2"
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: e.target.value })
          }
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add Vehicle
        </button>
      </div>

      {/* Vehicle List */}
      {vehicles.map((v) => (
        <div key={v.id} className="card p-3 mb-3 shadow-sm">
          <h5>{v.type}</h5>
          <p>Price: ₹{v.price}</p>
          <p>
            Status:{" "}
            <span className={v.available ? "text-success" : "text-danger"}>
              {v.available ? "Available" : "Not Available"}
            </span>
          </p>

          <button
            className="btn btn-warning me-2"
            onClick={() =>
              dispatch(
                updateVehicle({
                  id: v.id,
                  price: v.price + 10,
                  available: !v.available,
                })
              )
            }
          >
            Toggle / Update
          </button>

          <button
            className="btn btn-danger"
            onClick={() => dispatch(deleteVehicle(v.id))}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;