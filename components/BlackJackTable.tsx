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
  split,
} from "@/game/gameLogic";
import { PlayerHand } from "./PlayerHand";

export const BlackJackTable = () => {
  const handleStartGame = () => {
    const newGameState: GameState = {
      ...gameState,
      gamePhase: "bet",
    }; //force the player to bet before cards are dealt

    setGameState(newGameState);
  };

  const handleBet = (placedBet: number) => {
    const placedBetGameState: GameState = placeBet(gameState, placedBet); // saves bet to object and updates total player balance
    const newGameState: GameState = dealInitalCards(placedBetGameState); //deal inital cards and invoke player state
    setGameState(newGameState);
  };

  const handlePlayerHit = () => {
    const newGameState: GameState = playerHit(gameState);
    setGameState(newGameState);
  };

  const handlePlayerHold = () => {
    const newGameState = hold(gameState);
    setGameState(newGameState);
  };

  const handlePlayerSplit = () => {
    const newGameState = split(gameState);
    setGameState(newGameState);
  };

  const handleDealerTurn = () => {
    const newGameState: GameState = dealerTurn(gameState);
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
          <PlayerHand playerHands={gameState.playerHands} />
          <button className="" onClick={handlePlayerHit}>
            Hit
          </button>
          <button className="" onClick={handlePlayerSplit}>
            split
          </button>
          <button className="" onClick={handlePlayerHold}>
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
    default:
      return null;
  }
};
