import { GameState, Card } from "./types";
import { shuffleCards, draw, calculateHand, createDeck } from "./gameUtil";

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
    return {
      ...gameState,
      gamePhase: "game-over",
      gameResult: "player-win",
      deck,
      playerHand,
      dealerHand,
    };
  }
  return {
    ...gameState,
    gamePhase: "player-turn",
    deck,
    playerHand,
    dealerHand,
  };
};

export const playerHit = (gameState: GameState): GameState => {
  let deck = [...gameState.deck];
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
