# 🎡 Simple Fortune Spinner (Papan Roda Keberuntungan Spin Wheel)

Aplikasi roda putar interaktif (*Simple Fortune Spinner*) berbasis JavaScript murni untuk menentukan pilihan acak, kelompok tugas, atau undian nama secara adil dan menyenangkan.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **CSS Transform & Cubic-Bezier Transition:**
   Memanfaatkan properti `transform: rotate()` dengan kurva waktu *cubic-bezier* guna menciptakan efek putaran mekanis yang halus dan realistis.
2. **Angle Calculation & Modulo Math:**
   Menghitung sisa derajat akhir putaran roda menggunakan operator modulus (`% 360`) untuk memetakan posisi jarum penunjuk ke indeks array pilihan yang tepat.
3. **Interactive State Locking:**
   Menggunakan variabel flag `isSpinning` dan properti `disabled` pada tombol untuk mencegah pengguna menekan tombol *Spin* berulang kali saat roda sedang berputar.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Arena spinner, jarum penunjuk, roda segmen, & kotak pemenang
├── style.css        # Desain Neobrutalism kuning-pop, segmen warna CSS, & bayangan keras
└── script.js        # Logika putar acak, perhitungan sudut winner, & DOM handler
