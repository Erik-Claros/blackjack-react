import { Card as PlayerCard } from "@/game/types";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

const cardSuitIconLookupTable = {
  diamond: <span className="text-red-600 text-9xlxl">♦</span>,
  heart: <span className="text-red-600">♥</span>,
  club: <span className="text-black">♣</span>,
  spade: <span className="text-black">♠</span>,
};

interface PlayingCard {
  card: PlayerCard;
}

export const PlayingCard = ({ card }: PlayingCard) => {
  return (
    <Card>
      <CardHeader className="flex flex-row place-content-between text-2xl">
        <div>{cardSuitIconLookupTable[card.suit]}</div>
        <div>{card.rank}</div>
      </CardHeader>
      <CardContent className="flex aspect-square items-center justify-center p-6">
        <div className="text-7xl">{cardSuitIconLookupTable[card.suit]}</div>
      </CardContent>
      <CardFooter className="flex flex-row place-content-between text-2xl border-none bg-white --force">
        <div>{card.rank}</div>
        <div>{cardSuitIconLookupTable[card.suit]}</div>
      </CardFooter>
    </Card>
  );
};
