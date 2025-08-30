export default function Dashboard({ user, setUser }) {
  const approve = () => {
    setUser({
      ...user,
      currentOperator: user.requestedOperator,
      mnpStatus: "Completed",
    });
  };

  return (
    <div>
      <h2>Dashboard</h2>
      <p><strong>Mobile:</strong> {user.mobile}</p>
      <p><strong>Current Operator:</strong> {user.currentOperator}</p>
      <p><strong>MNP Status:</strong> {user.mnpStatus}</p>
      {user.mnpStatus === "Pending" && (
        <button onClick={approve}>Approve Request</button>
      )}
    </div>
  );
}
