lucide.createIcons();

/* ===== LAGU LATAR (langsung di-embed di code) ===== */
// Ganti URL di bawah dengan link MP3 pilihanmu
// Contoh: lagu instrumental piano yang lembut
const SONG_URL = "./Instrumen Sedih, Musik Renungan Malam Bikin Nangis, Backsound.mp3";

let audioEl = null;

function startBackgroundMusic() {
  if (audioEl) return;
  audioEl = new Audio(SONG_URL);
  audioEl.loop = true;
  audioEl.volume = 0.5;
  audioEl.play().catch((err) => {
    console.log("Autoplay diblokir browser:", err);
  });
}

function stopBackgroundMusic() {
  if (audioEl) {
    audioEl.pause();
    audioEl.currentTime = 0;
    audioEl = null;
  }
}

/* ===== Landing ===== */
const userName = document.getElementById("userName");
const userPhoto = document.getElementById("userPhoto");
const photoLabel = document.getElementById("photoLabel");
const startBtn = document.getElementById("startBtn");
const landing = document.getElementById("landing");
const modal = document.getElementById("modal");
const modalBtn = document.getElementById("modalBtn");

let photoURL = null;
let currentName = "";

function checkReady() {
  startBtn.disabled = !(userName.value.trim() && photoURL);
}
userName.addEventListener("input", checkReady);
userPhoto.addEventListener("change", (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (f.size > 5 * 1024 * 1024) {
    alert("Ukuran foto maksimal 5MB");
    return;
  }
  photoURL = URL.createObjectURL(f);
  photoLabel.textContent = f.name.length > 25 ? f.name.slice(0, 22) + "..." : f.name;
  checkReady();
});

/* ===== Template Pesan ===== */
const pesanTemplates = [
  {
    id: "pesan1",
    num: "Pesan Pertama",
    title: "Untuk Hati yang Lelah",
    body: (n) => `
      <p><span class="uname">${n}</span>, jika hatimu pernah lelah jika ada malam di mana kamu menangis tanpa suara, jika ada pagi di mana kamu bangun dengan dada yang sesak ketahuilah, kamu tidak sendirian.</p>
      <p>Ya Tuhan, peluklah <span class="uname">${n}</span> dengan kelembutan-Mu. Tenangkan pikiran yang pernah bising, sembuhkan luka yang pernah tak terlihat, dan ganti setiap air mata dengan senyum yang tulus.</p>
      <p>Biarkan 2027 menjadi tahun di mana <span class="uname">${n}</span> menemukan kembali cahaya yang sempat redup.</p>`,
    quote: '"Kadang, doa terbaik hanyalah keberanian untuk tetap bernapas."',
  },
  {
    id: "pesan2",
    num: "Pesan Kedua",
    title: "Untuk Mimpi yang Belum Tercapai",
    body: (n) => `
      <p><span class="uname">${n}</span>, untuk setiap mimpi yang sempat tertunda, untuk setiap langkah yang terasa lambat percayalah, semesta sedang merangkai waktu yang tepat untukmu.</p>
      <p>Jangan menyerah, <span class="uname">${n}</span>. Setiap usahamu tidak pernah sia-sia. Setiap malam yang kamu lalui dengan kerja keras, setiap pagi yang kamu awali dengan harapan semuanya sedang dicatat oleh langit.</p>
      <p>Semoga 2027 menjadi tahun di mana pintu-pintu yang tertutup perlahan terbuka untuk <span class="uname">${n}</span>, dan jalan yang buntu menemukan celah cahayanya.</p>`,
    quote: '"Bintang tidak pernah terburu-buru, namun selalu tiba di waktunya."',
  },
  {
    id: "pesan3",
    num: "Pesan Ketiga",
    title: "Untuk Orang-orang Tersayang",
    body: (n) => `
      <p>Ya Tuhan, jagalah mereka yang namanya terukir di hati <span class="uname">${n}</span> ibu yang doanya tak pernah putus, ayah yang lelahnya tak pernah dikeluhkan, saudara dan sahabat yang selalu ada.</p>
      <p>Panjangkan umur mereka dalam kesehatan, lapangkan rezeki mereka dalam keberkahan, dan eratkan ikatan cinta di antara <span class="uname">${n}</span> dan mereka meski jarak dan waktu mencoba memisahkan.</p>
      <p>Jadikan 2027 tahun di mana <span class="uname">${n}</span> bisa membuat mereka bangga bukan dengan kesempurnaan, tapi dengan ketulusan.</p>`,
    quote: '"Cinta yang tulus adalah doa yang tak pernah putus."',
  },
  {
    id: "pesan4",
    num: "Pesan Keempat",
    title: "Untuk Rezeki & Pekerjaan",
    body: (n) => `
      <p>Bukakanlah pintu-pintu rezeki untuk <span class="uname">${n}</span> dari arah yang tak terduga. Mudahkanlah setiap usaha, berkahi setiap keringat, dan cukupkanlah setiap kebutuhan bahkan lebih dari cukup.</p>
      <p>Jauhkanlah <span class="uname">${n}</span> dari rasa cemas akan hari esok, dari perbandingan dengan orang lain, dan dari keyakinan bahwa dirinya kurang.</p>
      <p>Semoga 2027 menjadi tahun di mana pekerjaan <span class="uname">${n}</span> bukan hanya menjadi beban, tetapi juga jalan untuk berbagi dan memberi makna.</p>`,
    quote: '"Rezeki yang berkah adalah yang membuat hati tenang."',
  },
  {
    id: "pesan5",
    num: "Pesan Kelima",
    title: "Untuk Kesehatan & Ketenangan",
    body: (n) => `
      <p>Anugerahkanlah untuk <span class="uname">${n}</span> tubuh yang kuat untuk melangkah, pikiran yang jernih untuk berpikir, dan hati yang lapang untuk menerima.</p>
      <p>Jauhkanlah <span class="uname">${n}</span> dari penyakit yang tak terduga, dari kecemasan yang menggerogoti, dan dari malam-malam yang terasa terlalu panjang.</p>
      <p>Semoga 2027 menjadi tahun di mana kesehatan menjadi sahabat setia <span class="uname">${n}</span>, dan ketenangan menjadi rumah yang selalu bisa kembali.</p>`,
    quote: '"Sehat itu mahal, namun kehilangan sehat jauh lebih mahal."',
  },
  {
    id: "pesan6",
    num: "Pesan Keenam",
    title: "Untuk Diri Sendiri",
    body: (n) => `
      <p><span class="uname">${n}</span>, untukmu yang sedang membaca ini — terima kasih sudah bertahan. Terima kasih sudah bangun pagi meski dunia terasa berat. Terima kasih sudah tetap menjadi baik di tengah dunia yang tak selalu baik.</p>
      <p>Di 2027, izinkan dirimu untuk: lebih lembut pada diri sendiri, lebih berani berkata tidak, dan lebih sering tertawa tanpa alasan.</p>
      <p><span class="uname">${n}</span>, kamu layak bahagia. Kamu layak dicintai. Kamu layak mendapatkan semua hal baik yang sedang Tuhan siapkan — bahkan yang belum sempat kamu minta.</p>`,
    quote: '"Kamu sudah sampai sejauh ini. Itu saja sudah luar biasa."',
  },
];

