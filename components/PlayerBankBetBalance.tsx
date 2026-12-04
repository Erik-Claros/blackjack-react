import { GamePhase } from "@/game/types";

interface PlayerBankBetBalanceProp {
  phase: GamePhase;
  bankTotal: number;
  betAmount: number[];
}

export const PlayerBankBetBalance = ({
  phase,
  bankTotal,
  betAmount,
}: PlayerBankBetBalanceProp) => {
  const totalPlayerBetPlaced = betAmount.reduce((total, bet) => total + bet, 0);

  return (
    phase != "idle" && (
      <div className="flex flex-row justify-between text-2xl font-[Playwrite_AU_SA] text-white p-3">
        <div className="flex">
          <span>Player Bank Balance: {bankTotal}</span>
        </div>
        <div className="flex">
          <span>Player Current Bet: {totalPlayerBetPlaced}</span>
        </div>
      </div>
    )
  );
};
