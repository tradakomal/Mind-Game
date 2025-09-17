import React from "react";
import { motion } from "framer-motion";
import "./Card.css"; // style file

function Card({ value, flipped, onClick }) {
  const displayValue = value ?? ""; // agar undefined/null hai to empty string

  return (
    <motion.div 
      className={`card ${flipped ? "flipped" : ""}`} 
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      layout
    >
      <div className="card-inner">
        <div className="card-front">?</div>
        <div className="card-back">{displayValue}</div>
      </div>
    </motion.div>
  );
}

export default Card;
