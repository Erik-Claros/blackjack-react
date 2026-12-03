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
import { DealerHand } from "./DealerHand";
import { StartGame } from "./StartGame";
import { PlaceBet } from "./PlaceBet";
import { GameOver } from "./GameOver";
import { Button } from "./ui/button";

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
  const [currentBet, setCurrentBet] = useState(0); //track bets being placed

  return (
    <div className=" bg-green-900 w-full min-h-screen">
      <DealerHand dealerHand={gameState.dealerHand} />
      <PlayerHand playerHands={gameState.playerHands} />

      {gameState.gamePhase === "idle" && (
        <div className="flex flex-col justify-center items-center min-w-screen min-h-screen gap-40">
          <StartGame />
          <div className="flex">
            <Button
              className="font-[Playwrite_AU_SA] text-yellow-500 rounded-m w-full py-6 px-8 bg-stone-900 rounded-xs"
              onClick={() => handleStartGame()}
            >
              {" "}
              Start Game{" "}
            </Button>
          </div>
        </div>
      )}

      {gameState.gamePhase === "bet" && (
        <div className="flex flex-col justify-center items-center min-w-screen min-h-screen gap-40">
          <PlaceBet
            currentBet={currentBet}
            playerBalance={gameState.playerBalance}
            onBetChange={setCurrentBet}
          />
          {/*<Button onClick={() => handleBet(5)}> Bet something </Button>*/}
          <div className="flex flex-row gap-20 font-[Playwrite_AU_SA] text-yellow-500 rounded-m justify-center items-center">
            <div>
              <Button
                className=" bg-stone-900 py-6 px-8"
                onClick={() => setCurrentBet(0)}
              >
                <b>Clear</b>
              </Button>
            </div>
            {(currentBet > 0 && currentBet <= gameState.playerBalance) && (
              <div>
                <Button
                  className=" bg-stone-900 py-6 px-8"
                  onClick={() => handleBet(currentBet)}
                >
                  <b>Deal</b>
                </Button>
              </div>
            )}
          </div>
        </div>
      )}

      {gameState.gamePhase === "player-turn" && (
        <>
          <Button onClick={() => handlePlayerHit()}> Hit</Button>
          <Button onClick={() => handlePlayerSplit()}> Split </Button>
          <Button onClick={() => handlePlayerHold()}>Hold</Button>
        </>
      )}

      {gameState.gamePhase === "dealer-turn" && <div>Dealer is playing...</div>}

      {gameState.gamePhase === "game-over" && (
        <>
          <GameOver />
          <Button onClick={() => handleStartGame()}> Continue </Button>
          <Button onClick={() => handleHardGameReset()}> New Game? </Button>
        </>
      )}
    </div>
  );
};
