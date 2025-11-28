// components/ERPSystem.js
import React from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

function ERPSystem({ currentUser, setCurrentUser }) {
  // Additional state for which section is active, etc.
  return (
    <div className="erp-container">
      <Sidebar currentUser={currentUser} />
      <main className="main-content">
        <Dashboard user={currentUser} />
        {/* Switch other views based on sidebar selection */}
      </main>
      <button onClick={() => setCurrentUser(null)} className="logout-btn">Logout</button>
    </div>
  );
}

export default ERPSystem;
