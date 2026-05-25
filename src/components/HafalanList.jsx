import styles from "../styles/HafalanList.module.css";

function HafalanList({ data, onUbahStatus, onHapusHafalan }) {
  return (
    <div className={styles.list}>
      {data.map(({ id, surat, ayat, status }) => (
        <article className={styles.item} key={id}>
          <div>
            <h3>{surat}</h3>
            <p>{ayat} ayat</p>
            <span className={`${styles.badge} ${styles[status]}`}>
              {status}
            </span>
          </div>

          <div className={styles.actions}>
            <button onClick={() => onUbahStatus(id)}>Ubah Status</button>
            <button className={styles.delete} onClick={() => onHapusHafalan(id)}>
              Hapus
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default HafalanList;
