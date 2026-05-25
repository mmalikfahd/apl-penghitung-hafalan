# Jurnal Vibecoding & Rekayasa Perangkat Lunak

Nama: [Malik Fahd]
Kelas: 11
Nama Proyek: Dashboard Cuaca Lokal
Link Vercel: [Tautan Vercel]

---

■■ 1. Definisi Stack & Arsitektur

- Lingkungan Pengembangan: ReactJS dengan Vite
- Styling: CSS Modules
- State Management: useState
- Data Source: Local Hardcoded Data
- AI Code Assistant: ChatGPT

Alasan Pemisahan Komponen:

Saya memisahkan component seperti Header, WeatherCard, SearchBar, dan WeatherList agar kode lebih rapi, reusable, dan mudah dikembangkan kembali. Dengan pemisahan component, setiap file hanya memiliki satu tanggung jawab sehingga proses debugging menjadi lebih mudah.

Struktur folder:

src/
├── components/
├── styles/
├── data/
└── App.jsx

---

■■ 2. Strategi Prompting

Prompt 1 (Logika State):

> "Buatkan fitur filter cuaca berdasarkan kondisi menggunakan useState dan .filter() di ReactJS."

Prompt 2 (UI dan Responsive):

> "Buatkan dashboard cuaca modern menggunakan CSS Modules dengan layout grid responsive."

Hasil Evaluasi Prompt:

AI tidak selalu memberikan hasil yang langsung sesuai. Saya beberapa kali memperbaiki prompt agar struktur component lebih rapi dan styling lebih responsive di ukuran mobile.

---

■■ 3. Log Problem Solving

- Deskripsi Error / Bug:

Data cuaca tidak berubah ketika tombol filter ditekan.

- Langkah Investigasi:

Saya menggunakan console.log() untuk mengecek apakah state filter berubah atau tidak ketika button ditekan.

- Kolaborasi dengan AI:

Saya meminta AI mengecek callback props dan logika filtering data.

- Solusi Akhir:

Ternyata event click belum mengirim value filter dengan benar ke parent component. Saya memperbaiki callback props dan menambahkan parameter value pada button filter.

---

■■ 4. Refleksi Pribadi

Saya belajar bahwa AI bukan pengganti programmer, tetapi alat bantu untuk mempercepat pengerjaan. Programmer tetap harus memahami logika aplikasi, struktur folder, debugging, dan cara membaca error agar aplikasi dapat berjalan dengan baik.