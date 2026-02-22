import { useDispatch, useSelector } from "react-redux";
import { restart } from "../features/game/gameSlice";

export default function RestartButton() {
  const dispatch = useDispatch();
  const gameOver = useSelector((s) => s.game.gameOver);

  if (!gameOver) return null;

  return (
    <button className="restart" onClick={() => dispatch(restart())}>
      Yeniden Oyna
    </button>
  );
}