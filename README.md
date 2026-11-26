# Website Penerimaan Santri Baru 2027/2028
Pondok Pesantren Mardhotullah Al Islamy, Gunungkidul

Website statis (HTML + CSS + JavaScript) tanpa framework dan tanpa proses build.

## Isi folder

| File | Fungsinya |
|---|---|
| `index.html` | Isi dan struktur halaman (teks, gambar, tabel biaya, kontak) |
| `style.css` | Tampilan: warna, ukuran huruf, tata letak, versi HP |
| `script.js` | Interaksi: menu HP, penanda gelombang aktif, filter galeri |
| `images/` | Foto dan logo dari brosur |
| `favicon.png` | Ikon kecil di tab browser |

## Mencoba di komputer sendiri
Klik dua kali `index.html`, maka halaman akan terbuka di browser.
Kalau memakai VS Code, pasang ekstensi **Live Server** lalu klik kanan `index.html` dan pilih "Open with Live Server". Halaman akan otomatis diperbarui setiap kali file disimpan.

## Mengunggah ke GitHub (tanpa perintah terminal)
1. Masuk ke github.com, klik **New repository**.
2. Isi nama, misalnya `psb-mardhotullah`, pilih **Public**, lalu klik **Create repository**.
3. Di halaman repository yang masih kosong, klik **uploading an existing file**.
4. Seret **seluruh isi** folder ini (index.html, style.css, script.js, favicon.png, README.md, dan folder images) ke halaman tersebut.
5. Klik **Commit changes**.

> Pastikan `index.html` berada di halaman utama repository, bukan di dalam subfolder.

## Mengunggah ke GitHub (dengan Git di terminal)
```bash
cd psb-mardhotullah
git init
git add .
git commit -m "Website PSB pertama"
git branch -M main
git remote add origin https://github.com/NAMA-ANDA/psb-mardhotullah.git
git push -u origin main
```

## Deploy ke Vercel
1. Buka vercel.com, pilih **Continue with GitHub**.
2. Klik **Add New… → Project**, lalu **Import** repository `psb-mardhotullah`.
3. Framework Preset: **Other**. Pengaturan lain biarkan kosong.
4. Klik **Deploy**. Dalam beberapa detik website online di alamat seperti `psb-mardhotullah.vercel.app`.

Setiap kali Anda mengubah file di GitHub, Vercel akan memperbarui website secara otomatis.

## Mengubah isi yang sering diganti
- **Tanggal gelombang**: cari `data-mulai` dan `data-selesai` di `index.html` (format `TAHUN-BULAN-TANGGAL`).
- **Biaya**: cari `<table class="fee-table">` di `index.html`.
- **Nomor WhatsApp**: cari `wa.me/` di `index.html` (awali dengan 62, tanpa angka 0 di depan).
- **Link formulir**: cari `canvaqr.com` di `index.html` (ada 4 tempat).
- **Warna**: ubah variabel di bagian paling atas `style.css`.
