import React, { useEffect, useState } from "react";
import "./ScoreBoard.css";

function ScoreBoard({ score, history = [] }) {  // 👈 default empty array
  const [bestTime, setBestTime] = useState(null);

  useEffect(() => {
    if (!history || history.length === 0) {  // 👈 safe check
      setBestTime(null);
      return;
    }
    const times = history.map(user => user.time || Infinity); // fallback
    const minTime = Math.min(...times);
    setBestTime(minTime === Infinity ? null : minTime);
  }, [history]);

  const formatTime = (sec) => {
    if (sec === null) return "--:--";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
  };

  return (
    <div className="scoreboard">
      <div className="score-item">
        <h3>Score</h3>
        <p>{score}</p>
      </div>
      <div className="score-item">
        <h3>Best Time</h3>
        <p>{formatTime(bestTime)}</p>
      </div>
    </div>
  );
}

export default ScoreBoard;
