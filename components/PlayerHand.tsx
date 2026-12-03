import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card as PlayingCard } from "@/game/types";

interface PlayerHandProps {
  playerHands: PlayingCard[][];
}

export const PlayerHand = ({ playerHands }: PlayerHandProps) => {
  return (
    <Carousel className="w-full max-w-[12rem] sm:max-w-xs">
      <CarouselContent>
        {playerHands.map((hand: PlayingCard[], index: number) =>
          hand.map((card: PlayingCard, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card>
                  <CardContent className="flex aspect-square items-center justify-center p-6">
                    {card.rank}
                     {card.suit}
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          )),
        )}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
