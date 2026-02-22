import { useSelector } from "react-redux";

export default function Score() {
  const score = useSelector((s) => s.game.score);

  return (
    <div className="score">
      <div className="scoreLabel">Score</div>
      <div className="scoreValue">{score}</div>
    </div>
  );
}