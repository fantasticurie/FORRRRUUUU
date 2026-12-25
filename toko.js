/* TOKO TEMU: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
(() => {
const MIN = 3;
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
  d.innerHTML = `<div class="judul">TASYA<br>MART</div>
    <div class="splash">Edisi kangen!</div>
    <div class="teman">👦🏻 🧸 👧🏻</div>
    <button class="batu">▶ PLAY</button>`;
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    d.innerHTML = `<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Fairuz 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Tasya Mart pakai ◀ ▶.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Bayar ke Kasir Caca, lalu simpan struknya.");
    b.hidden = false;
  };
}

function jalan(d, selesaiJalan) {
  d.innerHTML = `<canvas></canvas><div class="setir"><button class="batu">◀</button><button class="batu">▶</button></div>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d");
  const W = c.width = innerWidth, H = c.height = innerHeight;
  const L = Math.min(W * 0.8, 360), kiri = (W - L) / 2, jalur = i => kiri + L / 6 + i * L / 3;
  let saya = 1, x = jalur(1), waktu = 0, lain = [], jeda = 0, lalu = performance.now(), tiba = false;
  const pindah = n => saya = Math.max(0, Math.min(2, saya + n));
  d.querySelectorAll("button").forEach((b, i) => b.onclick = () => pindah(i ? 1 : -1));
  const tombol = e => { if (e.key === "ArrowLeft") pindah(-1); if (e.key === "ArrowRight") pindah(1); };
  addEventListener("keydown", tombol);
  const emo = (e, px, py, u) => { g.font = u + "px serif"; g.textAlign = "center"; g.fillText(e, px, py); };
  const kotak = (w, px, py, pw, ph) => { g.fillStyle = w; g.fillRect(px, py, pw, ph); };
  function gambar(t) {
    if (!c.isConnected) return;
    const dt = Math.min((t - lalu) / 1000, 0.05);
    lalu = t; waktu += dt; jeda -= dt;
    const geser = tiba ? 0 : (waktu * 320) % 80;
    kotak("#3ddc5a", 0, 0, W, H);
    for (let y = -80; y < H; y += 160) { emo("🌳", kiri / 2, y + geser * 2, 34); emo("🌷", W - kiri / 2, y + 80 + geser * 2, 30); }
    kotak("#4a4a68", kiri, 0, L, H);
    for (let y = -80; y < H; y += 80) { kotak("#ffe600", kiri + L / 3 - 3, y + geser, 6, 40); kotak("#ffe600", kiri + L * 2 / 3 - 3, y + geser, 6, 40); }
    if (!tiba && jeda <= 0) { jeda = 0.9; lain.push({ j: Math.random() * 3 | 0, y: -40, e: ["🚌", "🚕", "🛵", "🚚"][Math.random() * 4 | 0] }); }
    lain.forEach(m => {
      m.y += 230 * dt; emo(m.e, jalur(m.j), m.y, 46);
      if (!m.kena && m.j === saya && Math.abs(m.y - (H - 190)) < 45) { m.kena = 1; bunyi(330, 0.15); bunyi(330, 0.2, "square", 0.2); }
    });
    lain = lain.filter(m => m.y < H + 60);
    x += (jalur(saya) - x) * Math.min(1, dt * 12);
    kotak("#ff3d94", x - 30, H - 230, 60, 90);
    kotak("#9ff3ff", x - 22, H - 215, 44, 24);
    [-36, 26].forEach(px => { kotak("#222", x + px, H - 220, 10, 24); kotak("#222", x + px, H - 172, 10, 24); });
    emo("🧸", x, H - 158, 24);
    g.fillStyle = "#fff"; g.font = "bold 14px Silkscreen, monospace"; g.fillText("Fairuz & Caca", x, H - 120);
    emo(tiba ? "Sampai! 🎉" : "Tasya Mart " + Math.max(0, Math.ceil(12 - waktu) * 50) + " m", W / 2, 34, 20);
    if (waktu > 12 && !tiba) {
      tiba = true; lain = [];
      removeEventListener("keydown", tombol);
      const toko = document.createElement("div");
      toko.className = "kartu";
      toko.innerHTML = `<div class="atap">TASYA MART</div><div style="font-size:54px">🏪🚪🧸</div><p></p><button class="batu">Masuk toko 🔔</button>`;
      d.querySelector(".setir").remove();
      d.append(toko);
      const b = toko.querySelector("button");
      b.onclick = async () => {
        b.remove(); belPintu();
        await ketik(toko.querySelector("p"), "Selamat datang di Tasya Mart! Selamat belanja, Kak Fairuz 💖");
        setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
      };
    }
    requestAnimationFrame(gambar);
  }
  requestAnimationFrame(gambar);
}

function kartuStory(baris) {
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1920;
  const g = c.getContext("2d");
  const latar = g.createLinearGradient(0, 0, 1080, 1920);
  latar.addColorStop(0, "#ff5fa8"); latar.addColorStop(0.5, "#ffb03a"); latar.addColorStop(1, "#37c8ff");
  g.fillStyle = latar; g.fillRect(0, 0, 1080, 1920);
  g.font = "60px serif";
  for (let i = 0; i < 40; i++) g.fillText(["💖", "✨", "🌸", "🧸"][i % 4], (i * 397) % 1040, (i * 211) % 1900 + 40);
  g.fillStyle = "#fffdf5"; g.fillRect(110, 250, 860, 1420);
  g.textAlign = "center"; g.fillStyle = "#e0006c";
  const tulis = (t, y, u) => { g.font = `bold ${u}px Silkscreen, monospace`; g.fillText(t, 540, y, 780); };
  tulis("TASYA MART", 380, 90);
  g.fillStyle = "#2c2825";
  tulis("Fairuz & Caca + Mpui 🧸", 460, 40);
  tulis(new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }), 520, 34);
  tulis("- - - - - - - - - - - - - -", 590, 34);
  baris.forEach((t, i) => tulis(t, 660 + i * 66, 34));
  tulis("- - - - - - - - - - - - - -", 1420, 34);
  tulis("SISA JARAK: 0 KM", 1500, 52);
  g.fillStyle = "#e0006c";
  tulis("LOLOS UJI KANGEN 💘", 1590, 52);
  c.toBlob(async blob => {
    const file = new File([blob], "kenangan-tasya-mart.png", { type: "image/png" });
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
  ["Pelukan Kaleng", "🤗", -5, -10, "Stok satu semester. Buka pelan-pelan."],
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
  <h2>TOKO TEMU 🛒</h2>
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
  document.querySelector(".store-title").textContent = "TASYA MART 🧸";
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
  teks("TASYA MART", 6, 1, 0, 4, -11.8, "#00c46a");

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

  function orang(baju, celana, rambut, x, z) {
    const g = new T.Group();
    const kaki = [-0.18, 0.18].map(px => {
      const p = new T.Group();
      p.position.set(px, 0.7, 0);
      box(0.32, 0.7, 0.35, celana, 0, -0.35, 0, p);
      g.add(p);
      return p;
    });
    box(0.75, 0.8, 0.42, baju, 0, 1.1, 0, g);
    [-0.5, 0.5].forEach(px => box(0.23, 0.75, 0.3, "#e8b48c", px, 1.1, 0, g));
    box(0.7, 0.65, 0.65, "#f0c29c", 0, 1.83, 0, g);
    box(0.76, 0.22, 0.72, rambut, 0, 2.22, 0, g);
    box(0.76, 0.6, 0.15, rambut, 0, 1.9, -0.36, g);
    [-0.16, 0.16].forEach(px => box(0.1, 0.1, 0.05, "#2c2825", px, 1.87, 0.34, g));
    box(0.22, 0.06, 0.05, "#ff2e63", 0, 1.66, 0.34, g);
    g.position.set(x, 0, z);
    scene.add(g);
    return { g, kaki };
  }
  const aku = orang("#2f7bff", "#3b3b55", "#2c2825", 0, 8);
  orang("#ff5fa8", "#d4006a", "#4a2c17", 6.5, 5.7);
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
    const metode = () => {
      const pilih = v => async () => { bayarPakai = v; await ketik(d.firstChild, "Lunas! Makasih udah pulang ke aku 💖"); setTimeout(selesai, 900); };
      tanya("Kasir Caca: Mau bayar pakai apa, Kak?", [
        ["Senyuman 😊", pilih("senyuman 😊")],
        ["Pelukan 🤗", pilih("pelukan 🤗")],
        ["Uang 💵", b => { b.textContent = "Nggak laku 🙅‍♀️"; b.disabled = true; }]
      ]);
    };
    let kabur = 0;
    const tombol = tanya("Kasir Caca: Sebelum bayar… kamu kangen aku nggak?", [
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
