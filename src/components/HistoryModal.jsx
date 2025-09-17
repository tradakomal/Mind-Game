import React from "react";
import Card from "./Card";
import "./HistoryModal.css";

function HistoryModal({ user, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{user.name} - Completed Game</h2>
        <p>Score: {user.score}</p>
        <p>Time: {user.time}s</p>
        <p>{user.date}</p>
        <div className="game-board">
            {(Array.isArray(user.cards) ? user.cards : []).map((card, index) => (
                <Card
                key={card?.id || index}
                value={card?.value ?? ""}
                flipped={true}
                />
            ))}
        </div>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default HistoryModal;