function renderPesans(n) {
  pesanTemplates.forEach((d) => {
    const el = document.getElementById(d.id);
    el.innerHTML = `
      <div class="card-num">${d.num}</div>
      <h2>${d.title}</h2>
      <div class="body">${d.body(n)}</div>
      <div class="quote">${d.quote}</div>
      <div class="footer"><span>Pesan & Harapan</span><span>${String(parseInt(d.id.slice(-1)) + 1).padStart(2, "0")} / 08</span></div>
    `;
  });
}

/* ===== Start flow ===== */
startBtn.addEventListener("click", () => {
  currentName = userName.value.trim();
  document.getElementById("profileName").textContent = currentName;
  if (photoURL) document.getElementById("profileImg").src = photoURL;
  renderPesans(currentName);
  modal.classList.add("show");
  lucide.createIcons();
});

/* ===== Modal continue ===== */
modalBtn.addEventListener("click", () => {
  modal.classList.remove("show");
  landing.classList.add("hidden");
  // Mulai putar lagu latar setelah user gesture
  startBackgroundMusic();
  setTimeout(() => updateActive(), 400);
});

/* ===== Scroller ===== */
const scroller = document.getElementById("scroller");
const cards = scroller.querySelectorAll(".card");
const counter = document.getElementById("counter");

