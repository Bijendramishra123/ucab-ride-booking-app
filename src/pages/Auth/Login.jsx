import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("All fields are required");
      return;
    }

    // Admin Credentials
    const isAdmin =
      formData.email === "admin@ucab.com" &&
      formData.password === "admin123";

    dispatch(
      loginSuccess({
        user: formData.email,
        role: isAdmin ? "admin" : "user",
      })
    );

    navigate("/location");
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Login</h2>

      <form onSubmit={handleLogin} className="card p-4 shadow">
        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={formData.password}
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
        />

        <button className="btn btn-primary w-100">
          Login
        </button>
      </form>

      <p className="text-center mt-3">
        Admin Login: admin@ucab.com / admin123
      </p>
    </div>
  );
}

export default Login;