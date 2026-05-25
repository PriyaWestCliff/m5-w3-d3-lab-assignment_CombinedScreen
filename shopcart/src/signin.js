import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import FacebookLogin from "react-facebook-login";

function SignIn() {
  const [user, setUser] = useState({
    name: "",
    email: ""
  });

  const navigate = useNavigate();

  const handleChange = event => {
    setUser({
      ...user,
      [event.target.name]: event.target.value
    });
  };

  const handleLogin = () => {
    navigate("/checkout", {
      state: {
        name: user.name
      }
    });
  };

  const responseFacebook = response => {
    navigate("/checkout", {
      state: {
        name: response.name
      }
    });
  };

  return (
    <div className="signin-page">
      <h2>Sign In</h2>

      <div className="signin-box">
        <p>Please login using one of the following:</p>

        <div className="signin-form-box">
          <label>Name:</label>

          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={user.name}
            onChange={handleChange}
          />

          <label>Email:</label>

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={user.email}
            onChange={handleChange}
          />

          <button
            className="btn btn-success btn-sm login-button"
            onClick={handleLogin}
          >
            Login
          </button>
        </div>

        <div className="facebook-button">
          <FacebookLogin
            appId="3920492621415987"
            autoLoad={false}
            fields="name,email,picture"
            scope="public_profile"
            callback={responseFacebook}
            icon="fa-facebook"
            textButton="LOGIN WITH FACEBOOK"
          />
        </div>
      </div>
    </div>
  );
}

export default SignIn;