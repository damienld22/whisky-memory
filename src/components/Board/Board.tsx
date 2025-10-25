import Card from "../Card/Card";
import { cards as rawCards } from "../../assets/cards";
import { shuffleArray } from "../../utils";
import { useState } from "react";

export default function Board() {
  const [cards, setCards] = useState(shuffleArray(rawCards));

  const handleClick = (cardId: number) => {
    const updatedCards = [...cards];
    const toUpdateCardIndex = updatedCards.findIndex(
      (elt) => elt.id === cardId
    );
    updatedCards[toUpdateCardIndex].isHidden =
      !updatedCards[toUpdateCardIndex].isHidden;

    setCards(updatedCards);
  };

  return (
    <>
      {cards.map((card) => (
        <Card key={card.id} card={card} onClick={handleClick} />
      ))}
    </>
  );
}
