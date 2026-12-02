import { GameState } from "./types";
import { createDeck } from "./gameUtil";

export const initialGameState: GameState = {
  gamePhase: "idle",
  gameResult: null,
  deck: createDeck(),
  playerHand: [],
  dealerHand: [],
};
