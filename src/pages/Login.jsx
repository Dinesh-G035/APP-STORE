import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginSuccess, } from "../UserActions";
import { useNavigate } from "react-router-dom";
import "../App.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    if (!name.trim()) {
      newErrors.name = "Username is required.";
    }
    if (!isLogin && !email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!isLogin && !/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email is invalid.";
    }
    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = () => {
    if (validateForm()) {
      dispatch(loginSuccess({ username: name, email, password }));
      alert(isLogin ? "Login Successful" : "Registration Successful");
      navigate("/");
    }
  };

  return (

    <>
    <div>
      <Header/>
    </div>
    <div className="login-container">
      <div className="login-card">
      <div>
        <h2 className="login-title">{isLogin ? "Login" : "Register"}</h2>
      </div>
        <div>
          <input
          className="input-field"
          type="text"
          placeholder="Enter username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p style={{ color: 'red', fontSize: '14px' }}>{errors.name}</p>}
        {!isLogin && (
          <>
            <input
              className="input-field"
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && <p style={{ color: 'red', fontSize: '14px' }}>{errors.email}</p>}
          </>
        )}
        <input
          className="input-field"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p style={{ color: 'red', fontSize: '14px' }}>{errors.password}</p>}
        <div className="button-group">
          <button className="login-btn" onClick={handleLogin}>
            {isLogin ? "Login" : "Register"}
          </button>
        </div>
        <p>
          {isLogin ? (
            <>
              <span className="login-msg">Don't have an account?</span>{" "}
              <button
                className="btn-login"
                onClick={() => {
                  setIsLogin(false);
                }}
              >
                Register
              </button>
            </>
          ) : (
            <>
              <span className="login-msg">Already have an account?</span>{" "}
              <button
                className="btn-login"
                onClick={() => {
                  setIsLogin(true);
                }}
              >
                Login
              </button>
            </>
          )}
        </p>
        </div>
      </div>
    </div>
    <div className="home-footer">
      <Footer/>
    </div>
    </>
  );
};

export default Login;
