import { Card as PlayerCard } from "@/game/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const cardSuitIconLookupTable = {
  diamond: <span className="text-red-600 text-9xlxl">♦</span>,
  heart: <span className="text-red-600">♥</span>,
  club: <span className="text-black">♣</span>,
  spade: <span className="text-black">♠</span>,
};

interface PlayingCardProp {
  card: PlayerCard;
  faceDown?: boolean;
}

export const PlayingCard = ({ card, faceDown = false }: PlayingCardProp) => {
  return (
    <Card className="w-[clamp(4rem,8vw,8rem)] aspect-2/3 ">
      {faceDown ? (
        <CardContent className="flex flex-col flex-wrap justify-between h-full w-full bg-red-700 p-0 text-4xl">
          <div className="flex flex-row justify-between">
            <span>♦</span>
            <span>♥</span>
          </div>
          <div className="flex flex-row justify-between">
            <span>♣</span>
            <span>♠</span>
          </div>
        </CardContent>
      ) : (
        <>
          <CardHeader className="flex flex-row place-content-between text-2xl">
            <div>{cardSuitIconLookupTable[card.suit]}</div>
            <div>{card.rank}</div>
          </CardHeader>
          <CardContent className="flex aspect-square items-center justify-center ">
            <div className="text-5xl">{cardSuitIconLookupTable[card.suit]}</div>
          </CardContent>
        </>
      )}
    </Card>
  );
};
