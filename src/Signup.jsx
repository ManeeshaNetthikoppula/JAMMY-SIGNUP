import React, { useState } from "react";
import "./LoginSignup.css";
import { FaEye, FaEyeSlash, FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container">
      {/* LEFT SIDE */}
      <div className="left">
        <h1>Hello Jammy 👋</h1>
        <p>
          {isLogin
            ? "Login to continue your journey with us"
            : "Create your account and start your journey with us"}
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <h2>{isLogin ? "Login" : "Sign Up"}</h2>

        <form>
          {!isLogin && (
            <input type="text" placeholder="Full Name" />
          )}

          <input type="email" placeholder="Email Address" />

          {/* PASSWORD FIELD */}
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button className="signup-btn">
            {isLogin ? "Login" : "Create Account"}
          </button>

          <div className="or">or</div>

          <button type="button" className="social-btn google">
            <FcGoogle /> {isLogin ? "Login" : "Sign up"} with Google
          </button>

          <button type="button" className="social-btn github">
            <FaGithub /> {isLogin ? "Login" : "Sign up"} with GitHub
          </button>
        </form>

        <p className="switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Sign Up" : " Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;