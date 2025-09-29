import Board from "./Board";
import { useState } from "react";
export default function Game() {
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const currentSquares = history[currentMove];
  const [boardNumber, setBoardNumber] = useState(9);

  function handleReset() {
    setCurrentMove(0);
    setHistory([Array(9).fill(null)]);
    setBoardNumber(9);
  }

  function handlePlay(nextSquares: string[]) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }
  function handleNumber() {
    let count = boardNumber;
    setBoardNumber(--count);
  }
  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Go to move #" + move;
    } else {
      description = "Go to game start";
    }

    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });
  return (
    <div className="game">
      <div className="game-board">
        <Board
          boardNumber={boardNumber}
          squares={currentSquares}
          xIsNext={xIsNext}
          onPlay={handlePlay}
          onReset={handleReset}
          onNumber={handleNumber}
        />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}
