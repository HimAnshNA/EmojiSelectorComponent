import { useState } from "react";
import "./Emoji.css";

function Emoji() {
  const [emoji, setEmoji] = useState("\u{1F60A}");

  return (
    <div className="container">
      <h1 className="title">Emoji Mood Selector</h1>

      <div className="emoji-box">
        <h1 className="emoji">{emoji}</h1>
      </div>

      <div className="btn-group">
        <button onClick={() => setEmoji("\u{1F60A}")}>Happy</button>
        <button onClick={() => setEmoji("\u{1F622}")}>Sad</button>
        <button onClick={() => setEmoji("\u{1F621}")}>Angry</button>
        <button onClick={() => setEmoji("\u{1F929}")}>Excited</button>
      </div>
    </div>
  );
}

export default Emoji;
