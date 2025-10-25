import Card from "../Card/Card";
import { cards as rawCards } from "../../assets/cards";
import { shuffleArray } from "../../utils";
import { useEffect, useState } from "react";
import type { Card as CardType } from "../../types";

export default function Board() {
  const [cards, setCards] = useState(shuffleArray(rawCards));
  const [knownCardIds, setKnownCardIds] = useState<number[]>([]);

  const handleClick = (cardId: number) => {
    const updatedCards = [...cards];
    const toUpdateCardIndex = updatedCards.findIndex(
      (elt) => elt.id === cardId
    );

    // Si déjà retourné, on bloque l'update
    if (!updatedCards[toUpdateCardIndex].isHidden) {
      return;
    }

    updatedCards[toUpdateCardIndex].isHidden =
      !updatedCards[toUpdateCardIndex].isHidden;

    setCards(updatedCards);

    checkResult(updatedCards);
  };

  const checkResult = (cards: CardType[]) => {
    const visibleCards = cards.filter(
      (elt) => !elt.isHidden && !knownCardIds.includes(elt.id)
    );
    const has2CardsOpen = visibleCards.length === 2;

    setTimeout(() => {
      if (has2CardsOpen) {
        if (visibleCards[0].text === visibleCards[1].text) {
          setKnownCardIds((prev) => [
            ...prev,
            visibleCards[0].id,
            visibleCards[1].id,
          ]);
          hideAllCards([
            ...knownCardIds,
            visibleCards[0].id,
            visibleCards[1].id,
          ]);
        } else {
          hideAllCards(knownCardIds);
        }
      }
    }, 500);
  };

  useEffect(() => {
    if (knownCardIds.length === cards.length) {
      alert("Gagné !!!");
    }
  }, [knownCardIds, cards]);

  const hideAllCards = (cardsToNotHidden: number[]) => {
    const updatedCards = [...cards].map((elt) => ({
      ...elt,
      isHidden: cardsToNotHidden.includes(elt.id) ? false : true,
    }));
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
