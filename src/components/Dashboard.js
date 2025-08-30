export default function Dashboard({ mobile, activeTone }) {
  return (
    <div>
      <h2>Dashboard</h2>
      <p><strong>Mobile:</strong> {mobile}</p>
      {activeTone ? (
        <p><strong>Active Tone:</strong> {activeTone.icon} {activeTone.name}</p>
      ) : (
        <p>No tone subscribed yet.</p>
      )}
    </div>
  );
}
