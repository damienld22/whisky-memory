import Card from "../Card/Card";
import { cards as rawCards } from "../../assets/cards";
import { shuffleArray } from "../../utils";
import { useState } from "react";

export default function Board() {
  const [cards, setCards] = useState(shuffleArray(rawCards));

  return (
    <>
      {cards.map((card) => (
        <Card key={card.id} text={card.text} />
      ))}
    </>
  );
}
