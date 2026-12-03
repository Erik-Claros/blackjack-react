import { GameState } from "./types";
import { createDeck } from "./gameUtil";

export const initialGameState: GameState = {
  gamePhase: "idle",
  gameResults: ["undecided"],
  deck: createDeck(),
  playerBalance: 5,
  playerBets: [0],
  playerHands: [],
  activeHandIndex: 0,
  dealerHand: [],
};
