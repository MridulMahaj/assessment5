import { operators } from "../mockUsers";

export default function RequestMNP({ user, setUser }) {
  const handleRequest = (e) => {
    setUser({
      ...user,
      requestedOperator: e.target.value,
      mnpStatus: "Pending",
    });
  };

  return (
    <div>
      <h2>Request MNP</h2>
      <p>Current Operator: {user.currentOperator}</p>
      <select onChange={handleRequest} value={user.requestedOperator}>
        <option value="">Select new operator</option>
        {operators.map((op) => (
          <option key={op} value={op}>{op}</option>
        ))}
      </select>
      {user.mnpStatus === "Pending" && <p>Request submitted. Status: Pending</p>}
    </div>
  );
}
