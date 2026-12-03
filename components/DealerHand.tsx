import { Card as PlayingCardType } from "@/game/types";
import { PlayingCard } from "./PlayerCard";

interface DealerHandProps {
  dealerHand: PlayingCardType[];
}

export const DealerHand = ({ dealerHand }: DealerHandProps) => {
  return (
    <div className="flex">
      {dealerHand.map((card: PlayingCardType, cardIndex: number) => (
        <div key={cardIndex} className="flex">
            <PlayingCard key={cardIndex} card={card} />
        </div>
      ))}
    </div>
  );
};
