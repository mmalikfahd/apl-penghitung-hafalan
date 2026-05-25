import { useState } from "react";
import { initialHafalan } from "./data/hafalanData";

import Header from "./components/Header";
import StatsCard from "./components/StatsCard";
import HafalanForm from "./components/HafalanForm";
import HafalanList from "./components/HafalanList";
import FilterButton from "./components/FilterButton";

import styles from "./styles/App.module.css";

function App() {
  const [hafalanList, setHafalanList] = useState(initialHafalan);
  const [filterStatus, setFilterStatus] = useState("semua");

  const totalHafalan = hafalanList.length;
  const hafalanSelesai = hafalanList.filter(
    (item) => item.status === "selesai"
  ).length;

  const filteredHafalan =
    filterStatus === "semua"
      ? hafalanList
      : hafalanList.filter((item) => item.status === filterStatus);

  const tambahHafalan = (hafalanBaru) => {
    setHafalanList([...hafalanList, hafalanBaru]);
  };

  const ubahStatus = (id) => {
    const updatedHafalan = hafalanList.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          status: item.status === "selesai" ? "proses" : "selesai",
        };
      }

      return item;
    });

    setHafalanList(updatedHafalan);
  };

  const hapusHafalan = (id) => {
    const hasilFilter = hafalanList.filter((item) => item.id !== id);
    setHafalanList(hasilFilter);
  };

  return (
    <main className={styles.app}>
      <Header />

      <section className={styles.statsGrid}>
        <StatsCard title="Total Hafalan" value={totalHafalan} />
        <StatsCard title="Sudah Selesai" value={hafalanSelesai} />
        <StatsCard title="Sedang Proses" value={totalHafalan - hafalanSelesai} />
      </section>

      <section className={styles.contentGrid}>
        <HafalanForm onTambahHafalan={tambahHafalan} />

        <div className={styles.panel}>
          <h2>Daftar Hafalan</h2>

          <div className={styles.filterGroup}>
            <FilterButton
              label="Semua"
              value="semua"
              activeFilter={filterStatus}
              onFilter={setFilterStatus}
            />
            <FilterButton
              label="Selesai"
              value="selesai"
              activeFilter={filterStatus}
              onFilter={setFilterStatus}
            />
            <FilterButton
              label="Proses"
              value="proses"
              activeFilter={filterStatus}
              onFilter={setFilterStatus}
            />
            <FilterButton
              label="Belum"
              value="belum"
              activeFilter={filterStatus}
              onFilter={setFilterStatus}
            />
          </div>

          {filteredHafalan.length > 0 ? (
            <HafalanList
              data={filteredHafalan}
              onUbahStatus={ubahStatus}
              onHapusHafalan={hapusHafalan}
            />
          ) : (
            <p className={styles.emptyText}>Data hafalan tidak ditemukan.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;