import { useDispatch, useSelector } from "react-redux";
import { flipCard, resolveMismatch } from "../features/game/gameSlice";
import Card from "./Card";
import { useEffect } from "react";

export default function Board() {
  const dispatch = useDispatch();
  const deck = useSelector((s) => s.game.deck);
  const openedIds = useSelector((s) => s.game.openedIds);
  const lock = useSelector((s) => s.game.lock);

  useEffect(() => {
    if (lock && openedIds.length === 2) {
      const t = setTimeout(() => {
        dispatch(resolveMismatch());
      }, 800);

      return () => clearTimeout(t);
    }
  }, [lock, openedIds, dispatch]);

  return (
    <div className="board">
      {deck.map((c) => (
        <Card
          key={c.id}
          flipped={c.isFlipped}
          matched={c.isMatched}
          onClick={() => dispatch(flipCard(c.id))}
        >
          {c.symbol}
        </Card>
      ))}
    </div>
  );
}