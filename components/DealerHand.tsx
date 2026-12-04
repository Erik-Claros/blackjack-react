import { GamePhase, Card as PlayingCardType } from "@/game/types";
import { PlayingCard } from "./PlayerCard";

interface DealerHandProps {
  dealerHand: PlayingCardType[];
  gamePhase: GamePhase
}

export const DealerHand = ({ dealerHand, gamePhase }: DealerHandProps) => {
  return (
    <div className="flex flex-row justify-center gap-3">
      {dealerHand.map((card: PlayingCardType, cardIndex: number) => (
        <div key={cardIndex} className="flex">
          <PlayingCard key={cardIndex} card={card} faceDown={cardIndex === 1 && gamePhase === "player-turn"} />
        </div>
      ))}
    </div>
  );
};
