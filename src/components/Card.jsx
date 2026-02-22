export default function Card({ flipped, matched, onClick, children }) {
  const cls = ["card", flipped ? "is-flipped" : "", matched ? "is-matched" : ""]
    .join(" ")
    .trim();

  return (
    <button className={cls} onClick={onClick} aria-label="card">
      <div className="cardInner">
        <div className="cardFront">?</div>
        <div className="cardBack">{children}</div>
      </div>
    </button>
  );
}