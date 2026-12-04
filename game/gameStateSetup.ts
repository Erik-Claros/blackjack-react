import { GameState, ChipSet } from "./types";
import { createDeck } from "./gameUtil";

export const standardBetChipSet: ChipSet[] = [
  { value: 1, color: "bg-white text-black" },
  { value: 5, color: "bg-red-700" },
  { value: 25, color: "bg-green-600" },
  { value: 100, color: "bg-black text-white" },
  { value: 500, color: "bg-purple-600" },
];

export const initialGameState: GameState = {
  gamePhase: "idle",
  gameResults: ["undecided"],
  deck: createDeck(),
  playerBalance: 500,
  playerBets: [0],
  playerHands: [],
  activeHandIndex: 0,
  dealerHand: [],
};
