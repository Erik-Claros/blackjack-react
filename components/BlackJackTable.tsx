import { useState } from "react";
import { GameState } from "@/game/types";
import { initialGameState } from "@/game/gameStateSetup";
import { dealInitalCards, playerHit } from "@/game/gameLogic";

export const BlackJackTable = () => {
  const startGame = () => {
    const newGameState: GameState = dealInitalCards(gameState); //deal inital cards and invoke player state

    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);
    return setGameState(newGameState);
  };

  const playerTurn = () => {
    const newGameState: GameState = playerHit(gameState);
    console.log("player hand", newGameState.playerHand);
    console.log("dealer hand", newGameState.dealerHand);
    console.log("deck", newGameState.deck);
    console.log("state", newGameState.gamePhase);
    console.log("state", newGameState.gameResult);

    return setGameState(newGameState);
  };

  const [gameState, setGameState] = useState<GameState>(initialGameState);

  switch (gameState.gamePhase) {
    case "idle":
      return (
        <>
          <button className="" onClick={startGame}>
            Start Game
          </button>
        </>
      );
    case "player-turn":
      return (
        <>
          <button className="" onClick={playerTurn}>
            Hit
          </button>
        </>
      );
    case "dealer-turn":
      break;
    case "game-over":
      return (
        <>
          <button className="" onClick={startGame}>
            New Game?
          </button>
        </>
      );
  }
};
