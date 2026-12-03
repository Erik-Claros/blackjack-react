import { useState } from "react";
import { GameState } from "@/game/types";
import { initialGameState } from "@/game/gameStateSetup";
import {
  dealerTurn,
  dealInitalCards,
  hold,
  playerHit,
  placeBet,
  hardResetGame,
} from "@/game/gameLogic";

export const BlackJackTable = () => {
  const handleStartGame = () => {
    const newGameState: GameState = {
      ...gameState,
      gamePhase: "bet",
    }; //force the player to bet before cards are dealt

    console.log("I HIT START");
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);
    setGameState(newGameState);
  };

  const handleBet = (placedBet: number) => {
    const placedBetGameState: GameState = placeBet(gameState, placedBet); // saves bet to object and updates total player balance
    const newGameState: GameState = dealInitalCards(placedBetGameState); //deal inital cards and invoke player state

    console.log("I PLACED BET AND DEALT CARDS");
    console.log("player hand", newGameState.playerBalance);
    console.log("player hand", newGameState.playerBet);
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);
    setGameState(newGameState);
  };

  const handlePlayerHit = () => {
    const newGameState: GameState = playerHit(gameState);
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);

    setGameState(newGameState);
  };

  const handleHold = () => {
    const newGameState = hold(gameState);
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);

    setGameState(newGameState);
  };

  const handleDealerTurn = () => {
    const newGameState: GameState = dealerTurn(gameState);
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);
    setGameState(newGameState);
  };

  const handleHardGameReset = () => {
    const newGameState: GameState = hardResetGame(gameState);
    setGameState(newGameState);
  };

  const [gameState, setGameState] = useState<GameState>(initialGameState);

  switch (gameState.gamePhase) {
    case "idle":
      return (
        <>
          <button className="" onClick={handleStartGame}>
            Start Game
          </button>
        </>
      );
    case "bet":
      return handleBet(5); //!!!! NEED TO UPDATE FOR DYNAMIC
    case "player-turn":
      return (
        <>
          <button className="" onClick={handlePlayerHit}>
            Hit
          </button>
          <button className="" onClick={handleHold}>
            Hold
          </button>
        </>
      );
    case "dealer-turn":
      return handleDealerTurn();
    case "game-over":
      return (
        <>
          <button className="" onClick={handleStartGame}>
            Continue
          </button>
          <button className="" onClick={handleHardGameReset}>
            New Game?
          </button>
        </>
      );
  }
};
