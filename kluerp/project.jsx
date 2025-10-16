// App.js
import React, { useState } from 'react';
import './App.css'; // Place converted CSS here

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div className="app">
      {!loggedIn ? <Login onLogin={() => setLoggedIn(true)} /> : <Dashboard />}
    </div>
  );
}

// Login Component
function Login({ onLogin }) {
  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-logo">
          <h1>
            Eduspan<span>Manage</span>
          </h1>
          <p>Educational ERP System</p>
        </div>
        <form className="login-form" onSubmit={e => { e.preventDefault(); onLogin(); }}>
          <div className="form-group">
            <label htmlFor="user-type">Select User Type</label>
            <select id="user-type" className="form-control">
              <option value="">-- Select User Type --</option>
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
              <option value="employee">Employee</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className="form-control" placeholder="Enter your full name" />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-control" placeholder="Enter your password" />
          </div>
          <button type="submit" className="login-btn">Login</button>
        </form>
        <div className="login-footer">
          <p>Forgot your password? <a href="#">Click here</a></p>
        </div>
      </div>
    </div>
  );
}

// Dashboard Component Example
function Dashboard() {
  return (
    <div className="erp-container">
      <aside className="sidebar">
        <div className="logo">
          <h1>
            Eduspan<span>Manage</span>
          </h1>
        </div>
        {/* Add more menu and profile sections here */}
      </aside>
      <main className="main-content">
        <header className="header">
          <div className="search-bar">
            <i className="fas fa-search"></i>
            <input type="text" placeholder="Search..." />
          </div>
          {/* Add more header actions here */}
        </header>
        <section className="dashboard-title">Dashboard</section>
        <div className="widgets">
          {/* Add widgets dynamically as needed */}
        </div>
        {/* Render other dashboard sections here */}
      </main>
    </div>
  );
}

export default App;
