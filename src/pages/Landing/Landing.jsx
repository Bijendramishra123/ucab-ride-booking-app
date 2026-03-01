import { Link } from "react-router-dom";
import "./Landing.css";

function Landing() {
  return (
    <div className="landing-container d-flex justify-content-center align-items-center">
      <div className="hero-section container text-center">
        <h1 className="fw-bold display-4">
          Book Your Ride Instantly 🚖
        </h1>

        <p className="lead mt-3">
          Fast • Reliable • Affordable
        </p>

        <Link to="/login" className="btn btn-lg btn-primary mt-4 px-4">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default Landing;