import React, { useEffect } from "react";
import "./Timer.css"; // optional styling file

function Timer({ isActive, seconds, setSeconds }) {
  useEffect(() => {
    let interval = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((sec) => sec + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, setSeconds]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m < 10 ? "0" + m : m}:${s < 10 ? "0" + s : s}`;
  };

  return (
    <div className="timer">
      ⏱ {formatTime(seconds)}
    </div>
  );
}

export default Timer;
