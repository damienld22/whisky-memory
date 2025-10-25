import type { Card } from "../../types";
import styles from "./Card.module.css";

export default function Card({ card, onClick }: CardProps) {
  return (
    <div
      className={`${styles.container} ${card.isHidden && styles.hidden}`}
      onClick={() => onClick(card.id)}
    >
      {!card.isHidden && <p>{card.text}</p>}
    </div>
  );
}

interface CardProps {
  card: Card;
  onClick: (id: Card["id"]) => void;
}
