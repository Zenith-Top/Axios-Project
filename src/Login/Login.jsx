import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../Login/Login.css";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPasword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const api = "http://localhost:3700/users";
  const payload = {
    username,
    password,
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post(api, payload);
      console.log(data);
      navigate("/Home");
    } catch (error) {
      console.error(error);
      setError(error);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="login-container">
        <form className="form">
          <h1>Login</h1>

          <div className="input-box">
            <input
              label="username"
              type="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
              required
            />
          </div>
          <div className="input-box">
            <input
              label="password"
              type="password"
              value={password}
              onChange={(e) => setPasword(e.target.value)}
              placeholder="Password"
              required
            />
          </div>

          <div className="remember-forgot">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <Link to="/Reset_Password">Forgot password?</Link>
          </div>

          <button type="submit" className="btn" onClick={handleLogin}>
            {/* <Link>Login </Link> */} <p>Login</p>
          </button>

          <div className="register">
            <p>
              Don't have an account? <Link to="/Register">Register</Link>
            </p>
          </div>
        </form>
      </div>
    </>
  );
};

export default Login;
