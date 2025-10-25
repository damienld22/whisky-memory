import styles from "./Card.module.css";

export default function Card({ text }: CardProps) {
  return (
    <div className={styles.container}>
      <p>{text}</p>
    </div>
  );
}

interface CardProps {
  text: string;
}
