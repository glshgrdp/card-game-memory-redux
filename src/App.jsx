import Board from "./components/Board";
import Score from "./components/Score";
import RestartButton from "./components/RestartButton";

export default function App() {
  return (
    <div className="app">
      <div className="topbar">
        <Score />
        <RestartButton />
      </div>
      <Board />
    </div>
  );
}