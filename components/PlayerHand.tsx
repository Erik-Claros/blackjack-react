import { Card as PlayingCardType } from "@/game/types";
import { PlayingCard } from "./PlayerCard";

interface PlayerHandProps {
  playerHands: PlayingCardType[][];
}

export const PlayerHand = ({ playerHands }: PlayerHandProps) => {
  return (
    <div className="flex">
      {playerHands.map((hand: PlayingCardType[], handIndex: number) => (
        <div key={handIndex} className="flex">
          {hand.map((card, cardIndex) => (
            <PlayingCard key={`${handIndex}-${cardIndex}`} card={card} />
          ))}
        </div>
      ))}
    </div>
  );
};
