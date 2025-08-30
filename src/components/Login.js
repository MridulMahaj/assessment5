import { useNavigate } from "react-router-dom";
import React, { useState } from "react";


export default function Login({ setMobile }) {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (input.trim()) {
      setMobile(input);
      navigate("/dashboard");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Enter mobile number" value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
