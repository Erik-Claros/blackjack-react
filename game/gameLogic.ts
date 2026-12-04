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
  const playerBets: number[] = [];

  playerBets.push(placedBet);

  return {
    ...gameState,
    playerBets: playerBets,
  };
};

export const dealInitalCards = (gameState: GameState): GameState => {
  let deck = [...gameState.deck];
  let card: Card;

  const playerHand: Card[] = [];
  const dealerHand: Card[] = [];
  const gameResults: GameResult[] = ["undecided"];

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
    //player gets blackjack
    const blackJackResult: GameResult = "player-blackjack";
    const playerBet: number[] = gameState.playerBets;
    const winnings: number = payOut(blackJackResult, playerBet[0]);
    const updateBalance: number = gameState.playerBalance + winnings;
    gameResults[0] = blackJackResult;

    return {
      ...gameState,
      gamePhase: "game-over",
      gameResults: gameResults,
      deck,
      playerBalance: updateBalance,
      playerHands: [playerHand],
      dealerHand,
    };
  }

  return {
    ...gameState,
    gamePhase: "player-turn",
    gameResults: gameResults,
    deck,
    playerHands: [playerHand],
    activeHandIndex: 0,
    dealerHand,
  };
};

export const playerHit = (gameState: GameState): GameState => {
  let deck: Card[] = [...gameState.deck];
  let card: Card;
  let activeHandIndex = gameState.activeHandIndex;
  const playerHands: Card[][] = [...gameState.playerHands];
  const playerHand: Card[] = playerHands[activeHandIndex];
  const gameResults: GameResult[] = [...gameState.gameResults];

  [card, deck] = draw(deck);
  playerHand.push(card);
  const handValue: number = calculateHand(playerHand);

  if (handValue < 21) {
    //stay at current hand until bust, hit 21, or hold
    return {
      ...gameState,
      deck,
      playerHands,
      gameResults,
    };
  }

  if (handValue >= 21) {
    if (handValue === 21) {
      // hand has hit 21 or bust
      gameResults[activeHandIndex] = "player-win";
    } else {
      // hand busts
      gameResults[activeHandIndex] = "dealer-win";
    }

    if (activeHandIndex < playerHands.length - 1) {
      activeHandIndex = activeHandIndex + 1;
      return {
        ...gameState,
        gamePhase: "player-turn",
        gameResults: gameResults,
        deck,
        playerHands,
        activeHandIndex: activeHandIndex,
      };
    } else {
      return {
        ...gameState,
        gamePhase: "dealer-turn",
        gameResults: gameResults,
        deck,
        playerHands,
        activeHandIndex: activeHandIndex,
      };
    }
  }

  return {
    ...gameState,
    gamePhase: "dealer-turn",
    deck,
    playerHands,
  };
};

export const hold = (gameState: GameState): GameState => {
  const numberOfHands: number = [...gameState.playerHands].length;
  const finalHandIndex: number = numberOfHands - 1;
  const activeHandIndex: number = gameState.activeHandIndex;

  if (activeHandIndex === finalHandIndex) {
    return {
      ...gameState,
      gamePhase: "dealer-turn",
      activeHandIndex: activeHandIndex,
    };
  }

  return {
    ...gameState,
    gamePhase: "player-turn",
    activeHandIndex: activeHandIndex + 1,
  };
};

export const split = (gameState: GameState): GameState => {
  let deck: Card[] = [...gameState.deck];
  const activeHandIndex = gameState.activeHandIndex;
  const placedBet: number = gameState.playerBets[activeHandIndex];
  const currentHand: Card[] = [...gameState.playerHands[activeHandIndex]];
  const gameResults: GameResult[] = [...gameState.gameResults];

  const listOfBets: number[] = [placedBet, placedBet];
  const splitHands: Card[][] = [[currentHand[0]], [currentHand[1]]];
  const splitGameResults: GameResult[] = [gameResults[0], gameResults[0]];

  let card: Card;
  console.log(gameState);
  [card, deck] = draw(deck);
  splitHands[0].push(card);

  const splitHand1: number = calculateHand(splitHands[0]);

  if (splitHand1 === 21) {
    // if you pull a 21 after
    splitGameResults[0] = "player-win";

    return {
      ...gameState,
      gamePhase: "player-turn",
      gameResults: splitGameResults,
      deck,
      playerBets: listOfBets,
      playerHands: splitHands,
      activeHandIndex: 1,
    };
  }

  return {
    ...gameState,
    gamePhase: "player-turn",
    gameResults: splitGameResults,
    deck,
    playerBets: listOfBets,
    playerHands: splitHands,
    activeHandIndex: 0,
  };
};

export const dealerTurn = (gameState: GameState): GameState => {
  let card: Card;
  let deck: Card[] = [...gameState.deck];
  let totalWinnings: number = 0;
  const playerHands: Card[][] = [...gameState.playerHands];
  const dealerHand: Card[] = [...gameState.dealerHand];
  const gameResults: GameResult[] = [];

  let dealerHandValue = calculateHand(dealerHand);

  while (dealerHandValue < 17) {
    //draw until dealer hits either 17 or a value over 17.
    [card, deck] = draw(deck);
    dealerHand.push(card);
    dealerHandValue = calculateHand(dealerHand);
  }

  for (let i = 0; i < playerHands.length; i++) {
    // dynamically sum player bets and get corresponding hand results
    const playerHand: Card[] = playerHands[i];
    const playerHandValue: number = calculateHand(playerHand);
    const playerBet: number = gameState.playerBets[i];
    const gameResult: GameResult = determineWinner(
      playerHandValue,
      dealerHandValue,
    );
    gameResults[i] = gameResult;

    totalWinnings = totalWinnings + payOut(gameResult, playerBet);
  }

  const updatedPlayerBalance: number = gameState.playerBalance + totalWinnings; //calculate the total winnings based on different split outcomes

  return {
    ...gameState,
    gamePhase: "game-over",
    gameResults: gameResults,
    deck,
    playerBalance: updatedPlayerBalance,
    dealerHand,
  };
};

export const hardResetGame = (): GameState => {
  return initialGameState;
};
