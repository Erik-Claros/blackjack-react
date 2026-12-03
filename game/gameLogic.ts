import { GameState, Card, GameResult } from "./types";
import { initialGameState } from "./gameStateSetup";
import {
  shuffleCards,
  draw,
  calculateHand,
  createDeck,
  determineWinner,
  payOut,
} from "./gameUtil";

export const placeBet = (
  gameState: GameState,
  placedBet: number,
): GameState => {
  let playerTotalBalance: number = gameState.playerBalance;

  if (playerTotalBalance !== 0 && placedBet <= playerTotalBalance) {
    playerTotalBalance = playerTotalBalance - placedBet;
  }

  return {
    ...gameState,
    playerBalance: playerTotalBalance,
    playerBet: placedBet,
  };
};

export const dealInitalCards = (gameState: GameState): GameState => {
  let deck = [...gameState.deck];
  let card: Card;

  const playerHand: Card[] = [];
  const dealerHand: Card[] = [];

  if (deck.length != 52) {
    deck = createDeck();
  }
  deck = shuffleCards(deck);

  [card, deck] = draw(deck);
  playerHand.push(card);
  [card, deck] = draw(deck);
  playerHand.push(card);
  [card, deck] = draw(deck);
  dealerHand.push(card);
  [card, deck] = draw(deck);
  dealerHand.push(card);

  const handValue: number = calculateHand(playerHand);
  if (handValue === 21) {
    const gameResult: GameResult = "player-blackjack";
    const playerBet: number = gameState.playerBet;
    // player gets blackjack
    const winnings: number = payOut(gameResult, playerBet);
    const updateBalance: number = gameState.playerBalance + winnings;

    return {
      ...gameState,
      gamePhase: "game-over",
      gameResult: gameResult,
      deck,
      playerBalance: updateBalance,
      playerHand,
      dealerHand,
    };
  }
  return {
    ...gameState,
    gamePhase: "player-turn",
    gameResult: "undecided",
    deck,
    playerHand,
    dealerHand,
  };
};

export const playerHit = (gameState: GameState): GameState => {
  let deck: Card[] = [...gameState.deck];
  let card: Card;

  const playerHand: Card[] = [...gameState.playerHand];

  [card, deck] = draw(deck);
  playerHand.push(card);

  const handValue: number = calculateHand(playerHand);
  if (handValue > 21) {
    return {
      ...gameState,
      gamePhase: "game-over",
      gameResult: "dealer-win",
      deck,
      playerHand,
    };
  }

  return {
    ...gameState,
    gamePhase: "player-turn",
    deck,
    playerHand,
  };
};

export const hold = (gameState: GameState): GameState => {
  return {
    ...gameState,
    gamePhase: "dealer-turn",
  };
};

export const dealerTurn = (gameState: GameState): GameState => {
  let card: Card;
  let deck: Card[] = [...gameState.deck];

  const dealerHand: Card[] = [...gameState.dealerHand];
  const playerHand: Card[] = [...gameState.playerHand];

  const playerHandValue = calculateHand(playerHand);
  let dealerHandValue = calculateHand(dealerHand);

  const playerBet: number = gameState.playerBet;

  while (dealerHandValue < 17) {
    //draw until dealer hits either 17 or a value over 17.
    [card, deck] = draw(deck);
    dealerHand.push(card);
    dealerHandValue = calculateHand(dealerHand);
  }

  if (dealerHandValue > 21) {
    return {
      ...gameState,
      gamePhase: "game-over",
      gameResult: "player-win",
      deck,
      dealerHand,
    };
  }

  const gameResult: GameResult = determineWinner(
    playerHandValue,
    dealerHandValue,
  );

  // player gets blackjack
  const winnings: number = payOut(gameResult, playerBet);
  const updateBalance: number = gameState.playerBalance + winnings;

  return {
    ...gameState,
    gamePhase: "game-over",
    gameResult: gameResult,
    deck,
    playerBalance: updateBalance,
    dealerHand,
  };
};

export const hardResetGame = (gameState: GameState): GameState => {
  let currGameState: GameState = gameState;
  currGameState = initialGameState; // set to default game state
  return currGameState;
};
