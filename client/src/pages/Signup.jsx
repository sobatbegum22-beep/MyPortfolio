import PasswordInput from "../components/PasswordInput";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupRequest } from "../api/api";


function Signup() {
  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const data = await signupRequest(values);
      if (data.error) {
        setError(data.error);
      } else {
        setSuccess("Account created! Redirecting to sign in...");
        setTimeout(() => navigate("/signin"), 1500);
      }
    } catch (err) {
      setError("Could not reach the server");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">SB</div>
        <h1>Create Your Account</h1>
        <p className="auth-subtitle">
          Sign up to access the portfolio dashboard.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Name"
              value={values.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Email"
              value={values.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="password">Password</label>
            <PasswordInput
              id="password"
              name="password"
              placeholder="Password (min 6 characters)"
              value={values.password}
              onChange={handleChange}
            />
          </div>

          {error && <p className="auth-message auth-error">{error}</p>}
          {success && <p className="auth-message auth-success">{success}</p>}

          <button type="submit" className="auth-button">
            Sign Up
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/signin">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;