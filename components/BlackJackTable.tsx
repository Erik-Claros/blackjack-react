import { useEffect, useState } from "react";
import { Button } from "./ui/button";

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
import { PlayerBankBetBalance } from "./PlayerBankBetBalance";

export const BlackJackTable = () => {
  const handleStartGame = () => {
    const newGameState: GameState = {
      ...gameState,
      gamePhase: "bet",
      playerBets: [0],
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
    console.log({
      activeHandIndex: gameState.activeHandIndex,
      playerHands: gameState.playerHands,
      playerHandsLength: gameState.playerHands.length,
    });
    const newGameState = split(gameState);
    setGameState(newGameState);
  };

  const handleHardGameReset = () => {
    const newGameState: GameState = hardResetGame();
    setGameState(newGameState);
  };

  const [gameState, setGameState] = useState<GameState>(initialGameState);
  const [currentBet, setCurrentBet] = useState(0); //track bets being placed

  const canSplit =
    gameState.playerHands.length === 1 &&
    gameState.playerHands[0].length === 2 &&
    gameState.playerHands[0][0].rank === gameState.playerHands[0][1].rank &&
    gameState.playerBalance >= gameState.playerBets[0] * 2;

  useEffect(() => {
    if (gameState.gamePhase === "dealer-turn") {
      const newGameState: GameState = dealerTurn(gameState);
      setGameState(newGameState);
    }
  }, [gameState.gamePhase]);

  return (
    <div className=" bg-green-900 w-full min-h-screen">
      <PlayerBankBetBalance
        phase={gameState.gamePhase}
        bankTotal={gameState.playerBalance}
        betAmount={gameState.playerBets}
      />

      {gameState.gamePhase === "idle" && (
        <div className="flex flex-col justify-center items-center min-w-screen min-h-screen gap-40">
          <StartGame />
          <div className="flex">
            <Button
              className="font-[Playwrite_AU_SA] text-yellow-500 w-full py-6 px-8 bg-stone-900 rounded-xs"
              onClick={() => handleStartGame()}
            >
              Start Game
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
          <div className="flex flex-row gap-20 font-[Playwrite_AU_SA] justify-center items-center">
            <div>
              <Button
                className=" bg-stone-900 py-6 px-8  text-yellow-500 rounded-xs"
                onClick={() => setCurrentBet(0)}
              >
                <b>Clear</b>
              </Button>
            </div>
            {currentBet > 0 && currentBet <= gameState.playerBalance && (
              <div>
                <Button
                  className=" bg-stone-900 py-6 px-8  text-yellow-500 rounded-xs"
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
          <div className="flex flex-col gap-40 justify-center items-center min-w-screen min-h-screen">
            <DealerHand
              dealerHand={gameState.dealerHand}
              gamePhase={gameState.gamePhase}
            />
            <div className="flex flex-col gap-15">
              <PlayerHand playerHands={gameState.playerHands}  currentIndex={gameState.activeHandIndex} />
              <div className="flex flex-row gap-20 font-[Playwrite_AU_SA] justify-center items-center">
                <Button
                  className=" bg-stone-900 py-6 px-8  text-yellow-500 rounded-xs"
                  onClick={() => handlePlayerHit()}
                >
                  Hit
                </Button>
                {canSplit && (
                  <Button
                    className=" bg-stone-900 py-6 px-8  text-yellow-500 rounded-xs"
                    onClick={() => handlePlayerSplit()}
                  >
                    Split
                  </Button>
                )}
                <Button
                  className=" bg-stone-900 py-6 px-8  text-yellow-500 rounded-xs"
                  onClick={() => handlePlayerHold()}
                >
                  Hold
                </Button>
              </div>
            </div>
          </div>
        </>
      )}

      {gameState.gamePhase === "dealer-turn" && (
        <div className="flex flex-col gap-30 justify-center items-center min-w-screen min-h-screen">
          <h1 className="text-3xl font-[Playwrite_AU_SA] text-white">
            Dealer Turn...
          </h1>
          <DealerHand
            dealerHand={gameState.dealerHand}
            gamePhase={gameState.gamePhase}
          />
          <PlayerHand playerHands={gameState.playerHands} currentIndex={gameState.activeHandIndex} />
        </div>
      )}

      {gameState.gamePhase === "game-over" && (
        <div>
          <div className="flex flex-col gap-80 justify-center items-center min-w-screen min-h-screen">
            <DealerHand
              dealerHand={gameState.dealerHand}
              gamePhase={gameState.gamePhase}
            />
            <PlayerHand playerHands={gameState.playerHands} currentIndex={gameState.activeHandIndex} />
          </div>
          <div className="absolute inset-0 z-50 flex flex-col justify-center items-center gap-20 bg-black/70">
            <GameOver
              playerHand={gameState.playerHands}
              dealerHand={gameState.dealerHand}
              gameResult={gameState.gameResults}
              newPlayerBank={gameState.playerBalance}
              playerBet={gameState.playerBets}
            />
            <div className="flex flex-row gap-20 font-[Playwrite_AU_SA] justify-center items-center">
              {gameState.playerBalance > 0 && (
                <Button
                  className=" bg-stone-900  text-yellow-500 rounded-xs py-6 px-8"
                  onClick={() => handleStartGame()}
                >
                  Continue
                </Button>
              )}
              <Button
                className=" bg-stone-900  text-yellow-500 rounded-xs py-6 px-8"
                onClick={() => handleHardGameReset()}
              >
                Start Over?
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
