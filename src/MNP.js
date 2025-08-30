import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";

// Mock operator data
const operators = ["Jio", "Airtel", "VI", "BSNL"];
const mockUsers = {
  "9876543210": "Airtel",
  "9123456789": "Jio",
  "9988776655": "VI",
};

function Navbar({ mobile, logout }) {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/">Login</Link> |{" "}
      <Link to="/request">Request MNP</Link> |{" "}
      <Link to="/dashboard">Dashboard</Link> |{" "}
      {mobile && <button onClick={logout}>Logout</button>}
    </nav>
  );
}

function Login({ setUser }) {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (mockUsers[input]) {
      setUser({
        mobile: input,
        currentOperator: mockUsers[input],
        requestedOperator: "",
        mnpStatus: "No Request",
      });
      navigate("/dashboard");
    } else {
      alert("Mobile number not found in mock data.");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input
        placeholder="Enter mobile number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

function RequestMNP({ user, setUser }) {
  const [selected, setSelected] = useState("");

  const handleSubmit = () => {
    if (selected && selected !== user.currentOperator) {
      setUser({
        ...user,
        requestedOperator: selected,
        mnpStatus: "Pending",
      });
    } else {
      alert("Please select a different operator.");
    }
  };

  return (
    <div>
      <h2>Request MNP</h2>
      <p>Current Operator: {user.currentOperator}</p>
      <select value={selected} onChange={(e) => setSelected(e.target.value)}>
        <option value="">Select new operator</option>
        {operators.map((op) => (
          <option key={op} value={op}>{op}</option>
        ))}
      </select>
      <br />
      <button onClick={handleSubmit}>Submit Request</button>
      {user.mnpStatus === "Pending" && (
        <p style={{ color: "orange" }}>Request submitted. Status: Pending</p>
      )}
    </div>
  );
}

function Dashboard({ user, setUser }) {
  const approveRequest = () => {
    if (user.mnpStatus === "Pending") {
      setUser({
        ...user,
        currentOperator: user.requestedOperator,
        mnpStatus: "Completed",
      });
    }
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p><strong>Mobile:</strong> {user.mobile}</p>
      <p><strong>Current Operator:</strong> {user.currentOperator}</p>
      <p><strong>MNP Status:</strong> {user.mnpStatus}</p>
      {user.mnpStatus === "Pending" && (
        <>
          <p><strong>Requested Operator:</strong> {user.requestedOperator}</p>
          <button onClick={approveRequest}>Approve Request</button>
        </>
      )}
    </div>
  );
}

export default function MNP() {
  const [user, setUser] = useState(null);

  const logout = () => setUser(null);

  return (
    <Router>
      <Navbar mobile={user?.mobile} logout={logout} />
      <Routes>
        <Route path="/" element={<Login setUser={setUser} />} />
        <Route
          path="/request"
          element={
            user ? <RequestMNP user={user} setUser={setUser} /> : <p>Please login first.</p>
          }
        />
        <Route
          path="/dashboard"
          element={
            user ? <Dashboard user={user} setUser={setUser} /> : <p>Please login first.</p>
          }
        />
      </Routes>
    </Router>
  );
}