function scrollToCard(i) {
  cards[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}
function getCurrentIdx() {
  const rect = scroller.getBoundingClientRect();
  const center = rect.left + rect.width / 2;
  let cur = 0,
    minDist = Infinity;
  cards.forEach((c, i) => {
    const r = c.getBoundingClientRect();
    const d = Math.abs((r.left + r.right) / 2 - center);
    if (d < minDist) {
      minDist = d;
      cur = i;
    }
  });
  return cur;
}
function updateActive() {
  const idx = getCurrentIdx();
  counter.textContent = `${idx + 1} / ${cards.length}`;
  cards.forEach((c, i) => c.classList.toggle("active-card", i === idx));
}
scroller.addEventListener("scroll", updateActive);

document.getElementById("prevBtn").addEventListener("click", () => {
  scrollToCard(Math.max(0, getCurrentIdx() - 1));
});
document.getElementById("nextBtn").addEventListener("click", () => {
  scrollToCard(Math.min(cards.length - 1, getCurrentIdx() + 1));
});

document.addEventListener("keydown", (e) => {
  if (landing.classList.contains("hidden") && !modal.classList.contains("show")) {
    if (e.key === "ArrowRight") document.getElementById("nextBtn").click();
    if (e.key === "ArrowLeft") document.getElementById("prevBtn").click();
  }
});

/* ===== Download ID Card ===== */
function loadImg(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (let n = 0; n < words.length; n++) {
    const test = line + words[n] + " ";
    if (ctx.measureText(test).width > maxWidth && n > 0) {
      lines.push(line.trim());
      line = words[n] + " ";
    } else {
      line = test;
    }
  }
  lines.push(line.trim());
  return lines;
}

function drawName(ctx, name, x, y, maxWidth, baseSize) {
  let size = baseSize;
  ctx.font = `400 ${size}px "Fraunces", Georgia, serif`;
  while (ctx.measureText(name).width > maxWidth && size > 24) {
    size -= 2;
    ctx.font = `400 ${size}px "Fraunces", Georgia, serif`;
  }
  if (ctx.measureText(name).width > maxWidth) {
    const words = name.split(" ");
    const mid = Math.ceil(words.length / 2);
    const line1 = words.slice(0, mid).join(" ");
    const line2 = words.slice(mid).join(" ").trim();
    const longest = Math.max(ctx.measureText(line1).width, ctx.measureText(line2).width);
    while (longest > maxWidth && size > 24) {
      size -= 2;
      ctx.font = `400 ${size}px "Fraunces", Georgia, serif`;
    }
    ctx.fillText(line1, x, y - size * 0.55);
    ctx.fillText(line2, x, y + size * 0.55);
  } else {
    ctx.fillText(name, x, y);
  }
  return size;
}

function showToast() {
  const t = document.getElementById("toast");
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2500);
}

