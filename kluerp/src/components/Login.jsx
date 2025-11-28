// components/Login.js
import React, { useState } from "react";

function Login({ setCurrentUser }) {
  const [userType, setUserType] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    // Replace with actual user validation (users array context/state)
    if (userType && username && password) {
      // Demo: set user
      setCurrentUser({
        type: userType,
        name: username,
        role: `${userType.charAt(0).toUpperCase() + userType.slice(1)} Role`,
        avatar: "https://via.placeholder.com/80",
      });
    } else {
      alert("Please fill in all fields");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <select value={userType} onChange={(e) => setUserType(e.target.value)}>
          <option value="">Select User Type</option>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
          <option value="employee">Employee</option>
        </select>
        <input
          type="text"
          placeholder="Enter your full name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
