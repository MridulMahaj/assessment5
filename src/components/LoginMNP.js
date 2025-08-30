import { useNavigate } from "react-router-dom";
import { mockUser } from "../mockUsers";

export default function LoginMNP({ setUser }) {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (mobile.trim()) {
      setUser({ ...mockUser, mobile });
      navigate("/dashboard");
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Enter mobile number" value={mobile} onChange={(e) => setMobile(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
