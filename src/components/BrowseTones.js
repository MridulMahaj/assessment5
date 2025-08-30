import { tones } from "../mockData";

export default function BrowseTones({ activeTone, setActiveTone }) {
  return (
    <div>
      <h2>Browse Tones</h2>
      {tones.map((tone) => (
        <div key={tone.id}>
          <span>{tone.icon} {tone.name} ({tone.category})</span>
          <button onClick={() => setActiveTone(tone)}>
            {activeTone?.id === tone.id ? "Subscribed" : "Subscribe"}
          </button>
        </div>
      ))}
    </div>
  );
}
