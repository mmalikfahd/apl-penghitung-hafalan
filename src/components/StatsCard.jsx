import styles from "../styles/StatsCard.module.css";

function StatsCard({ title, value }) {
  return (
    <article className={styles.card}>
      <p>{title}</p>
      <h2>{value}</h2>
    </article>
  );
}

export default StatsCard;