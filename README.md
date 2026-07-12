# thechangjho — Loyalty Counter

Aplikasi kasir sederhana untuk program loyalitas dimsum/pangsit **thechangjho**,
dibangun dengan Next.js (App Router) + Tailwind CSS. Semua data (nama, tanggal
lahir, nomor HP, poin) disimpan di **localStorage** browser — tidak ada
database eksternal, jadi bisa langsung dijalankan atau di-deploy.

## Struktur File

```
thechangjho/
├── package.json            # dependencies & scripts
├── next.config.mjs
├── tailwind.config.ts       # token warna/tipografi kustom
├── postcss.config.js
├── tsconfig.json
├── app/
│   ├── layout.tsx           # root layout + setup font (Fraunces, Inter, JetBrains Mono)
│   ├── globals.css          # Tailwind + gaya "chit edge" (tepi sobekan tiket)
│   └── page.tsx             # entry point halaman kasir
├── components/
│   ├── CashierApp.tsx        # orkestrasi state utama (client component)
│   ├── PhoneLookupForm.tsx   # form input nomor HP
│   ├── CustomerTicket.tsx    # kartu profil pelanggan + seal poin
│   ├── SealBadge.tsx         # elemen visual "stempel" poin
│   ├── TransactionSection.tsx# tombol "Tambah Transaksi"
│   └── RewardsSection.tsx    # 3 tombol "Klaim Hadiah"
└── lib/
    ├── types.ts              # tipe Customer, Reward, dll.
    └── storage.ts            # helper baca/tulis localStorage
```

## Cara Menjalankan Secara Lokal

1. Pastikan Node.js versi 18.18 ke atas terpasang.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Jalankan mode pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` di browser.

## Cara Deploy (Vercel — paling mudah)

1. Push folder ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com) → **Add New Project** → pilih repo tersebut.
3. Vercel otomatis mendeteksi Next.js — cukup klik **Deploy**, tidak perlu
   konfigurasi environment variable atau database apa pun.

## Alur Penggunaan

1. **Kasir input Nomor HP** pelanggan di halaman utama.
2. Jika nomor belum ada di localStorage, sistem otomatis membuat profil baru
   dengan **0 poin**. Kasir lalu bisa melengkapi **Nama** dan **Tanggal Lahir**
   langsung di kartu profil (tersimpan otomatis saat diketik).
3. Klik **+ [jumlah] poin** pada bagian "Tambah Transaksi" — atur jumlah porsi
   dengan tombol +/-, tiap 1 porsi dimsum/pangsit = **20 poin**.
4. Di bagian **Klaim Hadiah**, tiga tombol otomatis aktif/nonaktif sesuai poin:
   - **120 poin** → Dimsum/Pangsit Chili Oil
   - **140 poin** → Dimsum Goreng Keju
   - **200 poin** → Dimsum Mentai
   Klik tombol yang aktif untuk mengurangi poin pelanggan sesuai harga hadiah.
5. Klik **Ganti Pelanggan** untuk kembali ke form pencarian nomor HP berikutnya.
6. Tombol **Export Data Member (CSV)** di bagian atas halaman kasir mengunduh
   seluruh data member (nomor HP, nama, tanggal lahir, poin) sebagai file
   `.csv` yang bisa dibuka di Excel/Google Sheets.
7. Halaman **`/cek-poin`** — bertema hijau (`#405622`) — memungkinkan
   pelanggan mengecek poin mereka sendiri dengan memasukkan nomor HP; halaman
   ini read-only, tidak bisa transaksi atau klaim hadiah dari sini.

   ⚠️ **Penting:** karena data masih di `localStorage`, halaman ini hanya
   menampilkan hasil jika dibuka di **browser/perangkat yang sama** dengan
   yang dipakai kasir saat mendaftarkan member. Agar pelanggan bisa cek poin
   dari HP masing-masing secara nyata, aplikasi perlu database bersama
   (lihat Catatan Teknis).

## Catatan Teknis

- Data disimpan per-perangkat/browser di bawah key `thechangjho:customers`
  (data pelanggan) dan `thechangjho:log` (riwayat transaksi & klaim, untuk
  keperluan audit sederhana) di localStorage.
- Karena berbasis localStorage, data **tidak sinkron** antar perangkat/kasir
  yang berbeda. Untuk penggunaan multi-kasir/multi-perangkat di produksi,
  langkah berikutnya adalah mengganti `lib/storage.ts` dengan pemanggilan API
  ke database (mis. Postgres/Supabase) — struktur `Customer` dan fungsi yang
  ada sudah dirancang agar mudah diganti tanpa menyentuh komponen UI.