document.getElementById("downloadBtn").addEventListener("click", async () => {
  const name = currentName || userName.value.trim() || "Sahabat";
  const res = document.getElementById("resolutionText").value.trim() || "Semoga tahun ini membawa kebaikan untukku.";

  const W = 1600,
    H = 900;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, "#0a0a0f");
  grad.addColorStop(0.5, "#14141b");
  grad.addColorStop(1, "#0a0a0f");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.82, H * 0.18, 50, W * 0.82, H * 0.18, 550);
  glow.addColorStop(0, "rgba(212,165,116,0.12)");
  glow.addColorStop(1, "rgba(212,165,116,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(W * 0.1, H * 0.9, 30, W * 0.1, H * 0.9, 450);
  glow2.addColorStop(0, "rgba(120,100,180,0.08)");
  glow2.addColorStop(1, "rgba(120,100,180,0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = `rgba(232,228,217,${Math.random() * 0.5 + 0.15})`;
    ctx.beginPath();
    ctx.arc(Math.random() * W, Math.random() * H, Math.random() * 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(212,165,116,0.35)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = "rgba(212,165,116,0.12)";
  ctx.lineWidth = 1;
  ctx.strokeRect(58, 58, W - 116, H - 116);

  const photoSize = 260;
  const photoX = 260;
  const photoY = H / 2;

  let photoLoaded = false;
  let photoImg = null;
  if (photoURL) {
    try {
      photoImg = await loadImg(photoURL);
      photoLoaded = true;
    } catch (e) {
      photoLoaded = false;
    }
  }

  const photoGlow = ctx.createRadialGradient(photoX, photoY, 40, photoX, photoY, photoSize);
  photoGlow.addColorStop(0, "rgba(212,165,116,0.2)");
  photoGlow.addColorStop(1, "rgba(212,165,116,0)");
  ctx.fillStyle = photoGlow;
  ctx.beginPath();
  ctx.arc(photoX, photoY, photoSize, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.arc(photoX, photoY, photoSize / 2 + 5, 0, Math.PI * 2);
  const borderGrad = ctx.createLinearGradient(photoX - photoSize / 2, photoY - photoSize / 2, photoX + photoSize / 2, photoY + photoSize / 2);
  borderGrad.addColorStop(0, "#d4a574");
  borderGrad.addColorStop(0.5, "#e8e4d9");
  borderGrad.addColorStop(1, "#b8935f");
  ctx.fillStyle = borderGrad;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(photoX, photoY, photoSize / 2, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  if (photoLoaded) {
    const sz = photoSize;
    const ratio = Math.max(sz / photoImg.width, sz / photoImg.height);
    const w = photoImg.width * ratio;
    const h = photoImg.height * ratio;
    ctx.drawImage(photoImg, photoX - w / 2, photoY - h / 2, w, h);
  } else {
    const ph = ctx.createLinearGradient(photoX - photoSize / 2, photoY - photoSize / 2, photoX + photoSize / 2, photoY + photoSize / 2);
    ph.addColorStop(0, "#14141b");
    ph.addColorStop(1, "#0a0a0f");
    ctx.fillStyle = ph;
    ctx.fillRect(photoX - photoSize / 2, photoY - photoSize / 2, photoSize, photoSize);
    ctx.fillStyle = "#d4a574";
    ctx.font = 'bold 90px "Fraunces", Georgia, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(name.charAt(0).toUpperCase(), photoX, photoY);
  }
  ctx.restore();

  const contentX = 500;
  const contentMaxW = W - contentX - 100;
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "#d4a574";
  ctx.font = '600 13px "Inter", sans-serif';
  ctx.fillText("RESOLUSI TAHUN BARU", contentX, 150);

  const yearGrad = ctx.createLinearGradient(contentX, 170, contentX + 260, 260);
  yearGrad.addColorStop(0, "#d4a574");
  yearGrad.addColorStop(0.5, "#e8e4d9");
  yearGrad.addColorStop(1, "#b8935f");
  ctx.fillStyle = yearGrad;
  ctx.font = '300 96px "Fraunces", Georgia, serif';
  ctx.fillText("2027", contentX, 255);

  ctx.fillStyle = "rgba(232,228,217,0.55)";
  ctx.font = 'italic 19px "Fraunces", Georgia, serif';
  ctx.fillText("untuk", contentX, 300);

  ctx.fillStyle = "#e8e4d9";
  drawName(ctx, name, contentX, 360, contentMaxW, 46);

  ctx.strokeStyle = "rgba(212,165,116,0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(contentX, 395);
  ctx.lineTo(contentX + Math.min(460, contentMaxW), 395);
  ctx.stroke();

  ctx.fillStyle = "#d4a574";
  ctx.font = 'italic 17px "Fraunces", Georgia, serif';
  ctx.fillText("Janjiku untuk tahun ini:", contentX, 430);

  ctx.fillStyle = "#e8e4d9";
  ctx.font = '400 21px "Inter", sans-serif';
  const lines = wrapText(ctx, res, contentMaxW);
  let y = 470;
  const lineHeight = 32;
  lines.forEach((l) => {
    ctx.fillText(l, contentX, y);
    y += lineHeight;
  });

  const quoteY = Math.max(y + 28, 690);
  ctx.fillStyle = "rgba(212,165,116,0.75)";
  ctx.font = 'italic 17px "Fraunces", Georgia, serif';
  ctx.fillText('"Setiap langkah kecil adalah kemenangan."', contentX, quoteY);

  ctx.fillStyle = "rgba(232,228,217,0.45)";
  ctx.font = '400 12px "Inter", sans-serif';
  ctx.fillText("Dibuat dengan cinta di pergantian tahun", contentX, H - 80);
  ctx.fillText("31 Desember 2026  →  2027", contentX, H - 60);

  ctx.fillStyle = "rgba(212,165,116,0.6)";
  ctx.font = 'italic 11px "Inter", sans-serif';
  ctx.textAlign = "right";
  ctx.fillText("by creativid: Bachrul Panji G.", W - 80, H - 60);
  ctx.textAlign = "left";

  ctx.save();
  const barX = W - 170,
    barY = H - 95;
  ctx.fillStyle = "rgba(212,165,116,0.45)";
  for (let i = 0; i < 18; i++) {
    const w = i % 3 === 0 ? 2.5 : 1.2;
    ctx.fillRect(barX + i * 7, barY, w, 32);
  }
  ctx.fillStyle = "rgba(232,228,217,0.35)";
  ctx.font = "10px monospace";
  ctx.textAlign = "left";
  ctx.fillText("ID-" + Date.now().toString().slice(-8), barX, barY + 48);
  ctx.restore();

  const link = document.createElement("a");
  link.download = `Pesan-2027-${name.replace(/\s+/g, "-")}.jpg`;
  link.href = canvas.toDataURL("image/jpeg", 0.95);
  link.click();
  showToast();
});

/* ===== Reset ===== */
document.getElementById("resetBtn").addEventListener("click", () => {
  document.getElementById("resolutionText").value = "";
  stopBackgroundMusic();
  landing.classList.remove("hidden");
  scrollToCard(0);
});

setTimeout(updateActive, 100);
