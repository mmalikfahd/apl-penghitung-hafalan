import styles from "../styles/Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div>
        <p className={styles.badge}>Dashboard Hafalan</p>
        <h1>Aplikasi Penghitung Hafalan</h1>
        <p>
          Kelola target hafalan, pantau progres, dan ubah status hafalan dengan
          mudah.
        </p>
      </div>
    </header>
  );
}

export default Header;