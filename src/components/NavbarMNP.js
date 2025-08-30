import { Link } from "react-router-dom";

export default function Navbar({ user, logout }) {
  return (
    <nav>
      <Link to="/">Login</Link> |
      <Link to="/request">Request MNP</Link> |
      <Link to="/dashboard">Dashboard</Link> |
      {user && <button onClick={logout}>Logout</button>}
    </nav>
  );
}
