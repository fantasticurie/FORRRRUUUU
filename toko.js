/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
(() => {
const MIN = 3;
let AC;
let senyap;
function wavSenyap() {
  const b = new DataView(new ArrayBuffer(8044)), t = (o, v) => [...v].forEach((ch, i) => b.setUint8(o + i, ch.charCodeAt(0)));
  t(0, "RIFF"); b.setUint32(4, 8036, true); t(8, "WAVEfmt "); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true);
  b.setUint32(24, 8000, true); b.setUint32(28, 8000, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); t(36, "data"); b.setUint32(40, 8000, true);
  for (let i = 44; i < 8044; i++) b.setUint8(i, 128);
  return URL.createObjectURL(new Blob([b], { type: "audio/wav" }));
}
let hening;
function buatHening() {
  const n = 4000, b = new Uint8Array(44 + n).fill(128), v = new DataView(b.buffer);
  const t = (o, x) => [...x].forEach((c, i) => b[o + i] = c.charCodeAt(0));
  t(0, "RIFF"); v.setUint32(4, 36 + n, true); t(8, "WAVEfmt "); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, "data"); v.setUint32(40, n, true);
  const a = new Audio(URL.createObjectURL(new Blob([b], { type: "audio/wav" })));
  a.loop = true; a.setAttribute("playsinline", ""); return a;
}
function bukaSuara() {
  try {
    if (!senyap) { senyap = new Audio(wavSenyap()); senyap.loop = true; senyap.setAttribute("playsinline", ""); }
    if (senyap.paused) senyap.play().catch(() => {});
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== "running") AC.resume();
    hening = hening || buatHening();
    if (hening.paused) hening.play().catch(() => {});
    if (typeof SoundEngine !== "undefined" && SoundEngine.enabled) SoundEngine.ensureContext();
  } catch (e) {}
}
@@ -16,7 +36,7 @@ function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda;
  o.type = tipe; o.frequency.value = f;
  g.gain.setValueAtTime(0.18, t);
  g.gain.setValueAtTime(0.3, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
@@ -34,7 +54,7 @@ function ketik(el, teksnya) {
  }, 40));
}

