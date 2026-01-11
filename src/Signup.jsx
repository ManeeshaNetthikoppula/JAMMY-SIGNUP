import { useState } from "react";
import "./Signup.css";

function Signup() {
  const [isLogin, setIsLogin] = useState(false);

  return (
    <div className="container">
      {/* LEFT */}
      <div className="left">
        <div className="circle one"></div>
        <div className="circle two"></div>
      </div>

      {/* RIGHT */}
      <div className="right">
        <h1>{isLogin ? "Login to Jammy" : "Welcome to Jammy"}</h1>

        {/* FULL NAME – ONLY SIGNUP */}
        {!isLogin && (
          <div className="field">
            <label>Full Name</label>
            <input type="text" placeholder="John Doe" />
          </div>
        )}

        {/* EMAIL */}
        <div className="field">
          <label>Email</label>
          <input type="email" placeholder="Enter your Email here" />
        </div>

        {/* PASSWORD */}
        <div className="field">
          <label>Password</label>
          <input type="password" placeholder="Enter your Password" />
        </div>

        {/* BUTTON */}
        <button className="primary-btn">
          {isLogin ? "Login" : "Create Account"}
        </button>

        {/* TOGGLE TEXT */}
        <p className="login-text">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Sign up" : "Log in"}
          </span>
        </p>

        {/* OR + SOCIAL ONLY SIGNUP */}
        {!isLogin && (
          <>
            <div className="or">OR</div>
            <div className="social">
              <button className="social-btn">Sign up with Google</button>
              <button className="social-btn">Sign up with GitHub</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Signup;