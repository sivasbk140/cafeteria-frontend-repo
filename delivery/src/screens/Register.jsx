import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { useUser } from "../context/UserContext.jsx";
import { getErrorMessage } from "../utils/helpers.js";

const initialForm = { name: "", email: "", password: "" };

function Register() {
  const navigate = useNavigate();
  const { register } = useUser();
  const [form, setForm] = useState(initialForm);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setServerError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await register(form);
      navigate("/login", { replace: true });
    } catch (err) {
      console.error(err);
      setServerError(getErrorMessage(err, "Registration failed."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light px-3">
      <div
        className="bg-white rounded shadow-sm p-4 w-100"
        style={{ maxWidth: "440px" }}
      >
        <div className="text-center mb-4">
          <img src={logo} alt="The Breeze" className="mb-3 auth-logo" />
          <h4 className="fw-bold mb-1">Delivery Staff Register</h4>
          <p className="text-muted small mb-0">
            Create an account for delivery assignments.
          </p>
        </div>

        {serverError && (
          <div className="alert alert-danger py-2">{serverError}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small text-muted">Name</label>
            <input
              name="name"
              className="form-control"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label small text-muted">Email</label>
            <input
              name="email"
              type="email"
              className="form-control"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-4">
            <label className="form-label small text-muted">Password</label>
            <input
              name="password"
              type="password"
              className="form-control"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <button
            type="submit"
            className="btn btn-success w-100 py-2 fw-semibold"
            disabled={loading}
          >
            {loading ? "Creating..." : "Register"}
          </button>
        </form>

        <div className="text-center mt-3 small">
          Already registered? <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
