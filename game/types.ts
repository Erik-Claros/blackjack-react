export type GamePhase = "idle" | "player-turn" | "dealer-turn" | "game-over";

export type GameResult = "player-win" | "dealer-win" | "push" | null;

export type GameAction = "hit" | "stand" | "deal";

export type CardRank =
  "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A"; // All possible ranks

export type CardSuit = "hearts" | "diamonds" | "clubs" | "spades"; // All possible suits

export interface Card {
  rank: CardRank;
  suit: CardSuit;
}

export interface GameState {
  gamePhase: GamePhase;
  gameResult?: GameResult;
  deck: Card[];
  playerHand: Card[];
  dealerHand: Card[];
}
