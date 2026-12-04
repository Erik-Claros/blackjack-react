import { Card, CardRank, CardSuit, GameResult } from "./types";

// Hand value lookup table
const cardValueLookupTable = {
  "2": 2,
  "3": 3,
  "4": 4,
  "5": 5,
  "6": 6,
  "7": 7,
  "8": 8,
  "9": 9,
  "10": 10,
  J: 10,
  Q: 10,
  K: 10,
  A: 11,
};

const cardRanks: CardRank[] = [
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10",
  "J",
  "Q",
  "K",
  "A",
];
const cardSuits: CardSuit[] = ["heart", "diamond", "club", "spade"];

export const createDeck = (): Card[] => {
  const freshDeck: Card[] = [];

  for (let i = 0; i < cardRanks.length; i++) {
    for (let j = 0; j < cardSuits.length; j++) {
      const card: Card = {
        rank: cardRanks[i],
        suit: cardSuits[j],
      };

      freshDeck.push(card);
    }
  }

  return freshDeck;
};

export const shuffleCards = (deck: Card[]): Card[] => {
  const shuffledDeck = [...deck];

  for (let i = shuffledDeck.length - 1; i > 0; i--) {
    //Fisher-Yates shuffle algorithm
    const randomIndex = Math.floor(Math.random() * (i + 1)); //Selects random number

    //Swap places from the curr & randomly selected index
    const temp = shuffledDeck[i];
    shuffledDeck[i] = shuffledDeck[randomIndex];
    shuffledDeck[randomIndex] = temp;
  }

  return shuffledDeck;
};

export const draw = (deck: Card[]): [Card, Card[]] => {
  if (deck.length === 0) {
    throw new Error("Deck is empty. Cannot draw from an empty deck");
  }

  const newDeck: Card[] = [...deck];
  const selectedCard: Card = newDeck[0];

  newDeck.shift();

  return [selectedCard, newDeck];
};

export const calculateHand = (hand: Card[]): number => {
  let handTotalValue: number = 0;
  let aceCount: number = 0;
  const aceValueDifference: number = 10;

  for (let i = 0; i < hand.length; i++) {
    const currCard = hand[i];
    const currValue = cardValueLookupTable[currCard.rank];

    if (currCard.rank === "A") {
      aceCount++;
    }

    handTotalValue = handTotalValue + currValue; //add iterative values to total hand value
  }

  while (handTotalValue > 21 && aceCount > 0) {
    //gets best possible value if handTotalValue exceeds 21 and there exists aces
    handTotalValue = handTotalValue - aceValueDifference;
    aceCount = aceCount - 1;
  }

  return handTotalValue;
};

export const determineWinner = (
  playerHandValue: number,
  dealerHandValue: number,
): GameResult => {
  if (playerHandValue > 21) {
    return "dealer-win";
  }

  if (dealerHandValue > 21) {
    return "player-win";
  }

  if (dealerHandValue === 21) {
    return "dealer-blackjack";
  }

  if (playerHandValue > dealerHandValue) {
    return "player-win";
  }

  if (playerHandValue < dealerHandValue) {
    return "dealer-win";
  }

  return "push";
};

export const payOut = (
  endGameResult: GameResult,
  betPlaced: number,
): number => {
  switch (endGameResult) {
    case "player-blackjack":
      return betPlaced * 1.5;
    case "dealer-blackjack":
      return -betPlaced;
    case "player-win":
      return betPlaced;
    case "dealer-win":
      return -betPlaced;
    case "push":
      return 0;
    default:
      throw new Error(`Unknown game result: ${endGameResult}`);
  }
};
