// import React, { useState, useEffect } from "react";
// import Card from "./Card";
// import ScoreBoard from "./ScoreBoard";
// import Timer from "./Timer";
// import Confetti from "react-confetti";
// import { saveData, getData } from "../utils/storage";
// import "./GameBoard.css";

// const CARD_VALUES = ["A","B","C","D","E","F","G","H"];

// function shuffle(array) {
//   return array.sort(() => Math.random() - 0.5);
// }

// function GameBoard() {
//   const [cards, setCards] = useState([]);
//   const [flipped, setFlipped] = useState([]);
//   const [matched, setMatched] = useState([]);
//   const [score, setScore] = useState(0);
//   const [isActive, setIsActive] = useState(false);
//   const [seconds, setSeconds] = useState(0);
//   const [gameFinished, setGameFinished] = useState(false);

//   const [userName, setUserName] = useState("");
//   const [playerName, setPlayerName] = useState("");
//   const [history, setHistory] = useState(getData("userHistory") || []);

//   // Flip & match logic
//   useEffect(() => {
//     if (flipped.length === 2) {
//       const [first, second] = flipped;
//       if (cards[first].value === cards[second].value) {
//         setMatched([...matched, first, second]);
//         setScore(prev => prev + 10);
//         setFlipped([]);
//       } else {
//         setTimeout(() => setFlipped([]), 800);
//       }
//     }
//   }, [flipped]);

//   // Game complete logic
//   useEffect(() => {
//     if (matched.length === cards.length && cards.length > 0 && playerName) {
//       setIsActive(false);

//       // Save user to history
//       const userRecord = {
//         name: playerName,
//         score,
//         time: seconds,
//         date: new Date().toLocaleString(),
//       };
//       setHistory(prev => {
//         const updated = [userRecord, ...prev];
//         saveData("userHistory", updated);
//         return updated;
//       });

//       setGameFinished(true);
//       setPlayerName("");
//       setUserName("");
//     }
//   }, [matched, cards]);

//   const handleClick = (index) => {
//     if (!flipped.includes(index) && !matched.includes(index) && isActive) {
//       setFlipped([...flipped, index]);
//     }
//   };

//   const startGame = () => {
//     if (!userName.trim()) return alert("Enter your name!");
//     setPlayerName(userName.trim());
//     setIsActive(true);
//     startNewGame();
//     setGameFinished(false);
//   };

//   const startNewGame = () => {
//     const shuffled = shuffle([...CARD_VALUES, ...CARD_VALUES]).map((value, index) => ({
//       id: index,
//       value,
//     }));
//     setCards(shuffled);
//     setFlipped([]);
//     setMatched([]);
//     setScore(0);
//     setSeconds(0);
//   };

//   return (
//     <div className="game-container">
//       {/* Sidebar */}
//       <div className="sidebar">
//         <h2>Memory Game</h2>

//         {!playerName && (
//           <div className="input-section">
//             <input 
//               type="text" 
//               placeholder="Enter your name" 
//               value={userName} 
//               onChange={e => setUserName(e.target.value)}
//             />
//             <button onClick={startGame}>Start</button>
//           </div>
//         )}

//         {playerName && (
//           <>
//             <p><strong>Player:</strong> {playerName}</p>
//             <Timer isActive={isActive} seconds={seconds} setSeconds={setSeconds} />
//           </>
//         )}

//         <h3>History</h3>
//         <div className="history">
//           {history.length === 0 ? <p>No games yet</p> : history.map((u, i) => (
//             <div key={i} className="history-item">
//               <p><strong>{u.name}</strong></p>
//               <p>Score: {u.score}</p>
//               <p>Time: {u.time}s</p>
//               <p>{u.date}</p>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Main Game Area */}
//       <div className="main-game">
//         <ScoreBoard score={score} history={history} />
//         <div className="game-board">
//           {cards.map((card, index) => (
//             <Card 
//               key={card.id}
//               value={card.value}
//               flipped={flipped.includes(index) || matched.includes(index)}
//               onClick={() => handleClick(index)}
//             />
//           ))}
//         </div>
//         {gameFinished && <Confetti />}
//       </div>
//     </div>
//   );
// }

// export default GameBoard;



















