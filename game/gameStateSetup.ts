import { GameState } from "./types";
import { createDeck } from "./gameUtil";

export const initialGameState: GameState = {
  gamePhase: "idle",
  gameResult: "undecided",
  deck: createDeck(),
  playerBalance: 5,
  playerBet: 0,
  playerHand: [],
  dealerHand: [],
};
