import { Button } from "./ui/button";
import { standardBetChipSet } from "@/game/gameStateSetup";
import { useEffect, useState } from "react";

interface PlacedBetProp {
  currentBet: number;
  playerBalance: number;
  onBetChange: (amount: number) => void;
}

export const PlaceBet = ({
  currentBet,
  playerBalance,
  onBetChange,
}: PlacedBetProp) => {
  const [betError, setBetError] = useState(false);

  const addTotalBetAmount = (bet: number) => {
    const newBet = currentBet + bet;
    console.log(newBet)
    if (newBet <= playerBalance) {
      onBetChange(newBet);
    } else {
      console.log("here")
      setBetError(true);
      console.log(betError);
      return;
    }
    console.log("here2")

    setBetError(false);
  };

  useEffect(() => {
    onBetChange(0);
  }, [onBetChange]);

  return (
    <div className="flex flex-col gap-20">
      <div className="flex flex-col justify-center items-center gap-4">
        {currentBet === 0 && (
          <div>
            <h1 className="font-[Playwrite_AU_SA] text-red-300">
              Please place a bet.
            </h1>
          </div>
        )}
        {betError && (
          <div>
            <h1 className="font-[Playwrite_AU_SA] text-red-300">
              You cannot choose a bet higher than your balance.
            </h1>
          </div>
        )}
        <Button className="rounded-full p-0 h-25 w-25  border-black border-4">
          <b>Total: {currentBet}</b>
        </Button>
      </div>
      <div className="flex flex-row gap-4">
        {standardBetChipSet.map((chip) => (
          <Button
            className={`rounded-full p-0 h-25 w-25  border-yellow-500 border-4 border-dashed  ${chip.color}`}
            key={chip.value}
            onClick={() => addTotalBetAmount(chip.value)}
          >
            <b>${chip.value}</b>
          </Button>
        ))}
      </div>
    </div>
  );
};
