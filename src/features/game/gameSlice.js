import { createSlice, nanoid } from "@reduxjs/toolkit";
import { SYMBOLS } from "../../data/symbols";

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildDeck() {
  const picked = SYMBOLS.slice(0, 12);
  const pairs = picked.flatMap((s) => [s, s]);
  const joker = "⭐";
  const raw = shuffle([...pairs, joker]);

  return raw.map((symbol) => ({
    id: nanoid(),
    symbol,
    isFlipped: false,
    isMatched: false,
  }));
}

const initialState = {
  deck: buildDeck(),
  score: 0,
  openedIds: [],
  lock: false,
  gameOver: false,
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    restart(state) {
      state.deck = buildDeck();
      state.score = 0;
      state.openedIds = [];
      state.lock = false;
      state.gameOver = false;
    },
    flipCard(state, action) {
      const id = action.payload;
      if (state.lock || state.gameOver) return;

      const card = state.deck.find((c) => c.id === id);
      if (!card || card.isMatched || card.isFlipped) return;

      card.isFlipped = true;
      state.openedIds.push(id);

      if (state.openedIds.length === 2) {
        const [id1, id2] = state.openedIds;
        const c1 = state.deck.find((c) => c.id === id1);
        const c2 = state.deck.find((c) => c.id === id2);

        if (c1.symbol === c2.symbol) {
          c1.isMatched = true;
          c2.isMatched = true;
          state.score += 50;
          state.openedIds = [];
        } else {
          state.score -= 10;
          state.lock = true;
        }
      }
    },
    resolveMismatch(state) {
      const [id1, id2] = state.openedIds;
      const c1 = state.deck.find((c) => c.id === id1);
      const c2 = state.deck.find((c) => c.id === id2);

      if (c1) c1.isFlipped = false;
      if (c2) c2.isFlipped = false;

      state.openedIds = [];
      state.lock = false;
    },
  },
});

export const { restart, flipCard, resolveMismatch } = gameSlice.actions;
export default gameSlice.reducer;