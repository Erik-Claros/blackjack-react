import { calculateHand } from "@/game/gameUtil";
import { GameResult, Card } from "@/game/types";

const gameResultLookUpTable = {
  "player-win": "Player Wins!",
  "dealer-win": "Dealer Wins!",
  push: "Tie!",
  "player-blackjack": "Player Blackjack!",
  "dealer-blackjack": "Dealer Blackjack!",
  undecided: "Game has yet to be won",
};

interface PlayerHandProps {
  playerHand: Card[][];
  dealerHand: Card[];
  gameResult: GameResult[];
  newPlayerBank: number;
  playerBet: number[];
}

export const GameOver = ({
  playerHand,
  dealerHand,
  gameResult,
  newPlayerBank,
  playerBet,
}: PlayerHandProps) => {
  const dealerHandValue: number = calculateHand(dealerHand);

  const getHandValueTotal = (hand: Card[]): number => {
    const totalHandValue: number = calculateHand(hand);
    return totalHandValue;
  };

  console.log(gameResult);

  return (
    <div className="flex flex-col gap-15 text-white justify-center items-center">
      <span className="font-[Rye] text-8xl">
        <b>Game Over</b>
      </span>

      <div className="font-[Rye] text-8xl flex flex-row gap-10 justify-center items-center">
        {playerHand.map((hand: Card[], handIndex: number) => (
          <div
            key={handIndex}
            className="flex flex-col flex-wrap justify-center items-center gap-2 "
          >
            <div className="flex flex-col flex-wrap w-full justify-center items-center font-[Playwrite_AU_SA] text-2xl">
              <div className="flex flex-col">
                <span className="text-white">
                  Hand {playerHand.length > 1 && handIndex + 1} Value :{" "}
                  {getHandValueTotal(hand)}{" "}
                  {getHandValueTotal(hand) > 21 && (
                    <span className="text-red-600">Bust</span>
                  )}
                </span>
                <div>
                  <span >Dealer hand value {dealerHandValue}</span>
                </div>
                <div>
                  <span>
                    {" "}
                    Game Result: <u className="text-yellow-600">{gameResultLookUpTable[gameResult[handIndex]]}</u>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
