import { Card as PlayingCardType } from "@/game/types";
import { PlayingCard } from "./PlayerCard";
import { calculateHand } from "@/game/gameUtil";

interface PlayerHandProps {
  playerHands: PlayingCardType[][];
  currentIndex?: number;
}

export const PlayerHand = ({ playerHands, currentIndex }: PlayerHandProps) => {
  const getHandValueTotal = (hand: PlayingCardType[]): number => {
    const totalHandValue: number = calculateHand(hand);
    return totalHandValue;
  };
  return (
    <div className="flex flex-row flex-wrap justify-center gap-15">
      {playerHands.map((hand: PlayingCardType[], handIndex: number) => (
        <div
          key={handIndex}
          className="flex flex-col flex-wrap justify-center items-center gap-2 "
        >
          <div className="flex gap-3">
            {hand.map((card, cardIndex) => (
              <PlayingCard key={`${handIndex}-${cardIndex}`} card={card} />
            ))}
          </div>
          <div className="flex flex-col justify-center items-center font-[Playwrite_AU_SA] text-3xl">
            <span className="text-white">
              <span
                className={
                  handIndex === currentIndex ? "underline font-bold" : ""
                }
              >
                Hand {playerHands.length > 1 && handIndex + 1} Value
              </span>
              :{getHandValueTotal(hand)}{" "}
              {getHandValueTotal(hand) > 21 && (
                <span className="text-red-600">Bust</span>
              )}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
