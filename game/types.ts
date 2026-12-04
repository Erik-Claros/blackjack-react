export type GamePhase =
  "idle" | "bet" | "player-turn" | "dealer-turn" | "game-over";

export type GameResult =
  "player-win" | "dealer-win" | "push" | "undecided" | "player-blackjack" | "dealer-blackjack";

export type GameAction = "hit" | "stand" | "deal";

export type CardRank =
  "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10" | "J" | "Q" | "K" | "A"; // All possible ranks

export type CardSuit = "heart" | "diamond" | "club" | "spade"; // All possible suits

export interface ChipSet {
  value: number;
  color: string;
}

export interface Card {
  rank: CardRank;
  suit: CardSuit;
}

export interface GameState {
  gamePhase: GamePhase;
  gameResults: GameResult[];
  deck: Card[];
  playerBalance: number;
  playerBets: number[];
  playerHands: Card[][];
  activeHandIndex: number;
  dealerHand: Card[];
}
