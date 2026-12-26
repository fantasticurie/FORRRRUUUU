/* TOKO TEMU: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
(() => {
const MIN = 3;
const namai = t => t.replace(/TOKO TEMU( • LAB QC)?/g, "NENG’MART").replace(/Fairuz( Azri)?/gi, "Maboiii").replace(/Tasya/gi, "Caca");
const jalanTeks = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = jalanTeks.nextNode());) if (!/SCRIPT|STYLE/.test(n.parentNode.nodeName)) n.nodeValue = namai(n.nodeValue);
document.title = namai(document.title);
let AC;
function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda;
  o.type = tipe; o.frequency.value = f;
  g.gain.setValueAtTime(0.05, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
}
const belPintu = () => [988, 784, 988, 784].forEach((f, i) => bunyi(f, 0.5, "triangle", i * 0.28));
function ketik(el, teksnya) {
  clearInterval(el._i);
  const a = Array.from(teksnya);
  let i = 0;
  el.textContent = "";
  return new Promise(ok => el._i = setInterval(() => {
    if (a[i] && a[i] !== " ") bunyi(520 + Math.random() * 300, 0.04);
    el.textContent += a[i++] || "";
    if (i >= a.length) { clearInterval(el._i); ok(); }
  }, 40));
}

function intro(mulaiBelanja) {
  const d = document.createElement("div");
  d.id = "t-intro";
  document.getElementById("toko").append(d);
  d.innerHTML = `<i class="awan">☁️</i><i class="awan">☁️</i><div class="judul">NENG’<br>MART</div>
    <div class="splash">Edisi kangen!</div>
    <div class="teman">👦🏻 🧸 🧕🏻</div>
    <button class="batu">▶ PLAY</button>`;
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    d.innerHTML = `<i class="awan">☁️</i><i class="awan">☁️</i><i class="awan">☁️</i><div class="dunia">⭐ 🧱 🎁 🧱 ⭐<br>🪙 🪙 🪙</div><div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Maboiii 👦🏻 dan Caca 🧕🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’Mart pakai ◀ ▶.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Bayar ke Kasir Caca, lalu simpan struknya.");
    b.hidden = false;
  };
}

function jalan(d, selesaiJalan) {
  d.innerHTML = `<canvas></canvas><div class="setir"><button class="batu">◀</button><button class="batu">▶</button></div>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d");
  const W = c.width = innerWidth, H = c.height = innerHeight;
  const L = Math.min(W * 0.66, 330), kiri = (W - L) / 2, jalur = i => kiri + L / 6 + i * L / 3;
  let saya = 1, x = jalur(1), waktu = 0, gulir = 0, lain = [], jeda = 0, lalu = performance.now(), tokoY = -160, parkir = false;
  const pindah = n => saya = Math.max(0, Math.min(2, saya + n));
  d.querySelectorAll("button").forEach((b, i) => b.onclick = () => pindah(i ? 1 : -1));
  const tombol = e => { if (e.key === "ArrowLeft") pindah(-1); if (e.key === "ArrowRight") pindah(1); };
  addEventListener("keydown", tombol);
  const tulis = (t, px, py, u, w = "#fff", maks) => { g.font = `bold ${u}px Silkscreen, monospace`; g.textAlign = "center"; g.fillStyle = w; g.fillText(t, px, py, maks); };
  const kotak = (w, px, py, pw, ph) => { g.fillStyle = w; g.fillRect(px, py, pw, ph); };
  const NAMA = ["BAKSO", "ES TEH", "MARTABAK", "SALON", "FOTOCOPY", "BOBA", "SEBLAK", "DISTRO"];
  const WARNA = ["#ff5fa8", "#ff9f1c", "#8b5cf6", "#00b8d9", "#ffcc00", "#00c46a"];
  function gedung(px, py, n) {
    const w = kiri - 8;
    kotak(WARNA[n % 6], px, py, w, 120);
    for (let i = 0; i < 4; i++) kotak("#fff7b0", px + w * (i % 2 ? 0.56 : 0.14), py + 12 + (i > 1) * 30, w * 0.3, 20);
    for (let i = 0; i < 6; i++) kotak(i % 2 ? "#fff" : "#ff2e63", px + i * w / 6, py + 70, w / 6, 14);
    tulis(NAMA[n % 8], px + w / 2, py + 106, 11, "#222", w - 4);
  }
  function gambar(t) {
    if (!c.isConnected) return;
    const dt = Math.min((t - lalu) / 1000, 0.05);
    lalu = t; waktu += dt; jeda -= dt;
    const dekatToko = waktu > 12;
    const laju = parkir ? 0 : dekatToko ? Math.max(0, Math.min(1, (H - 230 - tokoY) / 200)) * 220 + 20 : 260;
    gulir += laju * dt;
    kotak("#43e04f", 0, 0, W, H);
    const awal = Math.floor(gulir / 130);
    for (let i = -1; i < H / 130 + 1; i++) {
      const y = gulir % 130 + i * 130, n = awal - i + 800;
      gedung(2, y, n); gedung(W - kiri + 6, y, n + 3);
    }
    kotak("#e8e4f5", kiri - 8, 0, L + 16, H);
    kotak("#4a4a68", kiri, 0, L, H);
    for (let y = gulir % 80 - 80; y < H; y += 80) [1, 2].forEach(i => kotak("#ffe600", kiri + L * i / 3 - 3, y, 6, 40));
    if (dekatToko) {
      tokoY += laju * dt;
      const tx = W - kiri - 14, tw = kiri + 12;
      kotak("#fff", tx, tokoY, tw, 150);
      kotak("#ff3d94", tx, tokoY, tw, 42);
      tulis("NENG’MART", tx + tw / 2, tokoY + 28, 16, "#fff", tw - 6);
      kotak("#9ff3ff", tx + 8, tokoY + 54, tw - 16, 60);
      tulis("🧸🚪", tx + tw / 2, tokoY + 96, 28);
      tulis("P PARKIR", tx + tw / 2, tokoY + 140, 12, "#2f7bff", tw - 6);
      if (laju <= 40 && !parkir) { parkir = true; saya = 2; removeEventListener("keydown", tombol); d.querySelector(".setir").remove(); setTimeout(turun, 1100); }
    } else if (jeda <= 0) { jeda = 1; lain.push({ j: Math.random() * 3 | 0, y: -40, e: ["🚌", "🚕", "🛵", "🚚"][Math.random() * 4 | 0] }); }
    lain.forEach(m => {
      m.y += (laju - 40) * dt; tulis(m.e, jalur(m.j), m.y, 42);
      if (!m.kena && m.j === saya && Math.abs(m.y - (H - 180)) < 45) { m.kena = 1; bunyi(330, 0.15); bunyi(330, 0.2, "square", 0.2); }
    });
    lain = lain.filter(m => m.y < H + 60);
    const tujuan = parkir ? W - kiri - 22 : jalur(saya);
    x += (tujuan - x) * Math.min(1, dt * (parkir ? 2.5 : 12));
    g.save(); g.translate(x, H - 180); g.rotate(Math.max(-0.4, Math.min(0.4, (tujuan - x) / 90)));
    kotak("#ff3d94", -28, -46, 56, 92); kotak("#9ff3ff", -21, -32, 42, 24);
    [-34, 24].forEach(px => [-36, 14].forEach(py => kotak("#222", px, py, 10, 22)));
    tulis("🧸", 0, 30, 24); g.restore();
    tulis("Maboiii & Caca", x, H - 112, 12, "#fff");
    for (let i = 0; i < 5; i++) { g.globalAlpha = 0.85; tulis("☁️", (waktu * (18 + i * 7) + i * 137) % (W + 100) - 50, 70 + i * H / 6, 44 + i * 5); }
    g.globalAlpha = 1;
    tulis(parkir ? "Parkir dulu… 🅿️" : "Neng’Mart " + Math.max(0, Math.ceil(12 - waktu) * 50) + " m", W / 2, 34, 18, "#d4006a");
    requestAnimationFrame(gambar);
  }
  function turun() {
    const toko = document.createElement("div");
    toko.className = "kartu";
    toko.innerHTML = `<div class="atap">NENG’MART</div><div style="font-size:54px">🏪🚪🧸</div><p></p><button class="batu">Masuk toko 🔔</button>`;
    d.append(toko);
    const b = toko.querySelector("button");
    b.onclick = async () => {
      b.remove(); belPintu();
      await ketik(toko.querySelector("p"), "Selamat datang di Neng’Mart! Selamat belanja, Maboiii 💖");
      setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
    };
  }
  requestAnimationFrame(gambar);
}

function kartuStory(baris) {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1920;
  const g = c.getContext("2d");
  const kotak = (w, x, y, a, b) => { g.fillStyle = w; g.fillRect(x, y, a, b); };
  const tulis = (t, x, y, u, w = "#2c2825", maks = 900) => { g.font = `bold ${u}px Silkscreen, monospace`; g.textAlign = "center"; g.fillStyle = w; g.fillText(t, x, y, maks); };
  const stiker = (x, y, a, b, w, miring, isi) => {
    g.save(); g.translate(x, y); g.rotate(miring);
    kotak("#2c2825", -a / 2 + 12, -b / 2 + 12, a, b); kotak(w, -a / 2, -b / 2, a, b);
    isi(); g.restore();
  };
  const latar = g.createLinearGradient(0, 0, 1080, 1920);
  latar.addColorStop(0, "#ff5fa8"); latar.addColorStop(0.5, "#ffd000"); latar.addColorStop(1, "#22c7ff");
  kotak(latar, 0, 0, 1080, 1920);
  for (let i = 0; i < 70; i++) tulis(["💖", "✨", "🌸", "🧸", "☁️", "⭐"][i % 6], (i * 397) % 1060, (i * 211) % 1900 + 40, 44);
  tulis("NENG’MART", 540, 150, 120, "#fff");
  tulis("★ WRAPPED KANGEN ★", 540, 225, 52, "#d4006a");
  function chibi(x, hijab) {
    if (hijab) { kotak("#ff3d94", x - 105, 290, 210, 250); }
    else { kotak("#2c2825", x - 100, 290, 200, 100); kotak("#2c2825", x - 100, 380, 45, 160); kotak("#2c2825", x + 55, 380, 45, 160); }
    kotak("#f7c9a0", x - 70, 340, 140, 130);
    kotak("#2c2825", x - 42, 385, 20, 24); kotak("#2c2825", x + 22, 385, 20, 24);
    kotak("#ff7f9f", x - 62, 420, 28, 16); kotak("#ff7f9f", x + 34, 420, 28, 16);
    kotak("#d4006a", x - 20, 438, 40, 12);
    if (!hijab) { kotak("#2c2825", x - 70, 335, 140, 30); kotak("#2f7bff", x - 80, 480, 160, 70); }
    tulis(hijab ? "CACA" : "MABOIII", x, 595, 40, "#fff");
  }
  chibi(320, false); chibi(760, true); tulis("💞", 540, 440, 100);
  stiker(540, 920, 880, 560, "#fffef8", -0.015, () => {
    tulis("🛍️ ISI TAS KITA", 0, -225, 48, "#d4006a");
    baris.forEach((t, i) => tulis(t, 0, -160 + i * 42, 28, "#2c2825", 830));
  });
  [["482x", "udah makan?", "#b8ecff"], ["99x", "VC nge-lag", "#fff7b0"], ["0 KM", "jarak kita", "#ffc2e0"]].forEach(([a, b, w], i) =>
    stiker(230 + i * 310, 1350, 280, 180, w, (i - 1) * 0.06, () => { tulis(a, 0, 0, 62, "#d4006a", 260); tulis(b, 0, 55, 28, "#2c2825", 260); }));
  stiker(540, 1590, 860, 190, "#d8c2ff", 0.02, () => { tulis("🏆 PENGHARGAAN HARI INI", 0, -30, 38); tulis("Cowok Mulet Terganteng se-Neng’Mart", 0, 40, 36, "#d4006a", 820); });
  tulis("Disaksikan Mpui 🧸 • " + new Date().toLocaleDateString("id-ID"), 540, 1780, 36, "#fff");
  tulis("jajan martabak lagi kapan? 🥟", 540, 1850, 36, "#d4006a");
  c.toBlob(async blob => {
    const file = new File([blob], "kenangan-nengmart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); }
      catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
  });
}

// [nama, emoji, x, z, pesan saat diambil]
const BARANG = [
  ["Cokelat Kangen", "🍫", -5, -4, "Manisnya buat nebus chat yang telat dibales."],
  ["Kopi Anti Ngantuk", "☕", -5, 1, "Buat VC sampai malam."],
  ["Mie Tanggal Tua", "🍜", 0, -4, "Romantis itu makan mie berdua."],
  ["Es Krim Baikan", "🍦", 0, 1, "Berlaku kalau ada yang ngambek."],
  ["Susu Semangat", "🥛", 5, -4, "Biar kuat kuliah lagi."],
  ["Bunga Kotak", "🌷", 5, 1, "Nggak bakal layu, kan pixel."],
  ["Martabak Telur", "🥟", -5, -10, "Masih anget. Bagi dua ya!"],
  ["Tiket Nge-date", "🎟️", 4, -10, "Tanggalnya kamu yang pilih."]
];
const troli = [];
let rahasia = false, bayarPakai = "";

const css = document.createElement("style");
css.textContent = `
#toko{position:fixed;inset:0;z-index:500;background:#9fd8ef;font-family:Silkscreen,monospace;color:#2c2825;touch-action:none;user-select:none;-webkit-user-select:none}
#toko canvas{display:block}
.t-box{position:absolute;background:#fcf9f2;border:3px solid #2c2825;box-shadow:4px 4px 0 #5e3f21;padding:8px 10px;font-size:11px;line-height:1.5}
#t-info{top:10px;left:10px;right:10px;max-width:420px}
#t-msg{left:10px;right:10px;bottom:190px;max-width:420px;margin:auto;text-align:center}
#toko button{font-family:inherit;background:#fcf9f2;border:3px solid #2c2825;box-shadow:3px 3px 0 #2c2825;color:#2c2825;cursor:pointer;touch-action:none}
#t-pad{position:absolute;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(3,54px);grid-auto-rows:54px;gap:6px}
#t-pad button{font-size:20px}
#t-act{position:absolute;right:14px;bottom:calc(40px + env(safe-area-inset-bottom));width:110px;height:80px;font-size:13px}
#toko #t-act{background:#34c77b}
#toko #t-act:disabled{background:#d6d5cd;cursor:default}
#t-start{inset:0;margin:auto;width:min(330px,88vw);height:max-content;text-align:center;padding:18px}
#t-tanya{left:0;right:0;top:25%;margin:auto;width:min(330px,88vw);height:230px;text-align:center;padding:16px;font-size:13px}
#toko #t-tanya button{padding:10px 12px;margin:6px;transition:transform .15s}
#t-start{display:none}
#t-intro{position:absolute;inset:0;z-index:20;overflow:auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;background:linear-gradient(#35c6ff 0 68%,#43e04f 68% 76%,#b5652b 76%)}
#t-intro canvas{position:absolute;inset:0}
.judul{font-size:clamp(52px,17vw,100px);font-weight:700;line-height:1;color:#ffef3d;text-shadow:0 4px 0 #ff3d94,0 8px 0 #d4006a,0 12px 0 #2c2825}
.splash{color:#fff;font-size:18px;text-shadow:2px 2px #d4006a;transform:rotate(-8deg);animation:denyut .6s infinite alternate}
@keyframes denyut{to{scale:1.15}}
.awan{position:absolute;left:-90px;top:6%;font-size:74px;font-style:normal;animation:terbang 11s linear infinite}
.awan:nth-of-type(2){top:22%;font-size:52px;animation-duration:8s;animation-delay:-4s}
.awan:nth-of-type(3){top:76%;animation-duration:14s;animation-delay:-9s}
@keyframes terbang{to{left:110%}}
.dunia{position:relative;font-size:28px;text-align:center;animation:denyut .7s infinite alternate}
.teman{font-size:56px}
#toko .batu{font-size:20px;padding:12px 26px;background:#ff5fa8;color:#fff;text-shadow:2px 2px #2c2825}
.kartu{position:relative;width:min(350px,90vw);background:#fff;border:4px solid #2c2825;box-shadow:6px 6px 0 #d4006a;padding:14px;font-size:13px;line-height:1.6}
.kartu p{white-space:pre-line;text-align:left;min-height:3em}
.atap{background:#ff3d94;color:#fff;font-size:28px;padding:10px}
.setir{position:absolute;bottom:14px;left:14px;right:14px;display:flex;justify-content:space-between}
#toko #t-tanya{border-radius:48px;border-width:4px;height:250px;box-shadow:0 8px 0 #ff5fa8}
#t-tanya::after{content:"";position:absolute;bottom:-26px;left:60%;border:12px solid transparent;border-top-color:#2c2825}
#toko #t-go{padding:12px 18px;background:#34c77b;margin-top:8px}`;
document.head.append(css);

const root = document.createElement("div");
root.id = "toko";
root.innerHTML = `
<div class="t-box" id="t-info"></div>
<div class="t-box" id="t-msg">Dekati barang, lalu tekan Ambil.</div>
<div id="t-pad">
  <span></span><button data-k="maju" aria-label="Maju">▲</button><span></span>
  <button data-k="kiri" aria-label="Belok kiri">◀</button><button data-k="mundur" aria-label="Mundur">▼</button><button data-k="kanan" aria-label="Belok kanan">▶</button>
</div>
<button id="t-act" disabled>Ambil</button>
<div class="t-box" id="t-start">
  <h2>NENG’MART 🛒</h2>
  <p>Selamat datang, pelanggan paling ditunggu! Pilih minimal ${MIN} barang, lalu bayar di kasir. Katanya ada hati emas tersembunyi…</p>
  <button id="t-go">Mulai belanja</button>
</div>`;
document.body.append(root);
document.body.style.overflow = "hidden";
const $ = id => document.getElementById(id);
const info = () => $("t-info").textContent =
  `🛍️ ${troli.length} barang ${troli.map(b => b[1]).join("")}${rahasia ? "💛" : ""} | ${troli.length < MIN ? "ambil " + (MIN - troli.length) + " lagi" : "ke KASIR yuk!"}`;
const say = t => ketik($("t-msg"), t);
info();

function selesai() {
  const list = document.querySelector(".items-list");
  const last = list.lastElementChild;
  const baris = troli.map(b => "1x " + b[0] + " " + b[1]);
  if (rahasia) baris.push("1x Hati Emas (cuma buat kamu) 💛");
  baris.push("Dibayar pakai " + bayarPakai);
  baris.forEach(t => {
    const row = document.createElement("div");
    row.className = "item-row";
    row.innerHTML = `<span class="item-name">${t}</span><span class="item-dots"></span><span class="item-status">LUNAS</span>`;
    list.insertBefore(row, last);
  });
  // rapikan catatan teknis supaya tidak terlihat oleh penerima
  document.querySelectorAll(".micro-note").forEach(e => e.remove());
  const prev = document.querySelector(".preview-controls");
  if (prev) prev.innerHTML = `<button class="ctrl-btn" onclick="location.reload()">Belanja lagi</button>`;
  root.remove();
  document.body.style.overflow = "";
  scrollTo(0, 0);
  const gaya = document.createElement("style");
  gaya.textContent = `:root{--bg-meadow:#ffd1e8;--paper-cream:#fffef8;--paper-alt:#fff0f7;--emerald:#00a85a;--emerald-bright:#19f08a;--redstone:#ff1f6b;--wood-main:#ff5fa8;--wood-light:#ffa3cc;--wood-dark:#c2005f;--stone-main:#6fd6ff;--stone-light:#b8ecff;--stone-dark:#229fd6;--gold:#ffd500;--shadow-pixel:#ff8cc4}`;
  document.head.append(gaya);
  document.querySelector(".store-title").textContent = "NENG’MART 🧸";
  const simpan = document.createElement("button");
  simpan.className = "ctrl-btn";
  simpan.textContent = "📸 Simpan kenangan buat story";
  simpan.style.cssText = "margin-bottom:14px;background:#ff3d94;color:#fff;font-size:12px";
  simpan.onclick = () => kartuStory(baris);
  document.querySelector(".page-wrap").prepend(simpan);
  runPrintAnimation();
  hujan();
}

// hujan hati dan kucing waktu struk keluar
function hujan() {
  for (let i = 0; i < 45; i++) {
    const e = document.createElement("span");
    e.textContent = ["💖", "💗", "🌸", "🧸", "✨"][i % 5];
    e.style.cssText = `position:fixed;top:-40px;left:${Math.random() * 95}vw;font-size:${16 + Math.random() * 18}px;pointer-events:none;z-index:600`;
    document.body.append(e);
    e.animate([{ transform: "none" }, { transform: `translateY(${innerHeight + 80}px) rotate(${Math.random() * 360}deg)` }],
      { duration: 2500 + Math.random() * 2500, delay: Math.random() * 1500, fill: "backwards" }).onfinish = () => e.remove();
  }
}

if (!window.THREE) {
  const s = document.createElement("script");
  s.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
  s.onload = mulai;
  s.onerror = () => { root.remove(); document.body.style.overflow = ""; };
  document.head.append(s);
} else mulai();

function mulai() {
  const T = THREE;
  const scene = new T.Scene();
  scene.background = new T.Color("#35c6ff");
  const cam = new T.PerspectiveCamera(60, 1, 0.1, 100);
  const ren = new T.WebGLRenderer();
  ren.setPixelRatio(Math.min(devicePixelRatio, 2));
  root.prepend(ren.domElement);
  const ukuran = () => {
    ren.setSize(innerWidth, innerHeight);
    cam.aspect = innerWidth / innerHeight;
    cam.fov = cam.aspect < 1 ? 75 : 55;
    cam.updateProjectionMatrix();
  };
  addEventListener("resize", ukuran);
  ukuran();
  scene.add(new T.HemisphereLight(0xffffff, 0x8b6239, 0.95));
  const sun = new T.DirectionalLight(0xffffff, 0.35);
  sun.position.set(5, 10, 7);
  scene.add(sun);

  const solid = [];
  const mat = c => new T.MeshLambertMaterial({ color: c });
  function box(w, h, d, c, x, y, z, parent = scene) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function teks(isi, w, h, x, y, z, bg = "") {
    const c = document.createElement("canvas");
    c.width = w * 128; c.height = h * 128;
    const g = c.getContext("2d");
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `bold ${c.height * 0.65}px Silkscreen, monospace`;
    g.fillText(isi, c.width / 2, c.height / 2, c.width * 0.95);
    const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c) }));
    s.scale.set(w, h, 1);
    s.position.set(x, y, z);
    scene.add(s);
    return s;
  }
  const halang = (x, z, w, d) => solid.push([x, z, w / 2 + 0.45, d / 2 + 0.45]);

  // lantai kotak-kotak
  for (let x = -10; x < 10; x += 2)
    for (let z = -12; z < 12; z += 2)
      box(2, 0.2, 2, (x + z) / 2 % 2 ? "#fff7b0" : "#ffb3d9", x + 1, -0.1, z + 1);
  // dinding: hanya terlihat dari dalam
  [[0, -12, 20, 0], [0, 12, 20, Math.PI], [-10, 0, 24, Math.PI / 2], [10, 0, 24, -Math.PI / 2]].forEach(([x, z, w, r]) => {
    const p = new T.Mesh(new T.PlaneGeometry(w, 4), mat("#b58cff"));
    p.position.set(x, 2, z);
    p.rotation.y = r;
    scene.add(p);
  });
  teks("NENG’MART", 6, 1, 0, 4, -11.8, "#00c46a");

  // bingkai tentang kita
  [["Maboiii ♥ Caca", -6, -11.9, 0], ["LDR tamat: 0 KM", 6, -11.9, 0], ["Udah makan belum?", -9.9, -5, 1], ["VC nge-lag 📶", -9.9, 4, 1], ["Date martabak 🥟", 9.9, -5, -1], ["Kangen level max 🥺", 9.9, 3, -1]].forEach(([t, x, z, r], i) => {
    const cv = document.createElement("canvas");
    cv.width = 384; cv.height = 256;
    const g = cv.getContext("2d");
    g.fillStyle = ["#ff3d94", "#ffcc00", "#00c46a"][i % 3]; g.fillRect(0, 0, 384, 256);
    g.fillStyle = "#fffef8"; g.fillRect(20, 20, 344, 216);
    g.textAlign = "center"; g.fillStyle = "#d4006a";
    g.font = "90px serif"; g.fillText(["💑", "✈️", "🍚", "📱", "🥟", "🧸"][i], 192, 135);
    g.font = "bold 30px Silkscreen, monospace"; g.fillText(t, 192, 205, 320);
    const p = new T.Mesh(new T.PlaneGeometry(3, 2), new T.MeshBasicMaterial({ map: new T.CanvasTexture(cv) }));
    p.position.set(x, 2.1, z); p.rotation.y = r * Math.PI / 2;
    scene.add(p);
  });

  // rak
  const warna = ["#ff2e63", "#ffe600", "#00c46a", "#2f7bff"];
  [["CAMILAN", -5], ["DAPUR", 0], ["SEGAR", 5]].forEach(([nama, x]) => {
    box(1.4, 1.3, 7.5, "#ff9f1c", x, 0.65, -1.5);
    halang(x, -1.5, 1.4, 7.5);
    for (let i = 0; i < 14; i++)
      [-0.75, 0.75].forEach((s, j) => box(0.2, 0.4, 0.35, warna[(i + j) % 4], x + s, 0.9, -4.9 + i * 0.52));
    teks(nama, 2.2, 0.55, x, 3, 2.3, "#d4006a");
  });

  const items = BARANG.map(b => {
    const [, emoji, x, z] = b;
    if (z === -10) { box(1.8, 1.2, 1, "#ff9f1c", x, 0.6, z); halang(x, z, 1.8, 1); }
    return { b, x, z, obj: teks(emoji, 1, 1, x, 2, z) };
  });
  const hati = { x: -8.8, z: -10.8, obj: teks("💛", 0.8, 0.8, -8.8, 0.8, -10.8) };
  box(1, 2, 0.6, "#d4006a", -8.8, 1, -9.6); halang(-8.8, -9.6, 1, 0.6);

  function orang(baju, celana, x, z, hijab, nama) {
    const g = new T.Group(), R = "#2c1d14", H = "#ff5fa8";
    const kaki = [-0.18, 0.18].map(px => {
      const p = new T.Group();
      p.position.set(px, 0.7, 0);
      box(0.32, 0.7, 0.35, celana, 0, -0.35, 0, p);
      g.add(p);
      return p;
    });
    box(0.75, 0.8, 0.42, baju, 0, 1.1, 0, g);
    [-0.5, 0.5].forEach(px => box(0.23, 0.75, 0.3, baju, px, 1.1, 0, g));
    box(0.74, 0.68, 0.66, "#f7c9a0", 0, 1.84, 0, g);
    [-0.18, 0.18].forEach(px => {
      box(0.12, 0.15, 0.04, "#2c2825", px, 1.88, 0.34, g);
      box(0.04, 0.05, 0.02, "#ffffff", px + 0.03, 1.92, 0.37, g);
      box(0.13, 0.08, 0.03, "#ff7f9f", px * 1.45, 1.74, 0.34, g);
    });
    box(0.2, 0.06, 0.04, "#d4006a", 0, 1.67, 0.34, g);
    if (hijab) {
      box(0.9, 0.22, 0.8, H, 0, 2.26, 0, g);
      [-0.43, 0.43].forEach(px => box(0.14, 0.75, 0.76, H, px, 1.83, -0.02, g));
      box(0.9, 0.85, 0.16, H, 0, 1.82, -0.37, g);
      box(0.92, 0.26, 0.72, H, 0, 1.45, 0.02, g);
    } else {
      box(0.82, 0.24, 0.74, R, 0, 2.25, 0, g);
      box(0.5, 0.14, 0.5, R, 0.08, 2.42, 0.05, g);
      box(0.45, 0.14, 0.08, R, -0.14, 2.12, 0.36, g);
      [-0.4, 0.4].forEach(px => box(0.1, 0.35, 0.5, R, px, 2, -0.1, g));
      box(0.72, 0.85, 0.18, R, 0, 1.75, -0.4, g);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    g.add(teks(nama, 1.5, 0.38, 0, 2.85, 0, "#d4006a"));
    return { g, kaki };
  }
  const aku = orang("#2f7bff", "#3b3b55", 0, 8, false, "Maboiii");
  orang("#8b5cf6", "#d4006a", 6.5, 5.7, true, "Caca");
  box(3.2, 1.1, 1.1, "#00c46a", 6.5, 0.55, 7); halang(6.5, 7, 3.2, 1.1);
  teks("KASIR CACA ♥", 3.2, 0.6, 6.5, 3.2, 6.2, "#ff2e63");

  const tekan = {};
  root.querySelectorAll("#t-pad button").forEach(btn => {
    const k = btn.dataset.k;
    btn.onpointerdown = e => { btn.setPointerCapture(e.pointerId); tekan[k] = true; };
    btn.onpointerup = btn.onpointercancel = btn.onlostpointercapture = () => tekan[k] = false;
  });
  const KEY = { ArrowUp: "maju", ArrowDown: "mundur", ArrowLeft: "kiri", ArrowRight: "kanan", w: "maju", s: "mundur", a: "kiri", d: "kanan" };
  let main = false, dekat = null;
  const key = v => e => {
    if (!root.isConnected) return;
    if (KEY[e.key]) { tekan[KEY[e.key]] = v; e.preventDefault(); }
    if (v && !e.repeat && (e.key === "e" || e.key === " ")) { e.preventDefault(); $("t-act").click(); }
  };
  addEventListener("keydown", key(true));
  addEventListener("keyup", key(false));
  $("t-go").onclick = () => { main = true; $("t-start").remove(); };

  $("t-act").onclick = () => {
    if (!main || !dekat) return;
    if (dekat === "kasir") return bayar();
    if (dekat === hati) { rahasia = true; say("Kamu nemu hati emasnya! Jagain ya 💛"); }
    else { troli.push(dekat.b); say(dekat.b[4]); const isi = teks(dekat.b[1], 0.4, 0.4, 0.85 + (troli.length % 3 - 1) * 0.18, 0.95 + Math.floor((troli.length - 1) / 3) * 0.3, 0.1);
      aku.g.add(isi); bunyi(880, 0.1); bunyi(1320, 0.15, "square", 0.1); }
    ledakan(dekat.x, dekat.z);
    dekat.obj.visible = false;
    info();
  };

  // Mpui si beruang merah
  const kucing = new T.Group(), M = "#e8203a", P = "#ffd9b0";
  box(0.65, 0.65, 0.5, M, 0, 0.55, 0, kucing);
  box(0.75, 0.65, 0.55, M, 0, 1.18, 0.05, kucing);
  box(0.35, 0.25, 0.1, P, 0, 1.05, 0.36, kucing);
  box(0.12, 0.08, 0.05, "#2c2825", 0, 1.12, 0.43, kucing);
  [-0.28, 0.28].forEach(x => {
    box(0.22, 0.22, 0.15, M, x, 1.58, 0.05, kucing);
    box(0.09, 0.11, 0.05, "#2c2825", x * 0.65, 1.3, 0.34, kucing);
    box(0.24, 0.25, 0.3, M, x * 0.8, 0.12, 0.05, kucing);
    box(0.18, 0.45, 0.22, M, x * 1.55, 0.6, 0, kucing);
  });
  const ekor = box(0.2, 0.2, 0.15, M, 0, 0.45, -0.32, kucing);
  kucing.position.set(1.5, 0, 9);
  scene.add(kucing);
  const meong = teks("Mpui! ♥", 1.8, 0.45, 0, 1.6, 0, "#ff5fa8");

  const hatiTerbang = [];
  box(0.5, 0.5, 0.35, "#ff3d94", 0.85, 0.6, 0.1, aku.g);
  box(0.3, 0.06, 0.06, "#2c2825", 0.72, 0.95, 0.1, aku.g);
  function ledakan(x, z) {
    for (let i = 0; i < 10; i++) {
      const o = teks("💗", 0.4, 0.4, x, 1.8, z);
      hatiTerbang.push({ o, vx: Math.random() * 3 - 1.5, vy: 1 + Math.random() * 2, vz: Math.random() * 3 - 1.5, umur: 1 });
    }
  }

  // kuis di kasir sebelum struk keluar
  function bayar() {
    main = false;
    Object.keys(tekan).forEach(k => tekan[k] = false);
    const d = document.createElement("div");
    d.className = "t-box";
    d.id = "t-tanya";
    root.append(d);
    const tanya = (soal, pilihan) => {
      d.innerHTML = "<p></p>"; ketik(d.firstChild, soal);
      pilihan.forEach(([label, aksi]) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => aksi(b);
        d.append(b);
      });
      return d.querySelectorAll("button");
    };
    const ngobrol = (daftar, lanjut) => {
      if (!daftar.length) return lanjut();
      const [siapa, kata] = daftar[0];
      tanya((siapa ? "👦🏻 Maboiii: " : "🧕🏻 Caca: ") + kata, [["Lanjut ▶", () => ngobrol(daftar.slice(1), lanjut)]]);
    };
    const metode = () => ngobrol([
      [1, "Kangen banget lah. Makanya aku ke sini."],
      [0, "Hmm, bisa aja. Muletnya makin ganteng ya."],
      [1, "Kamu juga cantik. Ini totalnya berapa, Neng?"],
      [0, "Di sini nggak terima uang. Mau bayar pakai apa?"]
    ], () => {
      const bayarin = (v, balas) => () => { bayarPakai = v; ngobrol(balas, selesai); };
      tanya("👦🏻 Maboiii: Aku bayar pakai…", [
        ["Post foto kita di story 📸", bayarin("post foto di story 📸", [[1, "Aku post foto kita di story deh."], [0, "Pilih foto yang aku cantik ya!"], [1, "Semuanya cantik."]])],
        ["Traktir martabak telur 🥟", bayarin("traktir martabak telur 🥟", [[1, "Aku jajanin martabak telur."], [0, "Yang spesial, dua telur!"], [1, "Siap, Neng."]])]
      ]);
    });
    let kabur = 0;
    const tombol = tanya("🧕🏻 Caca: Eh Maboiii! Sebelum bayar… kamu kangen aku nggak?", [
      ["Kangen banget 🥺", metode],
      ["Nggak", b => b.textContent = "Bohong 😤"]
    ]);
    const lari = () => {
      if (kabur >= 5) { tombol[1].textContent = "Iya deh, kangen"; tombol[1].style.transform = ""; tombol[1].onclick = metode; return; }
      kabur++;
      tombol[1].style.transform = `translate(${kabur % 2 ? -90 : 60}px, ${kabur % 3 * 28}px)`;
    };
    tombol[1].onpointerenter = tombol[1].onpointerdown = lari;
  }

  intro(() => { $("t-go").click(); say("Dekati barang, lalu tekan Ambil."); });

  let arah = Math.PI, lalu = performance.now();
  const pos = aku.g.position, camPos = new T.Vector3(0, 6, 14);
  const bebas = (x, z) => Math.abs(x) < 9.4 && Math.abs(z) < 11.4 &&
    !solid.some(([sx, sz, w, d]) => Math.abs(x - sx) < w && Math.abs(z - sz) < d);

  function loop(t) {
    if (!root.isConnected) return ren.dispose();
    requestAnimationFrame(loop);
    const dt = Math.min((t - lalu) / 1000, 0.05);
    lalu = t;
    let jalan = 0;
    if (main) {
      arah += ((tekan.kiri ? 1 : 0) - (tekan.kanan ? 1 : 0)) * 2.4 * dt;
      jalan = (tekan.maju ? 1 : 0) - (tekan.mundur ? 1 : 0);
    }
    const nx = pos.x + Math.sin(arah) * jalan * 4.5 * dt;
    const nz = pos.z + Math.cos(arah) * jalan * 4.5 * dt;
    if (bebas(nx, pos.z)) pos.x = nx;
    if (bebas(pos.x, nz)) pos.z = nz;
    aku.g.rotation.y = arah;
    aku.kaki.forEach((k, i) => k.rotation.x = jalan ? Math.sin(t / 90) * (i ? 0.6 : -0.6) : 0);
    camPos.lerp(new T.Vector3(pos.x - Math.sin(arah) * 5, 5, pos.z - Math.cos(arah) * 5), Math.min(1, dt * 5));
    cam.position.copy(camPos);
    cam.lookAt(pos.x, 1.5, pos.z);

    // kucing mengejar, barang melayang di atas kepala
    const dx = pos.x - kucing.position.x, dz = pos.z - kucing.position.z, j = Math.hypot(dx, dz);
    if (j > 1.6) {
      kucing.position.x += dx * dt * 1.8;
      kucing.position.z += dz * dt * 1.8;
      kucing.rotation.y = Math.atan2(dx, dz);
    }
    ekor.rotation.z = Math.sin(t / 250) * 0.4;
    meong.position.set(kucing.position.x, 1.6, kucing.position.z);
    meong.visible = t % 7000 < 1500;
    for (let i = hatiTerbang.length - 1; i >= 0; i--) {
      const h = hatiTerbang[i];
      h.umur -= dt;
      h.o.position.x += h.vx * dt;
      h.o.position.y += h.vy * dt;
      h.o.position.z += h.vz * dt;
      h.o.material.opacity = Math.max(0, h.umur);
      if (h.umur <= 0) { scene.remove(h.o); hatiTerbang.splice(i, 1); }
    }

    const jarak = o => Math.hypot(pos.x - o.x, pos.z - o.z);
    dekat = [...items, hati].filter(o => o.obj.visible && jarak(o) < 2.3).sort((a, b) => jarak(a) - jarak(b))[0] || null;
    if (!dekat && jarak({ x: 6.5, z: 7 }) < 2.8 && troli.length >= MIN) dekat = "kasir";
    const act = $("t-act");
    act.disabled = !main || !dekat;
    act.textContent = dekat === "kasir" ? "Bayar 💳" : dekat ? "Ambil " + (dekat === hati ? "💛" : dekat.b[1]) : "Ambil";
    items.forEach((o, i) => o.obj.position.y = 2 + Math.sin(t / 350 + i) * 0.12);
    ren.render(scene, cam);
  }
  requestAnimationFrame(loop);
}
})();

}
})();
