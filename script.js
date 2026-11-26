// =========================================================
// 1. MENU HP: buka/tutup menu saat tombol ☰ diklik
// =========================================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const terbuka = navLinks.classList.toggle("terbuka");
  menuToggle.setAttribute("aria-expanded", terbuka);
});

// Tutup menu setelah salah satu tautan diklik
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("terbuka"));
});

// =========================================================
// 2. STATUS GELOMBANG: tandai gelombang yang sedang dibuka
//    berdasarkan tanggal hari ini
// =========================================================
const hariIni = new Date();
const status = document.getElementById("statusGelombang");
let adaYangAktif = false;

document.querySelectorAll(".wave-card[data-mulai]").forEach((kartu) => {
  const mulai = new Date(kartu.dataset.mulai + "T00:00:00");
  const selesai = new Date(kartu.dataset.selesai + "T23:59:59");

  if (hariIni >= mulai && hariIni <= selesai) {
    kartu.classList.add("aktif");
    adaYangAktif = true;

    // Hitung sisa hari pendaftaran
    const sisaHari = Math.ceil((selesai - hariIni) / (1000 * 60 * 60 * 24));
    const nama = kartu.querySelector("h3").textContent;
    status.textContent = `${nama} sedang dibuka · sisa ${sisaHari} hari lagi`;
  }
});

if (!adaYangAktif) {
  status.textContent = "Hubungi panitia untuk informasi gelombang pendaftaran";
}

// =========================================================
// 3. FILTER GALERI: tampilkan Semua / Kegiatan / Fasilitas
// =========================================================
const tombolFilter = document.querySelectorAll(".tab");
const fotoGaleri = document.querySelectorAll("#gallery figure");

tombolFilter.forEach((tombol) => {
  tombol.addEventListener("click", () => {
    tombolFilter.forEach((t) => t.classList.remove("active"));
    tombol.classList.add("active");

    const filter = tombol.dataset.filter;
    fotoGaleri.forEach((foto) => {
      const cocok = filter === "semua" || foto.dataset.kategori === filter;
      foto.classList.toggle("tersembunyi", !cocok);
    });
  });
});

// =========================================================
// 4. TAHUN OTOMATIS di footer
// =========================================================
document.getElementById("tahun").textContent = hariIni.getFullYear();