import React, { useState, useEffect } from "react";
import Card from "./Card";
import ScoreBoard from "./ScoreBoard";
import Timer from "./Timer";
import Confetti from "react-confetti";
import { saveData, getData } from "../utils/storage";
import HistoryModal from "./HistoryModal";
import "./GameBoard.css";

const CARD_VALUES = ["A","B","C","D","E","F","G","H"];

function shuffle(array) {
  return array.sort(() => Math.random() - 0.5);
}

function GameBoard() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [score, setScore] = useState(0);
  const [bestTime, setBestTime] = useState(getData("memoryBestTime") || null);
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const [userName, setUserName] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [history, setHistory] = useState(() => {
  const stored = getData("userHistory") || [];
    return stored.map(h => ({ ...h, cards: h.cards || [] }));
  });

  const [selectedHistory, setSelectedHistory] = useState(null); // modal state

    useEffect(() => {
    if (flipped.length === 2) {
        const [first, second] = flipped;
        if (cards[first]?.value === cards[second]?.value) {
        setMatched(m => [...m, first, second]); // functional update
        setScore(prev => prev + 10);
        setFlipped([]);
        } else {
        setTimeout(() => setFlipped([]), 800);
        }
    }
    }, [flipped, cards]);


  useEffect(() => {
   if (
    Array.isArray(cards) &&               // ensure cards is array
    cards.length > 0 &&                   // then check length
    matched.length === cards.length &&    // safe compare
    playerName
  ) {
      setIsActive(false);

      // update best time
      if (!bestTime || seconds < bestTime) {
        setBestTime(seconds);
        saveData("memoryBestTime", seconds);
      }

      const userRecord = {
        name: playerName,
        score,
        time: seconds,
        date: new Date().toLocaleString(),
        cards: Array.isArray(cards) ? cards.map(c => ({ ...c })) : [], // save full board snapshot
      };

      setHistory(prev => {
        const updated = [userRecord, ...prev];
        saveData("userHistory", updated);
        return updated;
      });

      setGameFinished(true);
      setPlayerName("");
      setUserName("");
    }
  },  [matched, cards, bestTime, playerName, score, seconds]);

  const handleClick = (index) => {
    if (!flipped.includes(index) && !matched.includes(index) && isActive) {
      setFlipped([...flipped, index]);
    }
  };

  const startGame = () => {
    if (!userName.trim()) return alert("Please enter your name!");
    setPlayerName(userName.trim());
    setIsActive(true);
    startNewGame();
    setGameFinished(false);
  };

  const startNewGame = () => {
    const shuffled = shuffle([...CARD_VALUES, ...CARD_VALUES]).map((value, index) => ({
      id: index,
      value,
    }));
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setScore(0);
    setSeconds(0);
  };

  return (
    <div className="game-container">
      {/* Side Drawer */}
      <div className="drawer">
        <h2>User Info</h2>

        {!playerName && (
          <>
            <label>Enter Name:</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your name"
            />
            <button className="start-btn" onClick={startGame}>Start Game</button>
          </>
        )}

        {playerName && <p><strong>Current Player:</strong> {playerName}</p>}
        {playerName && <Timer isActive={isActive} seconds={seconds} setSeconds={setSeconds} />}

        <h3>History</h3>
        <div className="history">
          {history.length === 0 && <p>No games played yet.</p>}
          {history.map((user, index) => (
            <div 
              key={index} 
              className="history-item"
              onClick={() => setSelectedHistory(user)} // 👈 open modal
              style={{ cursor: "pointer" }}
            >
              <p><strong>{user.name}</strong></p>
              <p>Score: {user.score}</p>
              <p>Time: {user.time}s</p>
              <p>{user.date}</p>
              <hr/>
            </div>
          ))}
        </div>
      </div>

      {/* Main Game Area */}
      {/* Main Game Area */}
        <div className="main-game">
        <ScoreBoard score={score} history={history} /> {/* history bhi pass karo */}
        <div className="game-board">
            {cards.map((card, index) => (
            <Card
                key={card.id}
                value={card.value}
                flipped={flipped.includes(index) || matched.includes(index)}
                onClick={() => handleClick(index)}
            />
            ))}
        </div>
        {gameFinished && <Confetti />}
        </div>


      {/* Modal for history preview */}
      {selectedHistory && (
        <HistoryModal 
          user={selectedHistory} 
          onClose={() => setSelectedHistory(null)} 
        />
      )}
    </div>
  );
}

export default GameBoard;
