import { useState, useEffect } from "react";
import axios from "axios";
import config from "../../config/config.json";
// import { Link } from "react-router-dom";
import "./LoginScreen.css";
import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("authToken")) {
      navigate('/');
    }
  }, [navigate]);

  const loginHandler = async (e) => {
    e.preventDefault();

    const request_config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    try {
      const { data } = await axios.post('http://localhost:5000/api/authenticate/login', { email, password }, request_config);

      localStorage.setItem("authToken", data.token);

      navigate('/');
    } catch (error) {
      setError(error.response.data.error);
      setTimeout(() => {
        setError("");
      }, 5000);
    }
  };

  return (
    <div className="login-screen">
      <form onSubmit={loginHandler} className="login-screen-form">
        <h2 className="login-screen-title">Smart Health Monitoring System</h2>
        {error && <span className="error-message">{error}</span>}
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            required
            id="email"
            placeholder="Email address"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            tabIndex={1}
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            required
            id="password"
            autoComplete="true"
            placeholder="Enter your password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            tabIndex={2}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Login
        </button>

        {/* <span className="login-screen-subtext">
          Don't have an account? <Link to="/register">Register</Link>
        </span> */}
      </form>
    </div>
  );
};

export default LoginScreen;
