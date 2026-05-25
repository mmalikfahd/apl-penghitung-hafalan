import { useState } from "react";
import styles from "../styles/HafalanForm.module.css";

function HafalanForm({ onTambahHafalan }) {
  const [surat, setSurat] = useState("");
  const [ayat, setAyat] = useState("");
  const [status, setStatus] = useState("belum");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (surat.trim() === "" || ayat.trim() === "") {
      alert("Nama surat dan jumlah ayat wajib diisi.");
      return;
    }

    const hafalanBaru = {
      id: Date.now(),
      surat,
      ayat: Number(ayat),
      status,
    };

    onTambahHafalan(hafalanBaru);

    setSurat("");
    setAyat("");
    setStatus("belum");
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2>Tambah Hafalan</h2>

      <label>Nama Surat</label>
      <input
        type="text"
        placeholder="Contoh: An-Nas"
        value={surat}
        onChange={(event) => setSurat(event.target.value)}
      />

      <label>Jumlah Ayat</label>
      <input
        type="number"
        placeholder="Contoh: 6"
        value={ayat}
        onChange={(event) => setAyat(event.target.value)}
      />

      <label>Status</label>
      <select value={status} onChange={(event) => setStatus(event.target.value)}>
        <option value="belum">Belum</option>
        <option value="proses">Proses</option>
        <option value="selesai">Selesai</option>
      </select>

      <button type="submit">Tambah Hafalan</button>
    </form>
  );
}

export default HafalanForm;