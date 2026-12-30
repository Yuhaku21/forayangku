// ============================================
//  UBAH BAGIAN INI SESUAI CERITA KALIAN
// ============================================
const DATA = {
  namaDia: "Sayangku",
  namaKamu: "Orang yang selalu menyayangimu",
  salam: "Untuk kamu, kekasihku tersayang,",
  isi: [
    "Ini surat pertamaku untukmu. Jujur, aku sempat bingung harus mulai dari mana, karena ada banyak sekali hal yang ingin aku sampaikan.",
    "Terima kasih sudah hadir di hidupku. Hari-hari yang biasa jadi terasa istimewa sejak ada kamu. Aku suka caramu tertawa, caramu mendengarkan ceritaku, dan caramu membuatku merasa pulang.",
    "Aku tidak bisa berjanji semuanya akan selalu mudah. Tapi aku berjanji akan terus berusaha, belajar memahami kamu, dan tetap menggenggam tanganmu.",
    "Can I just stay here? Spend the rest of my days here? Andai waktu bisa berhenti, aku ingin lebih lama di sini, bersamamu.",
    "Semoga ini baru awal dari banyak sekali cerita yang akan kita tulis berdua."
  ],
  foto: [
    { file: "foto/first.jpeg", teks: "Awal pertemuan kita" },
    { file: "foto/makan.jpeg", teks: "Makan with ayang" },
    { file: "foto/bukit1.jpeg", teks: "Di Bukit Parake apa sih" },
    { file: "foto/mantis.jpeg", teks: "Jurus Belalang sembah" },
    { file: "foto/cincin.jpeg", teks: "Cieee cincin couple" },
    { file: "foto/istri1.jpeg", teks: "Foto yang aku suka" },
    { file: "foto/pisah.jpeg", teks: "Selamat Berpisah :)" }
  ],
  penutup: "Dengan seluruh cintaku,"
};

// ============================================
const $ = (id) => document.getElementById(id);
const amplop = $("amplop");
const lagu = $("lagu");
const tombol = $("tombolMusik");

// Isi halaman
$("namaDia").textContent = DATA.namaDia;
$("salam").textContent = DATA.salam;
$("penutup").textContent = DATA.penutup;
$("pengirim").textContent = DATA.namaKamu;
$("tanggal").textContent = new Date().toLocaleDateString("id-ID", {
  day: "numeric", month: "long", year: "numeric"
});

DATA.isi.forEach((teks) => {
  const p = document.createElement("p");
  p.textContent = teks;
  $("isi").appendChild(p);
});

DATA.foto.forEach(({ file, teks }) => {
  const figure = document.createElement("figure");
  const img = document.createElement("img");
  const caption = document.createElement("figcaption");
  img.alt = teks;
  img.onerror = () => {
    const kosong = document.createElement("div");
    kosong.className = "kosong";
    kosong.textContent = "Taruh fotomu di " + file;
    img.replaceWith(kosong);
  };
  img.src = file;
  caption.textContent = teks;
  figure.append(img, caption);
  $("galeri").appendChild(figure);
});

// ---------- Musik ----------
// Memakai musik/lagu.mp3. Kalau filenya belum ada,
// diputar melodi kotak musik sederhana sebagai cadangan.
let konteks = null;
let pengulang = null;
let pakaiCadangan = false;
let sedangMain = false;

function mainkanMelodi() {
  const nada = [523, 659, 784, 659, 880, 784, 659, 587,
                523, 587, 659, 784, 659, 587, 523, 392];
  nada.forEach((frekuensi, i) => {
    const osc = konteks.createOscillator();
    const volume = konteks.createGain();
    const mulai = konteks.currentTime + i * 0.45;
    osc.frequency.value = frekuensi;
    volume.gain.setValueAtTime(0.12, mulai);
    volume.gain.exponentialRampToValueAtTime(0.001, mulai + 1.2);
    osc.connect(volume).connect(konteks.destination);
    osc.start(mulai);
    osc.stop(mulai + 1.2);
  });
}

function putarCadangan() {
  if (pengulang) { konteks.resume(); return; }
  mainkanMelodi();
  pengulang = setInterval(() => {
    if (konteks.state === "running") mainkanMelodi();
  }, 7200);
}

function putarMusik() {
  // Harus dibuat saat ada klik, supaya browser mengizinkan suara
  if (!konteks) konteks = new (window.AudioContext || window.webkitAudioContext)();
  sedangMain = true;
  tombol.textContent = "♫ Jeda lagu";
  if (pakaiCadangan) return putarCadangan();
  lagu.play().catch(() => {
    if (!sedangMain) return;
    pakaiCadangan = true;
    putarCadangan();
  });
}

function jedaMusik() {
  sedangMain = false;
  lagu.pause();
  if (konteks) konteks.suspend();
  tombol.textContent = "♫ Putar lagu";
}

tombol.addEventListener("click", () => (sedangMain ? jedaMusik() : putarMusik()));

// ---------- Buka surat ----------
function terbangkanHati() {
  const hati = document.createElement("span");
  hati.textContent = "❤";
  hati.style.left = Math.random() * 100 + "vw";
  hati.style.fontSize = 12 + Math.random() * 22 + "px";
  hati.style.animationDuration = 5 + Math.random() * 4 + "s";
  hati.addEventListener("animationend", () => hati.remove());
  $("hati").appendChild(hati);
}

amplop.addEventListener("click", () => {
  amplop.disabled = true;
  amplop.classList.add("terbuka");
  putarMusik();

  setTimeout(() => $("sampul").classList.add("hilang"), 1500);
  setTimeout(() => {
    $("sampul").hidden = true;
    $("surat").hidden = false;
    tombol.hidden = false;
    window.scrollTo(0, 0);
    $("salam").focus({ preventScroll: true });
    setInterval(terbangkanHati, 700);
  }, 2100);
});
