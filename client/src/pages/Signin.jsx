import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signinRequest } from "../api/api";
import { useAuth } from "../context/AuthContext";
import PasswordInput from "../components/PasswordInput";

function Signin() {
    const [values, setValues] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        try {
            const data = await signinRequest(values);
            if (data.error) {
                setError(data.error);
            } else {
                login(data);
                navigate("/");
            }
        } catch (err) {
            setError("Could not reach the server");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-logo">SB</div>
                <h1>Welcome Back</h1>
                <p className="auth-subtitle">
                    Sign in to continue to your account.
                </p>

                <form onSubmit={handleSubmit}>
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
                            placeholder="Password"
                            value={values.password}
                            onChange={handleChange}
                        />
                    </div>

                    {error && <p className="auth-message auth-error">{error}</p>}

                    <button type="submit" className="auth-button">
                        Sign In
                    </button>
                </form>

                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </div>
    );
}

export default Signin;