let dipungut = 0, strip = null, topping = "";
let dipungut = 0, strip = null, topping = "", skorAdu = null;
const P = {k:"#2a1a3e",r:"#ff3b3b",p:"#ff8fb3",s:"#ffd0aa",h:"#3b2216",b:"#2f6bff",y:"#ffd60a",w:"#fff",o:"#9b5cff",q:"#ff5fa8"};
function sprite(rows) {
  const c = document.createElement("canvas"); c.width = rows[0].length * 8; c.height = rows.length * 8;
@@ -65,6 +85,15 @@ function intro(mulaiBelanja) {
    <div class="splash">Edisi kangen!</div>
    <div class="teman">${gambarSprite("fai",80)} ${gambarSprite("mpui",96)} ${gambarSprite("caca",80)}</div>
    <button class="batu">▶ PLAY</button>`;
  const tes = document.createElement("button");
  tes.textContent = "🔊 Tes suara";
  tes.onclick = () => { bukaSuara(); belPintu(); };
  d.append(tes);
  const izin = document.createElement("div");
  izin.id = "izin";
  izin.innerHTML = `<div class="kartu"><h3>🔊 Izinkan suara?</h3><p>Neng’mart lebih seru kalau bunyi. Naikkan volume HP dulu, ya.</p><button class="batu">Nyalakan suara</button></div>`;
  d.append(izin);
  izin.querySelector("button").onclick = () => { bukaSuara(); belPintu(); setTimeout(() => izin.remove(), 900); };
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
@@ -157,74 +186,39 @@ const STIKER = {
};
function photobooth(beres) {
  const d = document.createElement("div"); d.id = "booth"; root.append(d);
  d.innerHTML = `<div class="atap">PHOTOBOOTH</div><p>Pose 1 dari 2: senyum paling ganteng dan cantik</p><canvas width="480" height="360"></canvas><div class="f"></div><div class="s"></div><div class="a"></div><small>Pilih stiker, lalu ketuk foto untuk menempel.</small>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d", { willReadFrequently: true });
  const p = d.querySelector("p"), video = document.createElement("video");
  let filter = 0, pilih = "hati", tempel = [], hasil = [], gambar = null, alur = null, sibuk = false, hidup = true;
  const tombol = (w, t, fn) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => { bunyi(660, 0.08); fn(b); }; d.querySelector(w).append(b); return b; };
  const FILTER = [
    ["Asli", (r, g, b) => [r, g, b]],
    ["Permen", (r, g, b) => [r * 1.12 + 18, g, b * 1.1 + 16]],
    ["Senja", (r, g, b) => [r * 1.2 + 10, g * 1.02, b * 0.75]],
    ["Jadul", (r, g, b) => { const v = r * 0.3 + g * 0.6 + b * 0.1; return [v + 35, v + 15, v - 15]; }],
    ["Hitam putih", (r, g, b) => { const v = (r * 0.3 + g * 0.6 + b * 0.1 - 128) * 1.2 + 135; return [v, v, v]; }],
    ["Langit", (r, g, b) => [r * 0.85, g * 1.05 + 8, b * 1.2 + 20]]
  ];
  FILTER.forEach(([n], i) => tombol(".f", n, () => filter = i));
  Object.keys(STIKER).forEach(n => tombol(".s", "", () => pilih = n).append(Object.assign(new Image(), { src: STIKER[n].toDataURL(), height: 24, alt: n })));
  tombol(".s", "Hapus", () => tempel = []);
  c.onclick = e => { const r = c.getBoundingClientRect(); tempel.push([pilih, (e.clientX - r.left) * 480 / r.width, (e.clientY - r.top) * 360 / r.height]); bunyi(990, 0.1); };
  d.innerHTML = `<div class="atap">PHOTOBOOTH</div><p>Pose 1 dari 2: senyum paling ganteng dan cantik</p><canvas width="480" height="360"></canvas><div class="a"></div>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d"), p = d.querySelector("p"), video = document.createElement("video");
  let hasil = [], gambar = null, alur = null, sibuk = false, hidup = true;
  const matikan = () => { hidup = false; if (alur) alur.getTracks().forEach(t => t.stop()); };
  function lukis() {
    if (!hidup) return;
    const src = gambar || video, w = src.videoWidth || src.width, h = src.videoHeight || src.height;
    g.imageSmoothingEnabled = true;
    g.fillStyle = "#ffb3c7"; g.fillRect(0, 0, 480, 360);
    if (w && h) {
      const k = Math.max(480 / w, 360 / h);
      g.save(); if (!gambar) { g.translate(480, 0); g.scale(-1, 1); }
      g.drawImage(src, 240 - w * k / 2, 180 - h * k / 2, w * k, h * k); g.restore();
      const im = g.getImageData(0, 0, 480, 360), px = im.data, ubah = FILTER[filter][1];
      for (let i = 0; i < px.length; i += 4) { const [r, gg, b] = ubah(px[i], px[i + 1], px[i + 2]); px[i] = r; px[i + 1] = gg; px[i + 2] = b; }
      g.putImageData(im, 0, 0);
    }
    g.imageSmoothingEnabled = false;
    tempel.forEach(([n, x, y]) => { const t = STIKER[n], lebar = n === "kacamata" ? 130 : 80, tinggi = lebar * t.height / t.width; g.drawImage(t, x - lebar / 2, y - tinggi / 2, lebar, tinggi); });
    [[18, 20], [440, 30], [26, 318], [434, 310]].forEach(([x, y], i) => g.drawImage(STIKER[i % 2 ? "bintang" : "hati"], x, y + Math.sin(performance.now() / 250 + i) * 6, 26, 24));
    requestAnimationFrame(lukis);
  }
  const matikan = () => { if (alur) alur.getTracks().forEach(t => t.stop()); };
  function cadangan() {
    p.textContent = "Kamera langsung nggak bisa dibuka. Ambil foto lewat tombol di bawah, lalu tekan Jepret.";
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.setAttribute("capture", "user");
    i.onchange = () => { const im = new Image(); im.onload = () => gambar = im; im.src = URL.createObjectURL(i.files[0]); };
    d.querySelector(".a").prepend(i);
  }
  const jepret = tombol(".a", "Jepret 📸", async () => {
  const jepret = document.createElement("button");
  jepret.textContent = "Jepret 📸"; d.querySelector(".a").append(jepret);
  jepret.onclick = async () => {
    if (sibuk) return;
    if (!gambar && !video.videoWidth) { p.textContent = "Fotonya belum ada. Izinkan kamera atau pilih foto dulu."; return; }
    sibuk = true;
    for (const n of [3, 2, 1]) { p.textContent = n + "..."; bunyi(520 + (3 - n) * 200, 0.15); await new Promise(ok => setTimeout(ok, 800)); }
    const salin = document.createElement("canvas"); salin.width = 480; salin.height = 360; salin.getContext("2d").drawImage(c, 0, 0);
    hasil.push(salin); bunyi(1500, 0.2); c.animate([{ filter: "brightness(3)" }, { filter: "none" }], 350);
    tempel = []; gambar = null; sibuk = false;
    gambar = null; sibuk = false;
    if (hasil.length < 2) p.textContent = "Pose 2 dari 2: muka paling konyol, dilarang jaim";
    else cetak();
  });
  function cetak() {
    hidup = false; matikan();
    const k = document.createElement("canvas"); k.width = 540; k.height = 960;
    const x = k.getContext("2d");
    x.fillStyle = "#ff5fa8"; x.fillRect(0, 0, 540, 960);
    for (let i = 0; i < 960; i += 40) { x.fillStyle = "#ffd60a"; x.fillRect(6, i, 16, 16); x.fillRect(518, i + 20, 16, 16); }
    x.textAlign = "center"; x.font = "bold 46px Silkscreen, monospace"; x.lineWidth = 8; x.strokeStyle = "#2a1a3e"; x.fillStyle = "#ffd60a";
    x.strokeText("NENG’MART", 270, 72); x.fillText("NENG’MART", 270, 72);
    hasil.forEach((h, i) => { x.fillStyle = "#fff"; x.fillRect(32, 100 + i * 384, 476, 366); x.drawImage(h, 40, 108 + i * 384, 460, 345); });
    x.fillStyle = "#fff"; x.font = "bold 34px Silkscreen, monospace"; x.fillText("Fai ♥ Caca", 270, 910); x.font = "bold 18px Silkscreen, monospace"; x.fillText(new Date().toLocaleDateString("id-ID"), 270, 940);
    x.imageSmoothingEnabled = false; x.drawImage(S.mpui, 430, 865, 80, 73);
    d.innerHTML = `<img alt="Strip foto" src="${k.toDataURL()}" style="max-height:62vh;border:3px solid #2a1a3e"><div class="a"></div>`;
    tombol(".a", "Simpan strip", () => { const a = document.createElement("a"); a.href = k.toDataURL(); a.download = "strip-neng-mart.png"; a.click(); });
    tombol(".a", "Ulang foto", () => { d.remove(); photobooth(beres); });
    tombol(".a", "Pakai ini ✓", () => { strip = k; d.remove(); beres(); });
    else { matikan(); editor(d, hasil, beres); }
  };
  function cadangan() {
    p.textContent = "Kamera langsung nggak bisa dibuka. Ambil foto lewat tombol di bawah, lalu tekan Jepret.";
    const i = document.createElement("input"); i.type = "file"; i.accept = "image/*"; i.setAttribute("capture", "user");
    i.onchange = () => { const im = new Image(); im.onload = () => gambar = im; im.src = URL.createObjectURL(i.files[0]); };
    d.querySelector(".a").prepend(i);
  }
  lukis();
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
@@ -233,6 +227,63 @@ function photobooth(beres) {
  } else cadangan();
}

function editor(d, foto, beres) {
  d.innerHTML = `<p>Hias stripnya. Tambah stiker atau teks, lalu geser pakai jari.</p><canvas class="strip" width="540" height="960"></canvas><div class="s"></div><div class="t"><input maxlength="24" placeholder="Tulis teks lucu"></div><div class="u"></div><div class="f"></div><div class="a"></div>`;
  const c = d.querySelector("canvas"), x = c.getContext("2d"), dasar = document.createElement("canvas"), y = dasar.getContext("2d");
  dasar.width = 540; dasar.height = 960;
  let benda = [], aktif = null, geser = null;
  const tombol = (w, t, fn) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => { bunyi(660, 0.08); fn(); gambar(); }; d.querySelector(w).append(b); return b; };
  function susun(filter) {
    y.fillStyle = "#ff5fa8"; y.fillRect(0, 0, 540, 960);
    for (let i = 0; i < 960; i += 40) { y.fillStyle = "#ffd60a"; y.fillRect(6, i, 16, 16); y.fillRect(518, i + 20, 16, 16); }
    y.textAlign = "center"; y.font = "bold 46px Silkscreen, monospace"; y.lineWidth = 8; y.strokeStyle = "#2a1a3e"; y.fillStyle = "#ffd60a";
    y.strokeText("NENG’MART", 270, 72); y.fillText("NENG’MART", 270, 72);
    foto.forEach((h, n) => {
      y.fillStyle = "#fff"; y.fillRect(32, 100 + n * 384, 476, 366); y.drawImage(h, 40, 108 + n * 384, 460, 345);
      if (!filter) return;
      const im = y.getImageData(40, 108 + n * 384, 460, 345), a = im.data;
      for (let i = 0; i < a.length; i += 4) { const [r, gg, b] = filter(a[i], a[i + 1], a[i + 2]); a[i] = r; a[i + 1] = gg; a[i + 2] = b; }
      y.putImageData(im, 40, 108 + n * 384);
    });
    y.fillStyle = "#fff"; y.font = "bold 34px Silkscreen, monospace"; y.fillText("Fai ♥ Caca", 270, 920);
  }
  function gambar(polos) {
    x.drawImage(dasar, 0, 0);
    benda.forEach(o => {
      x.imageSmoothingEnabled = false;
      if (o.teks) {
        x.font = `bold ${o.u * 0.4}px Silkscreen, monospace`; x.textAlign = "center"; x.textBaseline = "middle";
        o.w = x.measureText(o.teks).width; o.h = o.u * 0.5;
        x.lineJoin = "round"; x.lineWidth = o.u * 0.1; x.strokeStyle = "#2a1a3e"; x.strokeText(o.teks, o.x, o.y); x.fillStyle = o.warna; x.fillText(o.teks, o.x, o.y);
        x.textBaseline = "alphabetic";
      } else { const t = STIKER[o.n]; o.w = o.u; o.h = o.u * t.height / t.width; x.drawImage(t, o.x - o.w / 2, o.y - o.h / 2, o.w, o.h); }
      if (o === aktif && polos !== true) { x.setLineDash([10, 8]); x.lineWidth = 4; x.strokeStyle = "#fff"; x.strokeRect(o.x - o.w / 2 - 6, o.y - o.h / 2 - 6, o.w + 12, o.h + 12); x.setLineDash([]); }
    });
  }
  const tambah = o => { aktif = { x: 270, y: 290 + (benda.length % 5) * 80, u: 110, ...o }; benda.push(aktif); };
  Object.keys(STIKER).forEach(n => tombol(".s", "", () => tambah({ n })).append(Object.assign(new Image(), { src: STIKER[n].toDataURL(), height: 26, alt: n })));
  const input = d.querySelector("input");
  [["Teks kuning", "#ffd60a"], ["Teks pink", "#ff8fb3"], ["Teks putih", "#ffffff"]].forEach(([n, warna]) => tombol(".t", n, () => { tambah({ teks: input.value.trim() || "Fai ♥ Caca", warna, u: 120 }); input.blur(); }));
  tombol(".u", "Besarkan", () => { if (aktif) aktif.u *= 1.2; });
  tombol(".u", "Kecilkan", () => { if (aktif) aktif.u /= 1.2; });
  tombol(".u", "Hapus", () => { benda = benda.filter(o => o !== aktif); aktif = null; });
  [["Asli", null], ["Permen", (r, g, b) => [r * 1.12 + 18, g, b * 1.1 + 16]], ["Senja", (r, g, b) => [r * 1.2 + 10, g, b * 0.75]], ["Hitam putih", (r, g, b) => { const v = r * 0.3 + g * 0.6 + b * 0.1 + 8; return [v, v, v]; }]].forEach(([n, fn]) => tombol(".f", n, () => susun(fn)));
  const titik = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 540 / r.width, (e.clientY - r.top) * 960 / r.height]; };
  c.onpointerdown = e => {
    const [px, py] = titik(e);
    aktif = [...benda].reverse().find(o => Math.abs(px - o.x) < o.w / 2 + 20 && Math.abs(py - o.y) < o.h / 2 + 20) || null;
    if (aktif) { geser = [px - aktif.x, py - aktif.y]; c.setPointerCapture(e.pointerId); }
    gambar();
  };
  c.onpointermove = e => { if (!geser || !aktif) return; const [px, py] = titik(e); aktif.x = px - geser[0]; aktif.y = py - geser[1]; gambar(); };
  c.onpointerup = c.onpointercancel = () => geser = null;
  tombol(".a", "Ulang foto", () => { d.remove(); photobooth(beres); });
  tombol(".a", "Simpan strip", () => { gambar(true); const a = document.createElement("a"); a.href = c.toDataURL(); a.download = "strip-neng-mart.png"; a.click(); });
  tombol(".a", "Selesai ✓", () => { gambar(true); strip = document.createElement("canvas"); strip.width = 540; strip.height = 960; strip.getContext("2d").drawImage(c, 0, 0); d.remove(); beres(); });
  susun(null); gambar();
  document.fonts.load("bold 40px Silkscreen").then(() => { susun(null); gambar(); });
}

async function kartuStory(baris) {
  await document.fonts.load("bold 40px Silkscreen");
  const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
@@ -258,9 +309,10 @@ async function kartuStory(baris) {
  x.fillStyle = "#e89a2c"; x.beginPath(); x.arc(200,1630,80,Math.PI,0); x.fill(); box("#a85d14",120,1630,160,22);
  [150,190,235].forEach((a,i) => box(i % 2 ? "#3ddc4f" : "#ffd60a",a,1590,18,18));
  text("Dibayar pakai " + bayarPakai,630,1555,34,P.k,680);
  text("Martabak rasa " + topping,630,1615,34,P.r,680);
  text("Martabak " + topping,630,1615,34,P.r,680);
  text(r ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "LOLOS UJI KANGEN",630,1680,44,P.r,680);
  text("“" + (r ? r.message : "Ketemu lagi, jangan cuma wacana").replace(/\s+/g, " ").slice(0, 70) + "”",630,1745,28,P.k,680);
  if (skorAdu) text("Adu: Fai " + skorAdu.fai + ", Caca " + skorAdu.caca,630,1795,28,"#9b5cff",680);
  c.toBlob(async blob => {
    const file = new File([blob], "wrapped-neng-mart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
@@ -332,6 +384,38 @@ css.textContent += `
#booth canvas{width:min(100%,420px);height:auto;border:4px solid #2a1a3e}
#booth div{display:flex;flex-wrap:wrap;gap:6px;justify-content:center}
#toko #booth button{padding:8px;font-size:11px}`;
css.textContent += `
#chat,#adu{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;background:#ffd1e8;text-align:center;font-size:13px;line-height:1.5}
#chat .atap,#adu .atap{font-size:18px}
#chat .log{flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;padding:12px;text-align:left}
#chat .baris{display:flex;gap:10px;align-items:flex-end;margin-bottom:14px}
#chat .baris img{image-rendering:pixelated}
#chat .fai{flex-direction:row-reverse}
.awanku{position:relative;max-width:76%;background:#fff;border:3px solid #2a1a3e;border-radius:22px;padding:8px 14px}
.awanku p{margin:2px 0 0}
.fai .awanku{background:#d9f4ff}.mpui .awanku{background:#fff3a8}
#chat .pilih{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;min-height:74px;padding:10px 10px calc(14px + env(safe-area-inset-bottom))}
#toko #chat button,#toko #adu button{padding:11px 14px;font-size:12px}
#adu{align-items:center;gap:8px;overflow:auto}
#adu .atap{align-self:stretch}
#adu p{margin:0 12px}
#adu canvas{width:min(92vw,300px,45vh);height:auto;flex-shrink:0;border:4px solid #2a1a3e;touch-action:none}`;
css.textContent += `
#izin,#obrol{position:absolute;inset:0;z-index:60;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:16px;text-align:center}
#izin{background:rgba(42,26,62,.8)}
#obrol{background:rgba(255,179,217,.94);overflow:auto;touch-action:pan-y}
.gelembung{position:relative;width:min(360px,100%);min-height:110px;background:#fff;border:4px solid #2a1a3e;border-radius:24px;padding:12px;font-size:14px;line-height:1.6}
.gelembung::after{content:"";position:absolute;bottom:-12px;left:18%;width:18px;height:18px;background:#fff;border:solid #2a1a3e;border-width:0 4px 4px 0;transform:rotate(45deg)}
.gelembung.caca::after{left:76%}.gelembung.mpui::after{left:48%}
.muka{display:flex;align-items:flex-end;justify-content:space-between;width:min(360px,100%)}
.muka>div{opacity:.6}.muka>.bicara{opacity:1;transform:translateY(-8px)}
.pilih{display:flex;flex-direction:column;gap:8px;width:min(300px,100%);min-height:96px}
#toko #obrol button{padding:12px;font-size:13px;touch-action:manipulation}
.wajan{position:relative;width:min(320px,100%);height:44px;border:4px solid #2a1a3e;background:linear-gradient(90deg,#ffe9a8 38%,#3ddc4f 38% 62%,#8a4b1f 62%)}
.wajan i{position:absolute;top:-8px;width:8px;height:52px;margin-left:-4px;background:#ff1f6b;border:2px solid #2a1a3e}
#booth .strip{width:min(100%,300px);touch-action:none;flex-shrink:0}
#booth input{font:inherit;width:100%;padding:8px;border:3px solid #2a1a3e;user-select:text;-webkit-user-select:text}
#toko #booth button{touch-action:manipulation}`;
document.head.append(css);

const root = document.createElement("div");
@@ -562,7 +646,7 @@ function mulai() {
  const KEY = { ArrowUp: "maju", ArrowDown: "mundur", ArrowLeft: "kiri", ArrowRight: "kanan", w: "maju", s: "mundur", a: "kiri", d: "kanan" };
  let main = false, dekat = null;
  const key = v => e => {
    if (!root.isConnected) return;
    if (!root.isConnected || e.target.tagName === "INPUT") return;
    if (KEY[e.key]) { tekan[KEY[e.key]] = v; e.preventDefault(); }
    if (v && !e.repeat && (e.key === "e" || e.key === " ")) { e.preventDefault(); $("t-act").click(); }
  };
@@ -609,46 +693,88 @@ function mulai() {
    }
  }

  function adu() {
    return new Promise(selesaiAdu => {
      const d = document.createElement("div"); d.id = "adu"; root.append(d);
      d.innerHTML = `<div class="atap">ADU TANGKAP MARTABAK</div><p></p><canvas width="300" height="380"></canvas><div></div>`;
      const c = d.querySelector("canvas"), g = c.getContext("2d"), p = d.querySelector("p"), bawah = d.lastElementChild, skor = {};
      let px = 150;
      c.onpointerdown = c.onpointermove = e => { const r = c.getBoundingClientRect(); px = (e.clientX - r.left) * 300 / r.width; };
      const tombol = (t, fn) => { bawah.innerHTML = ""; const b = document.createElement("button"); b.textContent = t; b.onclick = () => { bawah.innerHTML = ""; fn(); }; bawah.append(b); };
      const giliran = n => {
        p.textContent = "Giliran " + NAMA[n] + ". Geser jari: tangkap martabak, hindari alarm. Yang kalah traktir.";
        tombol("Mulai " + NAMA[n], () => {
          const awal = performance.now(); let benda = [], jeda = 0, lalu = awal; skor[n] = 0;
          (function main(t) {
            const k = Math.max(0, Math.min(3, (t - lalu) / 16.7)); lalu = t; jeda -= k;
            if (jeda <= 0) { jeda = 26; benda.push({ x: 30 + Math.random() * 240, y: -20, m: Math.random() < 0.75 }); }
            g.fillStyle = "#38c8ff"; g.fillRect(0, 0, 300, 380);
            benda.forEach(o => {
              o.y += 4 * k;
              if (!o.kena && o.y > 300 && o.y < 350 && Math.abs(o.x - px) < 38) { o.kena = 1; skor[n] = Math.max(0, skor[n] + (o.m ? 1 : -1)); bunyi(o.m ? 1046 : 120, 0.12); }
              if (o.kena) return;
              if (o.m) { g.fillStyle = "#e89a2c"; g.beginPath(); g.arc(o.x, o.y, 20, Math.PI, 0); g.fill(); g.fillStyle = "#a85d14"; g.fillRect(o.x - 20, o.y, 40, 6); }
              else { g.font = "32px serif"; g.textAlign = "center"; g.fillText("⏰", o.x, o.y); }
            });
            benda = benda.filter(o => !o.kena && o.y < 400);
            g.imageSmoothingEnabled = false; g.drawImage(S[n], px - 30, 308, 60, 66);
            const sisa = Math.ceil(12 - (t - awal) / 1000);
            g.fillStyle = "#2a1a3e"; g.font = "bold 18px Silkscreen, monospace"; g.textAlign = "center"; g.fillText("Skor " + skor[n] + "  Waktu " + Math.max(0, sisa), 150, 26);
            if (sisa > 0) return requestAnimationFrame(main);
            if (n === "fai") return giliran("caca");
            p.textContent = "Fai " + skor.fai + ", Caca " + skor.caca;
            tombol("Kembali ke kasir", () => { d.remove(); selesaiAdu(skor); });
          })(awal);
        });
      };
      giliran("fai");
    });
  }

  // obrolan di kasir
  function bayar() {
    main = false;
    Object.keys(tekan).forEach(k => tekan[k] = false);
    const d = document.createElement("div");
    d.className = "t-box"; d.id = "t-tanya"; root.append(d);
    const ucap = async (siapa, teksnya, pilihan) => {
      d.innerHTML = `${gambarSprite(siapa, 64)}<p></p>`;
      await ketik(d.querySelector("p"), teksnya);
      return new Promise(ok => pilihan.forEach(([label, aksi]) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => aksi ? aksi(b, ok) : ok(label);
        d.append(b);
      }));
    };
    const lanjut = [["Lanjut ▶"]];
    let kabur = 0;
    const d = document.createElement("div"); d.id = "obrol"; root.append(d);
    const ucap = (siapa, teksnya, pilihan = ["Lanjut ▶"]) => new Promise(ok => {
      d.innerHTML = `<div class="gelembung ${siapa}"><b>${NAMA[siapa]}</b><p></p></div><div class="muka">${["fai", "mpui", "caca"].map(n => `<div class="${n === siapa ? "bicara" : ""}">${gambarSprite(n, 72)}</div>`).join("")}</div><div class="pilih"></div>`;
      const p = d.querySelector("p");
      const siap = () => {
        const w = d.querySelector(".pilih");
        if (w.children.length) return;
        pilihan.forEach(label => { const b = document.createElement("button"); b.textContent = label; b.onclick = () => ok(label); w.append(b); });
      };
      ketik(p, teksnya).then(siap);
      d.querySelector(".gelembung").onclick = () => { clearInterval(p._i); p.textContent = teksnya; siap(); };
    });
    const masak = () => new Promise(ok => {
      d.innerHTML = `<div class="gelembung mpui"><b>Mpui</b><p>Angkat martabaknya pas penanda ada di zona hijau!</p></div><div class="wajan"><i></i></div><div class="pilih"><button>Angkat!</button></div>`;
      const jarum = d.querySelector("i"), mulaiMasak = performance.now();
      let posisi = 0, jalanTerus = true;
      (function gerak(t) { if (!jalanTerus) return; posisi = Math.abs(((t - mulaiMasak) / 900 % 2) - 1) * 100; jarum.style.left = posisi + "%"; requestAnimationFrame(gerak); })(mulaiMasak);
      d.querySelector("button").onclick = () => { jalanTerus = false; const hasilnya = posisi > 38 && posisi < 62 ? "matang sempurna" : posisi < 38 ? "setengah matang" : "agak gosong"; bunyi(hasilnya === "matang sempurna" ? 1320 : 160, 0.3); ok(hasilnya); };
    });
    (async () => {
      await ucap("caca", "Halo, Kak. Belanjanya banyak banget. Buat siapa?", [["Buat kasirnya, kalau mau"]]);
      await ucap("caca", "Kasirnya mau. Tapi jawab dulu: kamu kangen aku nggak?", [
        ["Kangen banget", null],
        ["Nggak", (b, ok) => { if (++kabur > 3) return ok(); bunyi(200, 0.2); b.style.transform = `translate(${kabur % 2 ? -90 : 50}px, ${kabur * 10}px)`; b.textContent = ["Eits", "Yakin?", "Iya deh, kangen"][kabur - 1]; }]
      ]);
      await ucap("fai", "Kangen. Sampai hafal jalan ke sini, plus lampu merahnya.", lanjut);
      await ucap("caca", "Jawaban diterima. Mulet kamu hari ini juga lolos pemeriksaan.", lanjut);
      await ucap("fai", "Hijab kamu cantik. Boleh bayar pakai pujian?", lanjut);
      await ucap("caca", "Pujian masuk bonus. Tagihannya tetap ada.", lanjut);
      await ucap("mpui", "Manajer mengusulkan martabak. Manajer juga minta sepotong.", lanjut);
      const uang = ["Uang tunai", b => { b.textContent = "Nggak laku di sini"; b.disabled = true; }];
      const cara = await ucap("caca", "Jadi mau bayar pakai apa?", [["Post foto kita di story"], ["Traktiran martabak telur"], uang]);
      const martabak = cara.includes("martabak");
      bayarPakai = martabak ? "martabak telur" : "post foto di story";
      await ucap("caca", martabak ? "Deal. Aku yang jajanin martabak telur, kamu yang pilih abangnya." : "Deal. Fotonya aku yang pilih, kamu nggak boleh protes mukanya.", lanjut);
      await ucap("mpui", "Sebelum pulang, topping martabak diundi. Keputusan manajer mutlak.", [["Putar gacha 🎰"]]);
      topping = ["cokelat keju", "kacang susu", "keju dobel", "telur spesial", "cokelat kacang"][Math.random() * 5 | 0];
      await ucap("mpui", "Dapat " + topping + ". Potongan pertama buat manajer.", [["Protes"], ["Terima nasib"]]);
      await ucap("caca", "Protes ditolak, nasib diterima. Fotonya juga sudah aku simpan.", lanjut);
      await ucap("fai", "Siap, Bu Kasir. Struknya disimpan buat bukti.", [["Cetak struk"]]);
      selesai();
      await ucap("caca", "Halo, Kak. Belanjanya banyak banget. Buat siapa?", ["Buat kasirnya, kalau mau"]);
      let jawab = await ucap("caca", "Kasirnya mau. Tapi jawab dulu: kamu kangen aku nggak?", ["Kangen banget", "Nggak"]);
      if (jawab === "Nggak") {
        await ucap("caca", "Maaf, jawaban itu tidak tersedia di toko ini.", ["Oke, coba lagi"]);
        await ucap("caca", "Kamu kangen aku nggak?", ["Kangen", "Kangen banget"]);
      }
      await ucap("fai", "Kangen. Sampai hafal jalan ke sini, plus lampu merahnya.");
      await ucap("caca", "Jawaban diterima. Mulet kamu hari ini juga lolos pemeriksaan.");
      await ucap("fai", "Hijab kamu cantik. Boleh bayar pakai pujian?");
      await ucap("caca", "Pujian masuk bonus. Tagihannya tetap ada.");
      const cara = await ucap("caca", "Jadi mau bayar pakai apa?", ["Post foto kita di story", "Traktiran martabak telur"]);
      bayarPakai = cara.includes("martabak") ? "martabak telur" : "post foto di story";
      await ucap("mpui", "Sebelum pulang, isian martabak diundi. Keputusan manajer mutlak.", ["Putar gacha 🎰"]);
      const isi = ["telur bebek", "daging dobel", "keju lumer", "super pedas", "daun bawang rimbun"][Math.random() * 5 | 0];
      await ucap("mpui", "Dapat " + isi + ". Sekarang Fai yang masak.", ["Siap, Chef"]);
      const matang = await masak();
      topping = isi + ", " + matang;
      await ucap("caca", matang === "matang sempurna" ? "Matang sempurna. Kamu resmi boleh masak lagi." : "Hasilnya " + matang + ". Tetap aku makan, demi kamu.");
      await ucap("fai", "Siap, Bu Kasir. Struknya disimpan buat bukti.", ["Cetak struk"]);
      d.remove(); selesai();
    })();
  }
