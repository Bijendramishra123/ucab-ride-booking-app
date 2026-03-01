import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { clearLocation } from "../features/location/locationSlice";
import { clearBooking } from "../features/booking/bookingSlice";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { isAuthenticated, role } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearLocation());
    dispatch(clearBooking());
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
      <Link className="navbar-brand" to="/">
        UCAB
      </Link>

      <div className="ms-auto">
        {!isAuthenticated ? (
          <>
            <Link className="btn btn-outline-primary me-2" to="/login">
              Login
            </Link>
            <Link className="btn btn-primary" to="/signup">
              Signup
            </Link>
          </>
        ) : (
          <>
            <Link className="btn btn-outline-primary me-2" to="/location">
              Book Ride
            </Link>

            <Link className="btn btn-outline-primary me-2" to="/history">
              Ride History
            </Link>

            {role === "admin" && (
              <Link className="btn btn-warning me-2" to="/admin">
                Admin Panel
              </Link>
            )}

            <button className="btn btn-danger" onClick={handleLogout}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;