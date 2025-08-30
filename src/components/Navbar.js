import { Link } from "react-router-dom";

export default function Navbar({ mobile, logout }) {
  return (
    <nav>
      <Link to="/">Login</Link> |
      <Link to="/browse">Browse Tones</Link> |
      <Link to="/dashboard">Dashboard</Link> |
      {mobile && <button onClick={logout}>Logout</button>}
    </nav>
  );
}
