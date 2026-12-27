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
["pointerdown", "touchend", "click"].forEach(n => addEventListener(n, bukaSuara, { capture: true, passive: true }));
function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda;
  o.type = tipe; o.frequency.value = f;
  g.gain.setValueAtTime(0.3, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
}
const belPintu = () => [784, 988, 1175, 988, 1568].forEach((f, i) => bunyi(f, 0.45, "sine", i * 0.17));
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

let dipungut = 0, strip = null, topping = "", skor = 0, skorAdu = null;
const P = {k:"#2a1a3e",r:"#ff3b3b",p:"#ff8fb3",s:"#ffd0aa",h:"#3b2216",b:"#2f6bff",y:"#ffd60a",w:"#fff",o:"#c58bff",l:"#ffd1e6",l:"#d3b3ff",q:"#ff5fa8"};
function sprite(rows) {
  const lebar = Math.max(...rows.map(r => r.length)), c = document.createElement("canvas");
  c.width = (lebar + 2) * 8; c.height = (rows.length + 2) * 8;
  const x = c.getContext("2d"), ada = (i, j) => P[(rows[j] || "")[i]];
  for (let j = -1; j <= rows.length; j++) for (let i = -1; i <= lebar; i++) {
    const w = ada(i, j) || ((ada(i - 1, j) || ada(i + 1, j) || ada(i, j - 1) || ada(i, j + 1)) && P.k);
    if (w) { x.fillStyle = w; x.fillRect((i + 1) * 8, (j + 1) * 8, 8, 8); }
  }
  return c;
}
const S = {
  mpui: sprite([".rr......rr.","rpprrrrrrppr",".rrrrrrrrrr.",".rkwrrrrkwr.",".rrrpppprrr.",".rrrpkkprrr.","..rrrppprr..","..rrrrrrrr..",".rrrppppprr.",".rr.rrrr.rr.","...rr..rr..."]),
  fai: sprite(["....hhhhhh....","..hhhhhhhhhh..",".hhhhhhhhhhhh.",".hhhsssshhshh.",".hssssssssssh.",".sskwsssskwss.",".sskksssskkss.",".sppsskksspps.","..ssssssssss..","....bbwwbb....","..sbbbbbbbbs..","....bbbbbb....","....kk..kk...."]),
  caca: sprite([".....oooooo.....","...ooooooooow...","..ooooooooowyw..","..oosssssssswo..",".oossssssssssoo.",".osksssssssskso.",".osswksssswksso.",".osskksssskksso.",".osppssrrssppso.","..oossssssssoo..","..qqooooooooqq..",".qqqqooooooqqqq.",".qqwqqqyyqqqwqq.",".ssqqqqqqqqqqss.","...qlqqllqqlq...",".qqlqqlqqlqqlqq.",".....kk..kk....."])
};
const NAMA = { fai: "Fai", caca: "Caca", mpui: "Mpui" };
const gambarSprite = (n, w) => `<span style="display:inline-block;text-align:center;font-size:12px"><b style="display:block;background:#fff;border:2px solid #2a1a3e;border-radius:10px;padding:0 6px;margin-bottom:4px">${NAMA[n]} ♥</b><img alt="${NAMA[n]}" width="${w}" style="image-rendering:pixelated" src="${S[n].toDataURL()}"></span>`;
const dunia = () => [0,1,2].map(i => `<i class="awan" style="top:${6+i*17}%;animation-duration:${14+i*6}s;animation-delay:-${i*7}s"></i>`).join("") + [8,76,86].map((l,i) => `<i class="blok" style="left:${l}%;top:${[18,12,58][i]}%">★</i>`).join("") + `<i class="bukit" style="left:-60px"></i><i class="bukit" style="right:-70px"></i>`;
function gantiNama() {
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) if (!n.parentNode.closest("script,style")) n.nodeValue = n.nodeValue.replace(/Fairuz( Azri)?/gi, "Fai").replace(/Tasya/gi, "Caca").replace(/TOKO TEMU( • LAB QC)?/gi, "NENG’MART");
  document.title = "Neng’mart";
}
gantiNama();

function intro(mulaiBelanja) {
  const d = document.createElement("div");
  d.id = "t-intro";
  document.getElementById("toko").append(d);
  d.innerHTML = `${dunia()}<div class="judul">NENG’<br>MART</div>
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
    d.innerHTML = `${dunia()}<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Fai 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Wajib foto berdua di PHOTOBOOTH.\n5. Jawab 3 kuis Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
    b.hidden = false;
  };
}

function jalan(d, selesaiJalan) {
  d.innerHTML = `<canvas width="300" height="420" style="position:static;width:min(300px,82vw);height:auto;border:3px solid #2a1a3e"></canvas><div class="kartu"><p></p></div><div style="display:flex;gap:40px"><button class="batu">◀</button><button class="batu">▶</button></div>`;
  const x = d.querySelector("canvas").getContext("2d"), p = d.querySelector("p"), say = t => ketik(p, t);
  let lane = 1, dist = 0, benda = [], spawn = 0, wait = 0, lit = false, hit = 0, lalu = performance.now();
  dipungut = 0;
  const pindah = n => { lane = Math.max(0, Math.min(2, lane + n)); bunyi(300, 0.06); };
  d.querySelectorAll("button").forEach((b, i) => b.onclick = () => pindah(i ? 1 : -1));
  const tombol = e => { if (e.key === "ArrowLeft") pindah(-1); if (e.key === "ArrowRight") pindah(1); };
  addEventListener("keydown", tombol);
  const box = (w, a, b, pw, ph) => { x.fillStyle = w; x.fillRect(a, b, pw, ph); };
  const car = (a, b, w) => { box(P.k,a-26,b+8,52,18); box(P.k,a-26,b+48,52,18); box(P.k,a-23,b-3,46,80); box(w,a-20,b,40,74); box("#bdf0ff",a-15,b+16,30,18); box(P.y,a-16,b+2,8,6); box(P.y,a+8,b+2,8,6); };
  const tulis = (t, a, b, u, w) => { x.font = `bold ${u}px Silkscreen, monospace`; x.textAlign = "center"; x.fillStyle = w; x.fillText(t, a, b); };
  const gedung = (a, b, w, i) => {
    box(P.k,a,b,w,92); box(["#ff8fb3","#ffd60a","#9b5cff","#38c8ff","#ff9f1c"][i],a+2,b+2,w-4,88);
    for (let j = 0; j < 2; j++) for (let n = 8; n < w - 12; n += 22) box("#fff",a+n,b+10+j*22,12,13);
    for (let n = 2; n < w - 2; n += 8) box(n % 16 < 8 ? "#fff" : P.r,a+n,b+56,8,9);
    tulis(["KOPI","ROTI","FOTO","ES","BUNGA"][i],a+w/2,b+82,10,P.k);
  };
  let p01 = 0, awal = 0;
  say("Mpui: Sabuk pengaman dulu. Aku sudah, walau kependekan.");
  (function frame(now) {
    const k = Math.max(0, Math.min(3, (now - lalu) / 16.7)); lalu = now;
    if (!lit && dist >= 50) { lit = true; wait = 200; say("Mpui: Lampu merah. Waktu yang pas buat pura-pura nggak saling lirik."); }
    if (wait > 0) { wait -= k; if (wait <= 0) { bunyi(880, 0.2); say("Lampu hijau. Neng’mart ada di kanan jalan."); } }
    else if (dist < 100) {
      dist = Math.min(100, dist + 0.09 * k); spawn -= k; hit -= k;
      if (spawn <= 0 && dist < 85) { spawn = 55; benda.push({ l: Math.random() * 3 | 0, y: -90, h: Math.random() < 0.4 }); }
      benda.forEach(o => {
        o.y += 3.6 * k;
        if (!o.done && o.l === lane && o.y > (o.h ? 300 : 250) && o.y < 390) {
          o.done = 1;
          if (o.h) { dipungut++; bunyi(1046, 0.12); }
          else if (hit <= 0) { hit = 60; bunyi(90, 0.3); say("Mpui: Itu mobil orang, bukan mainan."); }
        }
      });
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Fai."); }
    } else if (p01 < 1) { p01 = Math.min(1, p01 + 0.008 * k); if ((p01 * 12 | 0) % 2) bunyi(700, 0.02); }
    box("#d9d4e8",0,0,300,420); box("#575075",40,0,180,420);
    for (let y = (dist * 40) % 60 - 60; y < 420; y += 60) { box("#fff",98,y,4,30); box("#fff",158,y,4,30); }
    const geser = dist * 14;
    for (let n = -1; n < 5; n++) {
      const y = n * 100 + geser % 100, i = ((n - Math.floor(geser / 100)) % 5 + 5) % 5;
      gedung(0,y,36,i); if (dist < 90) gedung(228,y,72,(i + 2) % 5);
    }
    if (dist >= 90) {
      box("#575075",220,190,80,80); tulis("P",284,264,18,"#fff");
      box(P.k,222,60,78,128); box("#fffaf0",225,63,75,122);
      for (let i = 0; i < 9; i++) box(i % 2 ? "#fff" : P.q,225 + i * 8.4,96,8.4,16);
      tulis("NENG’MART",262,86,11,P.k); box("#38c8ff",246,134,32,51); x.drawImage(S.caca,252,148,22,24);
    }
    benda.forEach(o => { if (!o.h) car(70 + o.l * 60, o.y, P.b); else if (!o.done) tulis("♥",70 + o.l * 60,o.y,30,P.r); });
    const e = p01 * p01 * (3 - 2 * p01), cx = dist < 100 ? 70 + lane * 60 : awal + (258 - awal) * e;
    x.save(); x.translate(cx, 357 - 127 * e); x.rotate(e * Math.PI / 2);
    car(0,-37,hit > 0 && (hit / 6 | 0) % 2 ? "#fff" : P.r); x.drawImage(S.mpui,-15,-3,30,28); x.restore();
    for (let i = 0; i < 3; i++) { const a = (now / (40 + i * 15) + i * 130) % 380 - 60, b = 28 + i * 34; x.globalAlpha = 0.85; box("#fff",a,b,54,14); box("#fff",a+12,b-10,28,12); x.globalAlpha = 1; }
    box(P.k,100,4,100,22); tulis("Hati: " + dipungut,150,20,14,"#fff");
    if (wait > 0) { box(P.k,244,200,30,70); box(P.r,251,208,16,16); box("#555",251,240,16,16); }
    if (p01 < 1) return d.contains(p) && requestAnimationFrame(frame);
    removeEventListener("keydown", tombol);
    say("Sampai! Parkirnya lurus. Mpui terharu.");
    const b = document.createElement("button");
    b.className = "batu"; b.textContent = "Masuk toko 🔔";
    d.lastElementChild.replaceWith(b);
    b.onclick = async () => {
      b.remove(); belPintu();
      await say("Selamat datang di Neng’mart! Selamat belanja, Fai 💖");
      setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
    };
  })(lalu);
}

const STIKER = {
  hati: sprite([".rr.rr.","rpprrrr","rprrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."]),
  bintang: sprite(["...y...","..yyy..","yyywyyy",".yyyyy.",".yy.yy.","yy...yy"]),
  mahkota: sprite(["y...y...y","yy.yyy.yy","yyyyyyyyy","yryybyyry","yyyyyyyyy"]),
  kacamata: sprite(["kkkk.....kkkk","kbwkkkkkkkbwk","kbbk.....kbbk",".kk.......kk."]),
  pita: sprite(["qq.....qq","qqqq.qqqq","qqqqrqqqq","qqqq.qqqq","qq.....qq"]),
  mpui: S.mpui
};
function photobooth(beres) {
  const d = document.createElement("div"); d.id = "booth"; root.append(d);
  d.innerHTML = `<div class="atap">PHOTOBOOTH</div><p>Pose 1 dari 2: senyum paling ganteng dan cantik</p><canvas width="480" height="360"></canvas><div class="a"></div>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d"), p = d.querySelector("p"), video = document.createElement("video");
  let hasil = [], gambar = null, alur = null, sibuk = false, hidup = true;
  const matikan = () => { hidup = false; if (alur) alur.getTracks().forEach(t => t.stop()); };
  function lukis() {
    if (!hidup) return;
    const src = gambar || video, w = src.videoWidth || src.width, h = src.videoHeight || src.height;
    g.fillStyle = "#ffb3c7"; g.fillRect(0, 0, 480, 360);
    if (w && h) {
      const k = Math.max(480 / w, 360 / h);
      g.save(); if (!gambar) { g.translate(480, 0); g.scale(-1, 1); }
      g.drawImage(src, 240 - w * k / 2, 180 - h * k / 2, w * k, h * k); g.restore();
    }
    requestAnimationFrame(lukis);
  }
  const jepret = document.createElement("button");
  jepret.textContent = "Jepret 📸"; d.querySelector(".a").append(jepret);
  jepret.onclick = async () => {
    if (sibuk) return;
    if (!gambar && !video.videoWidth) { p.textContent = "Fotonya belum ada. Izinkan kamera atau pilih foto dulu."; return; }
    sibuk = true;
    for (const n of [3, 2, 1]) { p.textContent = n + "..."; bunyi(520 + (3 - n) * 200, 0.15); await new Promise(ok => setTimeout(ok, 800)); }
    const salin = document.createElement("canvas"); salin.width = 480; salin.height = 360; salin.getContext("2d").drawImage(c, 0, 0);
    hasil.push(salin); bunyi(1500, 0.2); c.animate([{ filter: "brightness(3)" }, { filter: "none" }], 350);
    gambar = null; sibuk = false;
    if (hasil.length < 2) p.textContent = "Pose 2 dari 2: muka paling konyol, dilarang jaim";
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
    video.muted = true; video.playsInline = true;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }).then(a => { alur = a; if (!hidup) return matikan(); video.srcObject = a; video.play(); }).catch(cadangan);
  } else cadangan();
}

function editor(d, foto, beres) {
  d.innerHTML = `<p>Hias stripnya. Tambah stiker atau teks, lalu geser pakai jari.</p><canvas class="strip" width="540" height="960"></canvas><div class="s"></div><div class="t"><input maxlength="24" placeholder="Tulis teks lucu"></div><div class="u"></div><div class="f"></div><div class="a"></div>`;
  const c = d.querySelector("canvas"), x = c.getContext("2d"), dasar = document.createElement("canvas"), y = dasar.getContext("2d");
  dasar.width = 540; dasar.height = 960;
  let benda = [], aktif = null, geser = null;
  const tombol = (w, t, fn) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => { bunyi(660, 0.08); fn(); gambar(); }; d.querySelector(w).append(b); return b; };
  let bingkaiWarna = "#ff8fb3", saring = null;
  function susun(filter) {
    y.fillStyle = bingkaiWarna; y.fillRect(0, 0, 540, 960);
    y.fillStyle = "rgba(255,255,255,.28)";
    for (let i = 0; i < 540; i += 30) for (let j = 0; j < 960; j += 30) if ((i + j) % 60 === 0) y.fillRect(i, j, 30, 30);
    for (let i = 0; i < 9; i++) { y.fillStyle = i % 2 ? "#fff" : "#ffd60a"; y.fillRect(i * 60, 0, 60, 24); y.beginPath(); y.arc(i * 60 + 30, 24, 30, 0, Math.PI); y.fill(); }
    y.textAlign = "center"; y.lineJoin = "round"; y.font = "bold 46px Silkscreen, monospace"; y.lineWidth = 10; y.strokeStyle = "#2a1a3e"; y.fillStyle = "#ffd60a";
    y.strokeText("NENG’MART", 270, 89); y.fillText("NENG’MART", 270, 89);
    foto.forEach((h, n) => {
      y.fillStyle = "#2a1a3e"; y.fillRect(38, 106 + n * 384, 476, 366); y.fillStyle = "#fff"; y.fillRect(32, 100 + n * 384, 476, 366); y.drawImage(h, 40, 108 + n * 384, 460, 345);
      if (!filter) return;
      const im = y.getImageData(40, 108 + n * 384, 460, 345), a = im.data;
      for (let i = 0; i < a.length; i += 4) { const [r, gg, b] = filter(a[i], a[i + 1], a[i + 2]); a[i] = r; a[i + 1] = gg; a[i + 2] = b; }
      y.putImageData(im, 40, 108 + n * 384);
    });
    [[14, 96], [430, 480]].forEach(([a, b]) => { y.fillStyle = "rgba(56,200,255,.85)"; y.save(); y.translate(a + 48, b + 12); y.rotate(a < 100 ? -0.6 : 0.5); y.fillRect(-52, -13, 104, 26); y.restore(); });
    y.fillStyle = "#2a1a3e"; y.fillRect(70, 874, 400, 74); y.fillStyle = "#fff"; y.font = "bold 34px Silkscreen, monospace"; y.fillText("BUKTI KETEMU", 270, 912);
    y.fillStyle = "#ffd60a"; y.font = "bold 17px Silkscreen, monospace"; y.fillText("PHOTOBOOTH • " + new Date().toLocaleDateString("id-ID"), 270, 938);
    y.imageSmoothingEnabled = false;
    y.drawImage(STIKER.mpui, 2, 872, 72, 67); y.drawImage(STIKER.bintang, 468, 890, 60, 52); y.drawImage(STIKER.hati, 482, 58, 44, 44); y.drawImage(STIKER.pita, 14, 56, 64, 40);
    y.imageSmoothingEnabled = true;
  }
  function gambar(polos) {
    x.drawImage(dasar, 0, 0);
    benda.forEach(o => {
      x.imageSmoothingEnabled = false;
      x.save(); x.translate(o.x, o.y); x.rotate(o.r || 0);
      if (o.teks) {
        x.font = `bold ${o.u * 0.4}px Silkscreen, monospace`; x.textAlign = "center"; x.textBaseline = "middle";
        o.w = x.measureText(o.teks).width; o.h = o.u * 0.5;
        x.lineJoin = "round"; x.lineWidth = o.u * 0.1; x.strokeStyle = "#2a1a3e"; x.strokeText(o.teks, 0, 0); x.fillStyle = o.warna; x.fillText(o.teks, 0, 0);
      } else { const t = STIKER[o.n]; o.w = o.u; o.h = o.u * t.height / t.width; x.drawImage(t, -o.w / 2, -o.h / 2, o.w, o.h); }
      if (o === aktif && polos !== true) { x.setLineDash([10, 8]); x.lineWidth = 4; x.strokeStyle = "#fff"; x.strokeRect(-o.w / 2 - 6, -o.h / 2 - 6, o.w + 12, o.h + 12); x.setLineDash([]); }
      x.restore();
    });
  }
  const tambah = o => { aktif = { x: 270, y: 290 + (benda.length % 5) * 80, u: 110, ...o }; benda.push(aktif); };
  Object.keys(STIKER).forEach(n => tombol(".s", "", () => tambah({ n })).append(Object.assign(new Image(), { src: STIKER[n].toDataURL(), height: 26, alt: n })));
  const input = d.querySelector("input");
  [["Teks kuning", "#ffd60a"], ["Teks pink", "#ff8fb3"], ["Teks putih", "#ffffff"]].forEach(([n, warna]) => tombol(".t", n, () => { tambah({ teks: input.value.trim() || "BUKTI KETEMU", warna, u: 120 }); input.blur(); }));
  tombol(".u", "Besarkan", () => { if (aktif) aktif.u *= 1.2; });
  tombol(".u", "Kecilkan", () => { if (aktif) aktif.u /= 1.2; });
  tombol(".u", "↺ Miring", () => { if (aktif) aktif.r = (aktif.r || 0) - Math.PI / 12; });
  tombol(".u", "Miring ↻", () => { if (aktif) aktif.r = (aktif.r || 0) + Math.PI / 12; });
  tombol(".u", "Hapus", () => { benda = benda.filter(o => o !== aktif); aktif = null; });
  [["Asli", null], ["Permen", (r, g, b) => [r * 1.12 + 18, g, b * 1.1 + 16]], ["Senja", (r, g, b) => [r * 1.2 + 10, g, b * 0.75]], ["Hitam putih", (r, g, b) => { const v = r * 0.3 + g * 0.6 + b * 0.1 + 8; return [v, v, v]; }]].forEach(([n, fn]) => tombol(".f", n, () => { saring = fn; susun(fn); }));
  [["Pink", "#ff8fb3"], ["Langit", "#38c8ff"], ["Ungu", "#9b5cff"], ["Malam", "#2a1a5e"]].forEach(([n, w]) => tombol(".f", "Bingkai " + n, () => { bingkaiWarna = w; susun(saring); }));
  const titik = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 540 / r.width, (e.clientY - r.top) * 960 / r.height]; };
  c.onpointerdown = e => {
    const [px, py] = titik(e);
    aktif = [...benda].reverse().find(o => { const a = -(o.r || 0), dx = px - o.x, dy = py - o.y; return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < o.w / 2 + 20 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) < o.h / 2 + 20; }) || null;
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
  const r = baca("tokotemu_qc_review_v1", null), kupon = Object.keys(baca("tokotemu_qc_coupons_v1", {})).length;
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const x = c.getContext("2d"), box = (w, a, b, pw, ph) => { x.fillStyle = w; x.fillRect(a, b, pw, ph); };
  const text = (t, a, b, u, w = P.k, max = 900) => { x.fillStyle = w; x.textAlign = "center"; x.font = `bold ${u}px Silkscreen, monospace`; x.fillText(t, a, b, max); };
  const tile = (w, a, b, pw, ph) => { box(P.k,a+10,b+10,pw,ph); box(P.k,a,b,pw,ph); box(w,a+6,b+6,pw-12,ph-12); };
  box("#38c8ff",0,0,1080,1920);
  [[30,300],[900,230],[870,1090],[20,1420]].forEach(([a,b]) => { box("#fff",a,b,160,44); box("#fff",a+36,b-32,86,34); });
  for (let i = 0; i < 1080; i += 60) { box("#3ddc4f",i,1840,60,30); box("#b8692e",i,1870,60,50); }
  x.font = "bold 120px Silkscreen, monospace"; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = 22; x.strokeStyle = P.k; x.strokeText("NENG’MART",540,160,980);
  text("NENG’MART",540,160,120,"#ffd60a",980);
  tile("#ff5fa8",190,200,700,62); text("WRAPPED FAI & CACA",540,244,36,"#fff");
  x.save(); x.translate(300,700); x.rotate(-0.03);
  box(P.k,-232,-408,484,836); box("#fff",-244,-420,484,836);
  if (strip) x.drawImage(strip,-227,-403,450,800);
  x.restore(); x.imageSmoothingEnabled = false;
  [["#ffd60a",troli.length,"barang dibawa"],["#ff8fb3",dipungut,"hati di jalan"],["#3ddc4f",kupon+"/4","kupon diklaim"],["#fffaf0",rahasia ? "KETEMU" : "NGUMPET","hati emas"]].forEach(([w,v,l],i) => { const b = 300 + i * 205; tile(w,600,b,400,180); text(String(v),800,b+95,68,P.k,360); text(l,800,b+145,28,P.k,360); });
  text("PENGHARGAAN HARI INI",540,1195,40,P.k);
  [["#9b5cff","fai","Cowok Terganteng"],["#ff5fa8","caca","Kasir Tercantik"],["#ff9f1c","mpui","Manajer Ngemil"]].forEach(([w,n,l],i) => { const a = 80 + i * 315; tile(w,a,1220,290,240); x.drawImage(S[n],a+80,1240,130,140); text(l,a+145,1430,27,"#fff",260); });
  tile("#fffaf0",80,1490,920,330);
  x.fillStyle = "#e89a2c"; x.beginPath(); x.arc(200,1630,80,Math.PI,0); x.fill(); box("#a85d14",120,1630,160,22);
  [150,190,235].forEach((a,i) => box(i % 2 ? "#3ddc4f" : "#ffd60a",a,1590,18,18));
  text("Dibayar pakai " + bayarPakai,630,1555,34,P.k,680);
  text("Kuis tentang Caca: " + skor + "/3",630,1615,34,P.r,680);
  text(r ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "LOLOS UJI KANGEN",630,1680,44,P.r,680);
  text("“" + (r ? r.message : "Ketemu lagi, jangan cuma wacana").replace(/\s+/g, " ").slice(0, 70) + "”",630,1745,28,P.k,680);
  if (skorAdu) text("Adu: Fai " + skorAdu.fai + ", Caca " + skorAdu.caca,630,1795,28,"#9b5cff",680);
  c.toBlob(async blob => {
    const file = new File([blob], "wrapped-neng-mart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); }
      catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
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
  ["Martabak Telur", "🍳", -5, -10, "Traktiran dari Caca. Telurnya dobel."],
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
css.textContent += `
#toko #t-tanya{height:auto;max-height:76%;overflow:auto;top:12%;border-radius:32px}
#toko #t-tanya p{min-height:3.2em}
.awan,.blok,.bukit{position:absolute;z-index:-1;font-style:normal}
.awan{width:110px;height:34px;border-radius:30px;background:#fff;box-shadow:24px -16px 0 -2px #fff;animation:lewat linear infinite}
@keyframes lewat{from{left:-150px}to{left:110%}}
.blok{width:38px;height:38px;line-height:32px;background:#ffb000;border:3px solid #2a1a3e;color:#fff;animation:naik .8s infinite alternate}
@keyframes naik{to{translate:0 -12px}}
.bukit{bottom:24%;width:220px;height:110px;border-radius:120px 120px 0 0;background:#1fbf5a}`;
css.textContent += `
#booth{position:absolute;inset:0;z-index:50;overflow:auto;touch-action:pan-y;background:#ffd1e8;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;text-align:center;font-size:12px}
#booth>*{flex-shrink:0}
#booth p{margin:0}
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
  `🛍️ ${troli.length} barang ${troli.map(b => b[1]).join("")}${rahasia ? "💛" : ""} | ${troli.length < MIN ? "ambil " + (MIN - troli.length) + " lagi" : (strip ? "ke KASIR yuk!" : "foto dulu di PHOTOBOOTH 📸")}`;
const say = t => ketik($("t-msg"), t);
info();

// struk bergaya blok pixel, warnanya sama dengan mart
function temaStruk() {
  const t = document.createElement("style");
  t.textContent = `
html,body{background:#38c8ff!important}
.meadow-decor::after{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;background:linear-gradient(#3ddc4f 0 16px,#b8692e 16px)}
.sfx-btn,.ctrl-btn{background:#ffd60a!important;border:3px solid #2a1a3e!important;box-shadow:inset 0 -4px 0 #e6a800,4px 4px 0 #2a1a3e!important;color:#2a1a3e!important;font-family:Silkscreen,monospace}
.printer-body{background:#9b5cff;border:4px solid #2a1a3e;box-shadow:inset 0 5px 0 #c58bff,inset 0 -6px 0 #7a4bd1,6px 6px 0 #2a1a3e}
.printer-brand,.printer-leds{color:#fff}
.printer-wood-trim{border-color:#2a1a3e;background:repeating-linear-gradient(90deg,#ff5fa8 0 16px,#ffd60a 16px 32px)}
.receipt-paper{border:4px solid #2a1a3e;border-bottom:0;box-shadow:8px 8px 0 #2a1a3e;color:#2a1a3e}
.receipt-inner::before{content:"";display:block;height:22px;margin:-20px -18px 16px;border-bottom:4px solid #2a1a3e;background:repeating-linear-gradient(90deg,#ff5fa8 0 24px,#fff 24px 48px)}
.store-title{font-size:26px;color:#ffd60a;text-shadow:2px 0 #2a1a3e,-2px 0 #2a1a3e,0 2px #2a1a3e,0 -2px #2a1a3e,0 5px #ff5fa8}
.store-subtitle,.meta-key,.item-name,.section-title{color:#2a1a3e;font-weight:700}
.meta-grid,.care-label,.jukebox-box,.review-box,.coupon-card,.scratch-wrap,.saved-slip,.route-badge{border:3px solid #2a1a3e!important;box-shadow:4px 4px 0 #2a1a3e!important;border-radius:0}
.meta-grid{background:#fff3a8}.care-label{background:#d9f4ff}.jukebox-box{background:#ffd1e8}.review-box{background:#e6d4ff}
.route-badge{background:#3ddc4f;color:#2a1a3e}
.coupon-card{background:#d9ffdf}.coupon-card:nth-child(2n){background:#ffd1e8}
.coupon-btn,.submit-ps-btn,.play-btn{background:#ff5fa8;border:3px solid #2a1a3e;box-shadow:inset 0 -4px 0 #d4006a,3px 3px 0 #2a1a3e}
.scratch-wrap{background:#ffd60a}
.pixel-divider{border-top:6px dotted #ff5fa8}
.item-name{min-width:0;overflow-wrap:anywhere}`;
  document.head.append(t);
  const decor = document.querySelector(".meadow-decor");
  if (decor) decor.innerHTML = dunia().replace(/<i class="bukit"[^>]*><\/i>/g, "");
  const emblem = document.querySelector(".header-emblem");
  if (emblem) emblem.innerHTML = gambarSprite("fai", 46) + gambarSprite("mpui", 46) + gambarSprite("caca", 46);
  if (typeof initScratchCard !== "function") return;
  // penutup gosok jadi blok warna-warni; tidak tergambar ulang saat layar HP cuma berubah tinggi
  let lebarLama = 0;
  window.drawCobblestoneCover = () => {
    const w = scratchStage.clientWidth, h = scratchStage.clientHeight;
    if (!w || w === lebarLama) return;
    lebarLama = w;
    scratchCanvas.width = w; scratchCanvas.height = h;
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = 0; y < h; y += 18) for (let x = 0; x < w; x += 18) {
      sCtx.fillStyle = ["#ff8fb3", "#c58bff", "#ff5fa8", "#9b5cff"][(x / 18 + y / 18 * 3) % 4];
      sCtx.fillRect(x, y, 18, 18);
      sCtx.fillStyle = "rgba(255,255,255,.4)"; sCtx.fillRect(x + 2, y + 2, 12, 3);
    }
    sCtx.fillStyle = "#2a1a3e"; sCtx.fillRect(w / 2 - 92, h / 2 - 20, 184, 40);
    sCtx.fillStyle = "#ffd60a"; sCtx.font = "bold 14px Silkscreen, monospace"; sCtx.textAlign = "center"; sCtx.textBaseline = "middle";
    sCtx.fillText("GOSOK DI SINI!", w / 2, h / 2);
  };
  initScratchCard();
}

function selesai() {
  const list = document.querySelector(".items-list");
  if (!list) {
    root.remove(); document.body.style.overflow = "";
    document.body.insertAdjacentHTML("afterbegin", "<p style='padding:20px;font-weight:700'>Struknya nggak ketemu. Pastikan index.html yang dipakai adalah halaman struk asli.</p>");
    return;
  }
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
  simpan.textContent = "📸 Wrapped buat story";
  simpan.style.cssText = "margin-bottom:14px;background:#ff3d94;color:#fff;font-size:12px";
  simpan.onclick = () => kartuStory(baris);
  document.querySelector(".page-wrap").prepend(simpan);
  const sfx = document.getElementById("sfxToggle");
  if (sfx && sfx.getAttribute("aria-pressed") !== "true") sfx.click();
  gantiNama();
  temaStruk();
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
  ren.setPixelRatio(0.6);
  ren.domElement.style.imageRendering = "pixelated";
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = T.BasicShadowMap;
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
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 });
  scene.add(sun);

  const solid = [];
  const mat = c => new T.MeshLambertMaterial({ color: c });
  function box(w, h, d, c, x, y, z, parent = scene) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c));
    m.position.set(x, y, z);
    m.castShadow = h > 0.25; m.receiveShadow = true;
    if (Math.max(w, h, d) > 0.3) m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry), new T.LineBasicMaterial({ color: "#2a1a3e" })));
    parent.add(m);
    return m;
  }
  function teks(isi, w, h, x, y, z, bg = "") {
    const c = document.createElement("canvas");
    const gambarKecil = !/[A-Za-z]/.test(isi);
    c.width = gambarKecil ? 24 : w * 128; c.height = gambarKecil ? 24 : h * 128;
    const g = c.getContext("2d");
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
    if (bg) { g.lineWidth = 14; g.strokeStyle = "#2a1a3e"; g.strokeRect(0, 0, c.width, c.height); g.strokeStyle = "#ffd60a"; g.lineWidth = 6; g.strokeRect(10, 10, c.width - 20, c.height - 20); }
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `bold ${c.height * 0.65}px Silkscreen, monospace`;
    g.fillText(isi, c.width / 2, c.height / 2, c.width * 0.95);
    const s = new T.Sprite(new T.SpriteMaterial({ map: Object.assign(new T.CanvasTexture(c), { magFilter: T.NearestFilter, minFilter: T.NearestFilter }), alphaTest: 0.4 }));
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
    const p = new T.Mesh(new T.PlaneGeometry(w, 4), new T.MeshLambertMaterial({ map: (() => {
      const c = document.createElement("canvas"); c.width = c.height = 16;
      const g = c.getContext("2d");
      g.fillStyle = "#b58cff"; g.fillRect(0, 0, 16, 16); g.fillStyle = "#c6a4ff"; g.fillRect(0, 0, 8, 16);
      g.fillStyle = "#ff8fb3"; [[2, 5, 1, 2], [3, 6, 2, 2], [5, 5, 1, 2], [4, 8, 1, 1]].forEach(r => g.fillRect(...r));
      g.fillStyle = "#7a4bd1"; g.fillRect(0, 13, 16, 3);
      const t = new T.CanvasTexture(c); t.magFilter = T.NearestFilter; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w / 2, 2); return t;
    })() }));
    p.position.set(x, 2, z);
    p.rotation.y = r;
    scene.add(p);
  });
  teks("NENG’MART", 6, 1, 0, 4, -11.8, "#00c46a");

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
    const alas = new T.Mesh(new T.CircleGeometry(0.45, 8), new T.MeshBasicMaterial({ color: "#2a1a3e", transparent: true, opacity: 0.3 }));
    alas.rotation.x = -Math.PI / 2; alas.position.set(x, z === -10 ? 1.22 : 0.02, z); scene.add(alas);
    return { b, x, z, obj: teks(emoji, 1, 1, x, 2, z) };
  });
  const hati = { x: -8.8, z: -10.8, obj: teks("💛", 0.8, 0.8, -8.8, 0.8, -10.8) };
  box(1, 2, 0.6, "#d4006a", -8.8, 1, -9.6); halang(-8.8, -9.6, 1, 0.6);

  function orang(baju, celana, rambut, x, z, hijab) {
    const g = new T.Group();
    const kaki = [-0.18, 0.18].map(px => {
      const p = new T.Group();
      p.position.set(px, 0.7, 0);
      box(0.32, 0.7, 0.35, celana, 0, -0.35, 0, p);
      g.add(p);
      return p;
    });
    box(0.75, 0.8, 0.42, baju, 0, 1.1, 0, g);
    [-0.5, 0.5].forEach(px => {
      box(0.23, hijab ? 0.66 : 0.75, 0.3, hijab ? baju : "#e8b48c", px, hijab ? 1.15 : 1.1, 0, g);
      if (hijab) { box(0.27, 0.07, 0.34, "#ffffff", px, 0.82, 0, g); box(0.18, 0.14, 0.22, "#f0c29c", px, 0.72, 0, g); }
    });
    box(0.7, 0.65, 0.65, "#f0c29c", 0, 1.83, 0, g);
    box(0.76, 0.22, 0.72, rambut, 0, 2.22, 0, g);
    box(0.76, 0.6, 0.15, rambut, 0, 1.9, -0.36, g);
    [-0.16, 0.16].forEach(px => box(0.1, 0.1, 0.05, "#2c2825", px, 1.87, 0.34, g));
    box(0.22, 0.06, 0.05, "#ff2e63", 0, 1.66, 0.34, g);
    [-0.24, 0.24].forEach(px => box(0.14, 0.09, 0.04, "#ff8fb3", px, 1.73, 0.34, g));
    if (hijab) {
      box(0.86, 0.3, 0.82, "#c58bff", 0, 2.24, -0.02, g);
      [-0.4, 0.4].forEach(px => box(0.14, 0.75, 0.74, "#c58bff", px, 1.79, 0, g));
      box(0.86, 0.85, 0.16, "#c58bff", 0, 1.78, -0.38, g);
      box(0.9, 0.3, 0.72, "#c58bff", 0, 1.39, 0.02, g);
      box(0.92, 0.34, 0.6, baju, 0, 0.66, 0, g);
      box(1.08, 0.3, 0.74, baju, 0, 0.36, 0, g);
      box(1.12, 0.09, 0.78, "#ffffff", 0, 0.19, 0, g);
      [-0.17, 0.17].forEach(px => {
        box(0.16, 0.18, 0.03, "#2a1a3e", px, 1.87, 0.365, g);
        box(0.06, 0.06, 0.02, "#ffffff", px + 0.03, 1.91, 0.39, g);
        box(0.2, 0.04, 0.03, "#2a1a3e", px * 1.12, 1.98, 0.37, g);
      });
      [0.2, 0.38].forEach(px => box(0.16, 0.17, 0.08, "#ff2e63", px, 2.34, 0.41, g));
      box(0.08, 0.08, 0.1, "#ffd60a", 0.29, 2.34, 0.43, g);
    } else {
      box(0.72, 0.1, 0.14, rambut, 0, 2.17, 0.33, g);
      box(0.3, 0.1, 0.3, rambut, 0.1, 2.3, 0.1, g);
    }
    g.position.set(x, 0, z);
    g.scale.setScalar(1.12);
    scene.add(g);
    return { g, kaki };
  }
  const aku = orang("#2f7bff", "#3b3b55", "#2c2825", 0, 8);
  orang("#ff5fa8", "#d4006a", "#4a2c17", 6.5, 5.7, true);
  aku.g.add(teks("Fai ♥", 1.6, 0.4, 0, 2.85, 0, "#2f7bff"));

  function bingkai(x, z, r, judul, siapa, warna) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#ffd60a"; g.fillRect(0, 0, 320, 256);
    g.fillStyle = warna; g.fillRect(14, 14, 292, 228);
    g.imageSmoothingEnabled = false;
    siapa.forEach((n, i) => g.drawImage(S[n], 160 - siapa.length * 55 + i * 110, 40, 100, 118));
    g.fillStyle = "#fff"; g.fillRect(24, 180, 272, 50);
    g.fillStyle = "#2a1a3e"; g.textAlign = "center"; g.font = "bold 26px Silkscreen, monospace"; g.fillText(judul, 160, 214, 260);
    const m = new T.Mesh(new T.PlaneGeometry(2.8, 2.24), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }));
    m.position.set(x, 2, z); m.rotation.y = r; scene.add(m);
  }
  bingkai(-6, -11.9, 0, "Kita, 0 KM", ["fai", "caca"], "#ff8fb3");
  bingkai(6, -11.9, 0, "Mpui si Manajer", ["mpui"], "#38c8ff");
  bingkai(-9.9, -5, Math.PI / 2, "Janji Martabak", ["caca", "mpui"], "#3ddc4f");
  bingkai(-9.9, 3, Math.PI / 2, "Fai Ganteng", ["fai"], "#9b5cff");
  bingkai(9.9, -5, -Math.PI / 2, "Caca Cantik", ["caca"], "#38c8ff");
  bingkai(9.9, 1, -Math.PI / 2, "Tim Liburan", ["fai", "mpui", "caca"], "#ff9f1c");
  for (let i = -9; i <= 9; i++) box(0.5, 0.5, 0.08, ["#ff2e63", "#ffe600", "#00c46a"][(i + 9) % 3], i, 3.5, -11.9).rotation.z = Math.PI / 4;
  box(3.2, 1.1, 1.1, "#00c46a", 6.5, 0.55, 7); halang(6.5, 7, 3.2, 1.1);
  teks("KASIR CACA ♥", 3.2, 0.6, 6.5, 3.2, 6.2, "#ff2e63");
  box(2.6, 2.6, 0.3, "#9b5cff", -6.5, 1.3, 7.6); [-7.6, -5.4].forEach(px => box(0.4, 2.6, 1.2, "#ff2e63", px, 1.3, 7));
  box(0.5, 0.4, 0.2, "#2c2825", -6.5, 1.7, 7.35); halang(-6.5, 7.2, 2.6, 1);
  teks("PHOTOBOOTH", 3.2, 0.6, -6.5, 3.2, 6.8, "#9b5cff");

  const tekan = {};
  root.querySelectorAll("#t-pad button").forEach(btn => {
    const k = btn.dataset.k;
    btn.onpointerdown = e => { btn.setPointerCapture(e.pointerId); tekan[k] = true; };
    btn.onpointerup = btn.onpointercancel = btn.onlostpointercapture = () => tekan[k] = false;
  });
  const KEY = { ArrowUp: "maju", ArrowDown: "mundur", ArrowLeft: "kiri", ArrowRight: "kanan", w: "maju", s: "mundur", a: "kiri", d: "kanan" };
  let main = false, dekat = null;
  const key = v => e => {
    if (!root.isConnected || e.target.tagName === "INPUT") return;
    if (KEY[e.key]) { tekan[KEY[e.key]] = v; e.preventDefault(); }
    if (v && !e.repeat && (e.key === "e" || e.key === " ")) { e.preventDefault(); $("t-act").click(); }
  };
  addEventListener("keydown", key(true));
  addEventListener("keyup", key(false));
  $("t-go").onclick = () => { main = true; $("t-start").remove(); };

  $("t-act").onclick = () => {
    if (!main || !dekat) return;
    if (dekat === "kasir") return bayar();
    if (dekat === "booth") { main = false; Object.keys(tekan).forEach(k => tekan[k] = false); return photobooth(() => { main = true; info(); say("Stripnya cakep. Mpui minta dicetak satu lagi. Sekarang ke kasir."); }); }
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
    (async () => {
      await ucap("caca", "Di sini bayarnya pakai kuis. Tiga soal tentang aku.", ["Gas"]);
      const soal = [["Makanan kesukaan aku?", "Martabak telur", "Seblak", "Bakso"], ["Es krim kesukaan aku?", "Vanilla Oreo", "Cokelat", "Stroberi"], ["Baju tidur aku gambarnya?", "Monkey", "Beruang", "Dinosaurus"]];
      skor = 0; let komentar = "";
      for (const [tanya, benar, ...lain] of soal) {
        const jawab = await ucap("caca", komentar + tanya, [benar, ...lain].sort(() => Math.random() - 0.5));
        const tepat = jawab === benar;
        if (tepat) skor++;
        bunyi(tepat ? 1320 : 160, 0.3);
        komentar = tepat ? "Betul! " : "Salah, yang benar " + benar + ". ";
      }
      bayarPakai = skor === 3 ? "kuis, hadiah martabak telur" : "kuis, hukuman post story";
      await ucap("caca", komentar + "Skor " + skor + "/3. " + (skor === 3 ? "Hadiahnya: aku jajanin martabak telur." : "Hukumannya: post foto kita di story."), ["Cetak struk"]);
      d.remove(); selesai();
    })();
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
    if (!dekat && jarak({ x: 6.5, z: 7 }) < 2.8 && troli.length >= MIN && strip) dekat = "kasir";
    if (!dekat && jarak({ x: -6.5, z: 7 }) < 3) dekat = "booth";
    const act = $("t-act");
    act.disabled = !main || !dekat;
    act.textContent = dekat === "booth" ? "Foto 📸" : dekat === "kasir" ? "Bayar 💳" : dekat ? "Ambil " + (dekat === hati ? "💛" : dekat.b[1]) : "Ambil";
    items.forEach((o, i) => o.obj.position.y = 2 + Math.sin(t / 350 + i) * 0.12);
    ren.render(scene, cam);
  }
  requestAnimationFrame(loop);
}
})();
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
["pointerdown", "touchend", "click"].forEach(n => addEventListener(n, bukaSuara, { capture: true, passive: true }));
function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda;
  o.type = tipe; o.frequency.value = f;
  g.gain.setValueAtTime(0.3, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
}
const belPintu = () => [784, 988, 1175, 988, 1568].forEach((f, i) => bunyi(f, 0.45, "sine", i * 0.17));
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

let dipungut = 0, strip = null, topping = "", skor = 0, skorAdu = null;
const P = {k:"#2a1a3e",r:"#ff3b3b",p:"#ff8fb3",s:"#ffd0aa",h:"#3b2216",b:"#2f6bff",y:"#ffd60a",w:"#fff",o:"#c58bff",l:"#ffd1e6",l:"#d3b3ff",q:"#ff5fa8"};
function sprite(rows) {
  const lebar = Math.max(...rows.map(r => r.length)), c = document.createElement("canvas");
  c.width = (lebar + 2) * 8; c.height = (rows.length + 2) * 8;
  const x = c.getContext("2d"), ada = (i, j) => P[(rows[j] || "")[i]];
  for (let j = -1; j <= rows.length; j++) for (let i = -1; i <= lebar; i++) {
    const w = ada(i, j) || ((ada(i - 1, j) || ada(i + 1, j) || ada(i, j - 1) || ada(i, j + 1)) && P.k);
    if (w) { x.fillStyle = w; x.fillRect((i + 1) * 8, (j + 1) * 8, 8, 8); }
  }
  return c;
}
const S = {
  mpui: sprite([".rr......rr.","rpprrrrrrppr",".rrrrrrrrrr.",".rkwrrrrkwr.",".rrrpppprrr.",".rrrpkkprrr.","..rrrppprr..","..rrrrrrrr..",".rrrppppprr.",".rr.rrrr.rr.","...rr..rr..."]),
  fai: sprite(["....hhhhhh....","..hhhhhhhhhh..",".hhhhhhhhhhhh.",".hhhsssshhshh.",".hssssssssssh.",".sskwsssskwss.",".sskksssskkss.",".sppsskksspps.","..ssssssssss..","....bbwwbb....","..sbbbbbbbbs..","....bbbbbb....","....kk..kk...."]),
  caca: sprite([".....oooooo.....","...ooooooooow...","..ooooooooowyw..","..oosssssssswo..",".oossssssssssoo.",".osksssssssskso.",".osswksssswksso.",".osskksssskksso.",".osppssrrssppso.","..oossssssssoo..","..qqooooooooqq..",".qqqqooooooqqqq.",".qqwqqqyyqqqwqq.",".ssqqqqqqqqqqss.","...qlqqllqqlq...",".qqlqqlqqlqqlqq.",".....kk..kk....."])
};
const NAMA = { fai: "Fai", caca: "Caca", mpui: "Mpui" };
const gambarSprite = (n, w) => `<span style="display:inline-block;text-align:center;font-size:12px"><b style="display:block;background:#fff;border:2px solid #2a1a3e;border-radius:10px;padding:0 6px;margin-bottom:4px">${NAMA[n]} ♥</b><img alt="${NAMA[n]}" width="${w}" style="image-rendering:pixelated" src="${S[n].toDataURL()}"></span>`;
const dunia = () => [0,1,2].map(i => `<i class="awan" style="top:${6+i*17}%;animation-duration:${14+i*6}s;animation-delay:-${i*7}s"></i>`).join("") + [8,76,86].map((l,i) => `<i class="blok" style="left:${l}%;top:${[18,12,58][i]}%">★</i>`).join("") + `<i class="bukit" style="left:-60px"></i><i class="bukit" style="right:-70px"></i>`;
function gantiNama() {
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) if (!n.parentNode.closest("script,style")) n.nodeValue = n.nodeValue.replace(/Fairuz( Azri)?/gi, "Fai").replace(/Tasya/gi, "Caca").replace(/TOKO TEMU( • LAB QC)?/gi, "NENG’MART");
  document.title = "Neng’mart";
}
gantiNama();

function intro(mulaiBelanja) {
  const d = document.createElement("div");
  d.id = "t-intro";
  document.getElementById("toko").append(d);
  d.innerHTML = `${dunia()}<div class="judul">NENG’<br>MART</div>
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
    d.innerHTML = `${dunia()}<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Fai 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Wajib foto berdua di PHOTOBOOTH.\n5. Jawab 3 kuis Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
    b.hidden = false;
  };
}

function jalan(d, selesaiJalan) {
  d.innerHTML = `<canvas width="300" height="420" style="position:static;width:min(300px,82vw);height:auto;border:3px solid #2a1a3e"></canvas><div class="kartu"><p></p></div><div style="display:flex;gap:40px"><button class="batu">◀</button><button class="batu">▶</button></div>`;
  const x = d.querySelector("canvas").getContext("2d"), p = d.querySelector("p"), say = t => ketik(p, t);
  let lane = 1, dist = 0, benda = [], spawn = 0, wait = 0, lit = false, hit = 0, lalu = performance.now();
  dipungut = 0;
  const pindah = n => { lane = Math.max(0, Math.min(2, lane + n)); bunyi(300, 0.06); };
  d.querySelectorAll("button").forEach((b, i) => b.onclick = () => pindah(i ? 1 : -1));
  const tombol = e => { if (e.key === "ArrowLeft") pindah(-1); if (e.key === "ArrowRight") pindah(1); };
  addEventListener("keydown", tombol);
  const box = (w, a, b, pw, ph) => { x.fillStyle = w; x.fillRect(a, b, pw, ph); };
  const car = (a, b, w) => { box(P.k,a-26,b+8,52,18); box(P.k,a-26,b+48,52,18); box(P.k,a-23,b-3,46,80); box(w,a-20,b,40,74); box("#bdf0ff",a-15,b+16,30,18); box(P.y,a-16,b+2,8,6); box(P.y,a+8,b+2,8,6); };
  const tulis = (t, a, b, u, w) => { x.font = `bold ${u}px Silkscreen, monospace`; x.textAlign = "center"; x.fillStyle = w; x.fillText(t, a, b); };
  const gedung = (a, b, w, i) => {
    box(P.k,a,b,w,92); box(["#ff8fb3","#ffd60a","#9b5cff","#38c8ff","#ff9f1c"][i],a+2,b+2,w-4,88);
    for (let j = 0; j < 2; j++) for (let n = 8; n < w - 12; n += 22) box("#fff",a+n,b+10+j*22,12,13);
    for (let n = 2; n < w - 2; n += 8) box(n % 16 < 8 ? "#fff" : P.r,a+n,b+56,8,9);
    tulis(["KOPI","ROTI","FOTO","ES","BUNGA"][i],a+w/2,b+82,10,P.k);
  };
  let p01 = 0, awal = 0;
  say("Mpui: Sabuk pengaman dulu. Aku sudah, walau kependekan.");
  (function frame(now) {
    const k = Math.max(0, Math.min(3, (now - lalu) / 16.7)); lalu = now;
    if (!lit && dist >= 50) { lit = true; wait = 200; say("Mpui: Lampu merah. Waktu yang pas buat pura-pura nggak saling lirik."); }
    if (wait > 0) { wait -= k; if (wait <= 0) { bunyi(880, 0.2); say("Lampu hijau. Neng’mart ada di kanan jalan."); } }
    else if (dist < 100) {
      dist = Math.min(100, dist + 0.09 * k); spawn -= k; hit -= k;
      if (spawn <= 0 && dist < 85) { spawn = 55; benda.push({ l: Math.random() * 3 | 0, y: -90, h: Math.random() < 0.4 }); }
      benda.forEach(o => {
        o.y += 3.6 * k;
        if (!o.done && o.l === lane && o.y > (o.h ? 300 : 250) && o.y < 390) {
          o.done = 1;
          if (o.h) { dipungut++; bunyi(1046, 0.12); }
          else if (hit <= 0) { hit = 60; bunyi(90, 0.3); say("Mpui: Itu mobil orang, bukan mainan."); }
        }
      });
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Fai."); }
    } else if (p01 < 1) { p01 = Math.min(1, p01 + 0.008 * k); if ((p01 * 12 | 0) % 2) bunyi(700, 0.02); }
    box("#d9d4e8",0,0,300,420); box("#575075",40,0,180,420);
    for (let y = (dist * 40) % 60 - 60; y < 420; y += 60) { box("#fff",98,y,4,30); box("#fff",158,y,4,30); }
    const geser = dist * 14;
    for (let n = -1; n < 5; n++) {
      const y = n * 100 + geser % 100, i = ((n - Math.floor(geser / 100)) % 5 + 5) % 5;
      gedung(0,y,36,i); if (dist < 90) gedung(228,y,72,(i + 2) % 5);
    }
    if (dist >= 90) {
      box("#575075",220,190,80,80); tulis("P",284,264,18,"#fff");
      box(P.k,222,60,78,128); box("#fffaf0",225,63,75,122);
      for (let i = 0; i < 9; i++) box(i % 2 ? "#fff" : P.q,225 + i * 8.4,96,8.4,16);
      tulis("NENG’MART",262,86,11,P.k); box("#38c8ff",246,134,32,51); x.drawImage(S.caca,252,148,22,24);
    }
    benda.forEach(o => { if (!o.h) car(70 + o.l * 60, o.y, P.b); else if (!o.done) tulis("♥",70 + o.l * 60,o.y,30,P.r); });
    const e = p01 * p01 * (3 - 2 * p01), cx = dist < 100 ? 70 + lane * 60 : awal + (258 - awal) * e;
    x.save(); x.translate(cx, 357 - 127 * e); x.rotate(e * Math.PI / 2);
    car(0,-37,hit > 0 && (hit / 6 | 0) % 2 ? "#fff" : P.r); x.drawImage(S.mpui,-15,-3,30,28); x.restore();
    for (let i = 0; i < 3; i++) { const a = (now / (40 + i * 15) + i * 130) % 380 - 60, b = 28 + i * 34; x.globalAlpha = 0.85; box("#fff",a,b,54,14); box("#fff",a+12,b-10,28,12); x.globalAlpha = 1; }
    box(P.k,100,4,100,22); tulis("Hati: " + dipungut,150,20,14,"#fff");
    if (wait > 0) { box(P.k,244,200,30,70); box(P.r,251,208,16,16); box("#555",251,240,16,16); }
    if (p01 < 1) return d.contains(p) && requestAnimationFrame(frame);
    removeEventListener("keydown", tombol);
    say("Sampai! Parkirnya lurus. Mpui terharu.");
    const b = document.createElement("button");
    b.className = "batu"; b.textContent = "Masuk toko 🔔";
    d.lastElementChild.replaceWith(b);
    b.onclick = async () => {
      b.remove(); belPintu();
      await say("Selamat datang di Neng’mart! Selamat belanja, Fai 💖");
      setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
    };
  })(lalu);
}

const STIKER = {
  hati: sprite([".rr.rr.","rpprrrr","rprrrrr","rrrrrrr",".rrrrr.","..rrr..","...r..."]),
  bintang: sprite(["...y...","..yyy..","yyywyyy",".yyyyy.",".yy.yy.","yy...yy"]),
  mahkota: sprite(["y...y...y","yy.yyy.yy","yyyyyyyyy","yryybyyry","yyyyyyyyy"]),
  kacamata: sprite(["kkkk.....kkkk","kbwkkkkkkkbwk","kbbk.....kbbk",".kk.......kk."]),
  pita: sprite(["qq.....qq","qqqq.qqqq","qqqqrqqqq","qqqq.qqqq","qq.....qq"]),
  mpui: S.mpui
};
function photobooth(beres) {
  const d = document.createElement("div"); d.id = "booth"; root.append(d);
  d.innerHTML = `<div class="atap">PHOTOBOOTH</div><p>Pose 1 dari 2: senyum paling ganteng dan cantik</p><canvas width="480" height="360"></canvas><div class="a"></div>`;
  const c = d.querySelector("canvas"), g = c.getContext("2d"), p = d.querySelector("p"), video = document.createElement("video");
  let hasil = [], gambar = null, alur = null, sibuk = false, hidup = true;
  const matikan = () => { hidup = false; if (alur) alur.getTracks().forEach(t => t.stop()); };
  function lukis() {
    if (!hidup) return;
    const src = gambar || video, w = src.videoWidth || src.width, h = src.videoHeight || src.height;
    g.fillStyle = "#ffb3c7"; g.fillRect(0, 0, 480, 360);
    if (w && h) {
      const k = Math.max(480 / w, 360 / h);
      g.save(); if (!gambar) { g.translate(480, 0); g.scale(-1, 1); }
      g.drawImage(src, 240 - w * k / 2, 180 - h * k / 2, w * k, h * k); g.restore();
    }
    requestAnimationFrame(lukis);
  }
  const jepret = document.createElement("button");
  jepret.textContent = "Jepret 📸"; d.querySelector(".a").append(jepret);
  jepret.onclick = async () => {
    if (sibuk) return;
    if (!gambar && !video.videoWidth) { p.textContent = "Fotonya belum ada. Izinkan kamera atau pilih foto dulu."; return; }
    sibuk = true;
    for (const n of [3, 2, 1]) { p.textContent = n + "..."; bunyi(520 + (3 - n) * 200, 0.15); await new Promise(ok => setTimeout(ok, 800)); }
    const salin = document.createElement("canvas"); salin.width = 480; salin.height = 360; salin.getContext("2d").drawImage(c, 0, 0);
    hasil.push(salin); bunyi(1500, 0.2); c.animate([{ filter: "brightness(3)" }, { filter: "none" }], 350);
    gambar = null; sibuk = false;
    if (hasil.length < 2) p.textContent = "Pose 2 dari 2: muka paling konyol, dilarang jaim";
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
    video.muted = true; video.playsInline = true;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }).then(a => { alur = a; if (!hidup) return matikan(); video.srcObject = a; video.play(); }).catch(cadangan);
  } else cadangan();
}

function editor(d, foto, beres) {
  d.innerHTML = `<p>Hias stripnya. Tambah stiker atau teks, lalu geser pakai jari.</p><canvas class="strip" width="540" height="960"></canvas><div class="s"></div><div class="t"><input maxlength="24" placeholder="Tulis teks lucu"></div><div class="u"></div><div class="f"></div><div class="a"></div>`;
  const c = d.querySelector("canvas"), x = c.getContext("2d"), dasar = document.createElement("canvas"), y = dasar.getContext("2d");
  dasar.width = 540; dasar.height = 960;
  let benda = [], aktif = null, geser = null;
  const tombol = (w, t, fn) => { const b = document.createElement("button"); b.textContent = t; b.onclick = () => { bunyi(660, 0.08); fn(); gambar(); }; d.querySelector(w).append(b); return b; };
  let bingkaiWarna = "#ff8fb3", saring = null;
  function susun(filter) {
    y.fillStyle = bingkaiWarna; y.fillRect(0, 0, 540, 960);
    y.fillStyle = "rgba(255,255,255,.28)";
    for (let i = 0; i < 540; i += 30) for (let j = 0; j < 960; j += 30) if ((i + j) % 60 === 0) y.fillRect(i, j, 30, 30);
    for (let i = 0; i < 9; i++) { y.fillStyle = i % 2 ? "#fff" : "#ffd60a"; y.fillRect(i * 60, 0, 60, 24); y.beginPath(); y.arc(i * 60 + 30, 24, 30, 0, Math.PI); y.fill(); }
    y.textAlign = "center"; y.lineJoin = "round"; y.font = "bold 46px Silkscreen, monospace"; y.lineWidth = 10; y.strokeStyle = "#2a1a3e"; y.fillStyle = "#ffd60a";
    y.strokeText("NENG’MART", 270, 89); y.fillText("NENG’MART", 270, 89);
    foto.forEach((h, n) => {
      y.fillStyle = "#2a1a3e"; y.fillRect(38, 106 + n * 384, 476, 366); y.fillStyle = "#fff"; y.fillRect(32, 100 + n * 384, 476, 366); y.drawImage(h, 40, 108 + n * 384, 460, 345);
      if (!filter) return;
      const im = y.getImageData(40, 108 + n * 384, 460, 345), a = im.data;
      for (let i = 0; i < a.length; i += 4) { const [r, gg, b] = filter(a[i], a[i + 1], a[i + 2]); a[i] = r; a[i + 1] = gg; a[i + 2] = b; }
      y.putImageData(im, 40, 108 + n * 384);
    });
    [[14, 96], [430, 480]].forEach(([a, b]) => { y.fillStyle = "rgba(56,200,255,.85)"; y.save(); y.translate(a + 48, b + 12); y.rotate(a < 100 ? -0.6 : 0.5); y.fillRect(-52, -13, 104, 26); y.restore(); });
    y.fillStyle = "#2a1a3e"; y.fillRect(70, 874, 400, 74); y.fillStyle = "#fff"; y.font = "bold 34px Silkscreen, monospace"; y.fillText("BUKTI KETEMU", 270, 912);
    y.fillStyle = "#ffd60a"; y.font = "bold 17px Silkscreen, monospace"; y.fillText("PHOTOBOOTH • " + new Date().toLocaleDateString("id-ID"), 270, 938);
    y.imageSmoothingEnabled = false;
    y.drawImage(STIKER.mpui, 2, 872, 72, 67); y.drawImage(STIKER.bintang, 468, 890, 60, 52); y.drawImage(STIKER.hati, 482, 58, 44, 44); y.drawImage(STIKER.pita, 14, 56, 64, 40);
    y.imageSmoothingEnabled = true;
  }
  function gambar(polos) {
    x.drawImage(dasar, 0, 0);
    benda.forEach(o => {
      x.imageSmoothingEnabled = false;
      x.save(); x.translate(o.x, o.y); x.rotate(o.r || 0);
      if (o.teks) {
        x.font = `bold ${o.u * 0.4}px Silkscreen, monospace`; x.textAlign = "center"; x.textBaseline = "middle";
        o.w = x.measureText(o.teks).width; o.h = o.u * 0.5;
        x.lineJoin = "round"; x.lineWidth = o.u * 0.1; x.strokeStyle = "#2a1a3e"; x.strokeText(o.teks, 0, 0); x.fillStyle = o.warna; x.fillText(o.teks, 0, 0);
      } else { const t = STIKER[o.n]; o.w = o.u; o.h = o.u * t.height / t.width; x.drawImage(t, -o.w / 2, -o.h / 2, o.w, o.h); }
      if (o === aktif && polos !== true) { x.setLineDash([10, 8]); x.lineWidth = 4; x.strokeStyle = "#fff"; x.strokeRect(-o.w / 2 - 6, -o.h / 2 - 6, o.w + 12, o.h + 12); x.setLineDash([]); }
      x.restore();
    });
  }
  const tambah = o => { aktif = { x: 270, y: 290 + (benda.length % 5) * 80, u: 110, ...o }; benda.push(aktif); };
  Object.keys(STIKER).forEach(n => tombol(".s", "", () => tambah({ n })).append(Object.assign(new Image(), { src: STIKER[n].toDataURL(), height: 26, alt: n })));
  const input = d.querySelector("input");
  [["Teks kuning", "#ffd60a"], ["Teks pink", "#ff8fb3"], ["Teks putih", "#ffffff"]].forEach(([n, warna]) => tombol(".t", n, () => { tambah({ teks: input.value.trim() || "BUKTI KETEMU", warna, u: 120 }); input.blur(); }));
  tombol(".u", "Besarkan", () => { if (aktif) aktif.u *= 1.2; });
  tombol(".u", "Kecilkan", () => { if (aktif) aktif.u /= 1.2; });
  tombol(".u", "↺ Miring", () => { if (aktif) aktif.r = (aktif.r || 0) - Math.PI / 12; });
  tombol(".u", "Miring ↻", () => { if (aktif) aktif.r = (aktif.r || 0) + Math.PI / 12; });
  tombol(".u", "Hapus", () => { benda = benda.filter(o => o !== aktif); aktif = null; });
  [["Asli", null], ["Permen", (r, g, b) => [r * 1.12 + 18, g, b * 1.1 + 16]], ["Senja", (r, g, b) => [r * 1.2 + 10, g, b * 0.75]], ["Hitam putih", (r, g, b) => { const v = r * 0.3 + g * 0.6 + b * 0.1 + 8; return [v, v, v]; }]].forEach(([n, fn]) => tombol(".f", n, () => { saring = fn; susun(fn); }));
  [["Pink", "#ff8fb3"], ["Langit", "#38c8ff"], ["Ungu", "#9b5cff"], ["Malam", "#2a1a5e"]].forEach(([n, w]) => tombol(".f", "Bingkai " + n, () => { bingkaiWarna = w; susun(saring); }));
  const titik = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 540 / r.width, (e.clientY - r.top) * 960 / r.height]; };
  c.onpointerdown = e => {
    const [px, py] = titik(e);
    aktif = [...benda].reverse().find(o => { const a = -(o.r || 0), dx = px - o.x, dy = py - o.y; return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) < o.w / 2 + 20 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) < o.h / 2 + 20; }) || null;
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
  const r = baca("tokotemu_qc_review_v1", null), kupon = Object.keys(baca("tokotemu_qc_coupons_v1", {})).length;
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const x = c.getContext("2d"), box = (w, a, b, pw, ph) => { x.fillStyle = w; x.fillRect(a, b, pw, ph); };
  const text = (t, a, b, u, w = P.k, max = 900) => { x.fillStyle = w; x.textAlign = "center"; x.font = `bold ${u}px Silkscreen, monospace`; x.fillText(t, a, b, max); };
  const tile = (w, a, b, pw, ph) => { box(P.k,a+10,b+10,pw,ph); box(P.k,a,b,pw,ph); box(w,a+6,b+6,pw-12,ph-12); };
  box("#38c8ff",0,0,1080,1920);
  [[30,300],[900,230],[870,1090],[20,1420]].forEach(([a,b]) => { box("#fff",a,b,160,44); box("#fff",a+36,b-32,86,34); });
  for (let i = 0; i < 1080; i += 60) { box("#3ddc4f",i,1840,60,30); box("#b8692e",i,1870,60,50); }
  x.font = "bold 120px Silkscreen, monospace"; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = 22; x.strokeStyle = P.k; x.strokeText("NENG’MART",540,160,980);
  text("NENG’MART",540,160,120,"#ffd60a",980);
  tile("#ff5fa8",190,200,700,62); text("WRAPPED FAI & CACA",540,244,36,"#fff");
  x.save(); x.translate(300,700); x.rotate(-0.03);
  box(P.k,-232,-408,484,836); box("#fff",-244,-420,484,836);
  if (strip) x.drawImage(strip,-227,-403,450,800);
  x.restore(); x.imageSmoothingEnabled = false;
  [["#ffd60a",troli.length,"barang dibawa"],["#ff8fb3",dipungut,"hati di jalan"],["#3ddc4f",kupon+"/4","kupon diklaim"],["#fffaf0",rahasia ? "KETEMU" : "NGUMPET","hati emas"]].forEach(([w,v,l],i) => { const b = 300 + i * 205; tile(w,600,b,400,180); text(String(v),800,b+95,68,P.k,360); text(l,800,b+145,28,P.k,360); });
  text("PENGHARGAAN HARI INI",540,1195,40,P.k);
  [["#9b5cff","fai","Cowok Terganteng"],["#ff5fa8","caca","Kasir Tercantik"],["#ff9f1c","mpui","Manajer Ngemil"]].forEach(([w,n,l],i) => { const a = 80 + i * 315; tile(w,a,1220,290,240); x.drawImage(S[n],a+80,1240,130,140); text(l,a+145,1430,27,"#fff",260); });
  tile("#fffaf0",80,1490,920,330);
  x.fillStyle = "#e89a2c"; x.beginPath(); x.arc(200,1630,80,Math.PI,0); x.fill(); box("#a85d14",120,1630,160,22);
  [150,190,235].forEach((a,i) => box(i % 2 ? "#3ddc4f" : "#ffd60a",a,1590,18,18));
  text("Dibayar pakai " + bayarPakai,630,1555,34,P.k,680);
  text("Kuis tentang Caca: " + skor + "/3",630,1615,34,P.r,680);
  text(r ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "LOLOS UJI KANGEN",630,1680,44,P.r,680);
  text("“" + (r ? r.message : "Ketemu lagi, jangan cuma wacana").replace(/\s+/g, " ").slice(0, 70) + "”",630,1745,28,P.k,680);
  if (skorAdu) text("Adu: Fai " + skorAdu.fai + ", Caca " + skorAdu.caca,630,1795,28,"#9b5cff",680);
  c.toBlob(async blob => {
    const file = new File([blob], "wrapped-neng-mart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); }
      catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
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
  ["Martabak Telur", "🍳", -5, -10, "Traktiran dari Caca. Telurnya dobel."],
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
css.textContent += `
#toko #t-tanya{height:auto;max-height:76%;overflow:auto;top:12%;border-radius:32px}
#toko #t-tanya p{min-height:3.2em}
.awan,.blok,.bukit{position:absolute;z-index:-1;font-style:normal}
.awan{width:110px;height:34px;border-radius:30px;background:#fff;box-shadow:24px -16px 0 -2px #fff;animation:lewat linear infinite}
@keyframes lewat{from{left:-150px}to{left:110%}}
.blok{width:38px;height:38px;line-height:32px;background:#ffb000;border:3px solid #2a1a3e;color:#fff;animation:naik .8s infinite alternate}
@keyframes naik{to{translate:0 -12px}}
.bukit{bottom:24%;width:220px;height:110px;border-radius:120px 120px 0 0;background:#1fbf5a}`;
css.textContent += `
#booth{position:absolute;inset:0;z-index:50;overflow:auto;touch-action:pan-y;background:#ffd1e8;display:flex;flex-direction:column;align-items:center;gap:8px;padding:12px;text-align:center;font-size:12px}
#booth>*{flex-shrink:0}
#booth p{margin:0}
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
  `🛍️ ${troli.length} barang ${troli.map(b => b[1]).join("")}${rahasia ? "💛" : ""} | ${troli.length < MIN ? "ambil " + (MIN - troli.length) + " lagi" : (strip ? "ke KASIR yuk!" : "foto dulu di PHOTOBOOTH 📸")}`;
const say = t => ketik($("t-msg"), t);
info();

// struk bergaya blok pixel, warnanya sama dengan mart
function temaStruk() {
  const t = document.createElement("style");
  t.textContent = `
html,body{background:#38c8ff!important}
.meadow-decor::after{content:"";position:absolute;left:0;right:0;bottom:0;height:46px;background:linear-gradient(#3ddc4f 0 16px,#b8692e 16px)}
.sfx-btn,.ctrl-btn{background:#ffd60a!important;border:3px solid #2a1a3e!important;box-shadow:inset 0 -4px 0 #e6a800,4px 4px 0 #2a1a3e!important;color:#2a1a3e!important;font-family:Silkscreen,monospace}
.printer-body{background:#9b5cff;border:4px solid #2a1a3e;box-shadow:inset 0 5px 0 #c58bff,inset 0 -6px 0 #7a4bd1,6px 6px 0 #2a1a3e}
.printer-brand,.printer-leds{color:#fff}
.printer-wood-trim{border-color:#2a1a3e;background:repeating-linear-gradient(90deg,#ff5fa8 0 16px,#ffd60a 16px 32px)}
.receipt-paper{border:4px solid #2a1a3e;border-bottom:0;box-shadow:8px 8px 0 #2a1a3e;color:#2a1a3e}
.receipt-inner::before{content:"";display:block;height:22px;margin:-20px -18px 16px;border-bottom:4px solid #2a1a3e;background:repeating-linear-gradient(90deg,#ff5fa8 0 24px,#fff 24px 48px)}
.store-title{font-size:26px;color:#ffd60a;text-shadow:2px 0 #2a1a3e,-2px 0 #2a1a3e,0 2px #2a1a3e,0 -2px #2a1a3e,0 5px #ff5fa8}
.store-subtitle,.meta-key,.item-name,.section-title{color:#2a1a3e;font-weight:700}
.meta-grid,.care-label,.jukebox-box,.review-box,.coupon-card,.scratch-wrap,.saved-slip,.route-badge{border:3px solid #2a1a3e!important;box-shadow:4px 4px 0 #2a1a3e!important;border-radius:0}
.meta-grid{background:#fff3a8}.care-label{background:#d9f4ff}.jukebox-box{background:#ffd1e8}.review-box{background:#e6d4ff}
.route-badge{background:#3ddc4f;color:#2a1a3e}
.coupon-card{background:#d9ffdf}.coupon-card:nth-child(2n){background:#ffd1e8}
.coupon-btn,.submit-ps-btn,.play-btn{background:#ff5fa8;border:3px solid #2a1a3e;box-shadow:inset 0 -4px 0 #d4006a,3px 3px 0 #2a1a3e}
.scratch-wrap{background:#ffd60a}
.pixel-divider{border-top:6px dotted #ff5fa8}
.item-name{min-width:0;overflow-wrap:anywhere}`;
  document.head.append(t);
  const decor = document.querySelector(".meadow-decor");
  if (decor) decor.innerHTML = dunia().replace(/<i class="bukit"[^>]*><\/i>/g, "");
  const emblem = document.querySelector(".header-emblem");
  if (emblem) emblem.innerHTML = gambarSprite("fai", 46) + gambarSprite("mpui", 46) + gambarSprite("caca", 46);
  if (typeof initScratchCard !== "function") return;
  // penutup gosok jadi blok warna-warni; tidak tergambar ulang saat layar HP cuma berubah tinggi
  let lebarLama = 0;
  window.drawCobblestoneCover = () => {
    const w = scratchStage.clientWidth, h = scratchStage.clientHeight;
    if (!w || w === lebarLama) return;
    lebarLama = w;
    scratchCanvas.width = w; scratchCanvas.height = h;
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    for (let y = 0; y < h; y += 18) for (let x = 0; x < w; x += 18) {
      sCtx.fillStyle = ["#ff8fb3", "#c58bff", "#ff5fa8", "#9b5cff"][(x / 18 + y / 18 * 3) % 4];
      sCtx.fillRect(x, y, 18, 18);
      sCtx.fillStyle = "rgba(255,255,255,.4)"; sCtx.fillRect(x + 2, y + 2, 12, 3);
    }
    sCtx.fillStyle = "#2a1a3e"; sCtx.fillRect(w / 2 - 92, h / 2 - 20, 184, 40);
    sCtx.fillStyle = "#ffd60a"; sCtx.font = "bold 14px Silkscreen, monospace"; sCtx.textAlign = "center"; sCtx.textBaseline = "middle";
    sCtx.fillText("GOSOK DI SINI!", w / 2, h / 2);
  };
  initScratchCard();
}

function selesai() {
  const list = document.querySelector(".items-list");
  if (!list) {
    root.remove(); document.body.style.overflow = "";
    document.body.insertAdjacentHTML("afterbegin", "<p style='padding:20px;font-weight:700'>Struknya nggak ketemu. Pastikan index.html yang dipakai adalah halaman struk asli.</p>");
    return;
  }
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
  simpan.textContent = "📸 Wrapped buat story";
  simpan.style.cssText = "margin-bottom:14px;background:#ff3d94;color:#fff;font-size:12px";
  simpan.onclick = () => kartuStory(baris);
  document.querySelector(".page-wrap").prepend(simpan);
  const sfx = document.getElementById("sfxToggle");
  if (sfx && sfx.getAttribute("aria-pressed") !== "true") sfx.click();
  gantiNama();
  temaStruk();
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
  ren.setPixelRatio(0.6);
  ren.domElement.style.imageRendering = "pixelated";
  ren.shadowMap.enabled = true;
  ren.shadowMap.type = T.BasicShadowMap;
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
  sun.castShadow = true;
  sun.shadow.mapSize.set(512, 512);
  Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16 });
  scene.add(sun);

  const solid = [];
  const mat = c => new T.MeshLambertMaterial({ color: c });
  function box(w, h, d, c, x, y, z, parent = scene) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat(c));
    m.position.set(x, y, z);
    m.castShadow = h > 0.25; m.receiveShadow = true;
    if (Math.max(w, h, d) > 0.3) m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry), new T.LineBasicMaterial({ color: "#2a1a3e" })));
    parent.add(m);
    return m;
  }
  function teks(isi, w, h, x, y, z, bg = "") {
    const c = document.createElement("canvas");
    const gambarKecil = !/[A-Za-z]/.test(isi);
    c.width = gambarKecil ? 24 : w * 128; c.height = gambarKecil ? 24 : h * 128;
    const g = c.getContext("2d");
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); }
    if (bg) { g.lineWidth = 14; g.strokeStyle = "#2a1a3e"; g.strokeRect(0, 0, c.width, c.height); g.strokeStyle = "#ffd60a"; g.lineWidth = 6; g.strokeRect(10, 10, c.width - 20, c.height - 20); }
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `bold ${c.height * 0.65}px Silkscreen, monospace`;
    g.fillText(isi, c.width / 2, c.height / 2, c.width * 0.95);
    const s = new T.Sprite(new T.SpriteMaterial({ map: Object.assign(new T.CanvasTexture(c), { magFilter: T.NearestFilter, minFilter: T.NearestFilter }), alphaTest: 0.4 }));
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
    const p = new T.Mesh(new T.PlaneGeometry(w, 4), new T.MeshLambertMaterial({ map: (() => {
      const c = document.createElement("canvas"); c.width = c.height = 16;
      const g = c.getContext("2d");
      g.fillStyle = "#b58cff"; g.fillRect(0, 0, 16, 16); g.fillStyle = "#c6a4ff"; g.fillRect(0, 0, 8, 16);
      g.fillStyle = "#ff8fb3"; [[2, 5, 1, 2], [3, 6, 2, 2], [5, 5, 1, 2], [4, 8, 1, 1]].forEach(r => g.fillRect(...r));
      g.fillStyle = "#7a4bd1"; g.fillRect(0, 13, 16, 3);
      const t = new T.CanvasTexture(c); t.magFilter = T.NearestFilter; t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(w / 2, 2); return t;
    })() }));
    p.position.set(x, 2, z);
    p.rotation.y = r;
    scene.add(p);
  });
  teks("NENG’MART", 6, 1, 0, 4, -11.8, "#00c46a");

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
    const alas = new T.Mesh(new T.CircleGeometry(0.45, 8), new T.MeshBasicMaterial({ color: "#2a1a3e", transparent: true, opacity: 0.3 }));
    alas.rotation.x = -Math.PI / 2; alas.position.set(x, z === -10 ? 1.22 : 0.02, z); scene.add(alas);
    return { b, x, z, obj: teks(emoji, 1, 1, x, 2, z) };
  });
  const hati = { x: -8.8, z: -10.8, obj: teks("💛", 0.8, 0.8, -8.8, 0.8, -10.8) };
  box(1, 2, 0.6, "#d4006a", -8.8, 1, -9.6); halang(-8.8, -9.6, 1, 0.6);

  function orang(baju, celana, rambut, x, z, hijab) {
    const g = new T.Group();
    const kaki = [-0.18, 0.18].map(px => {
      const p = new T.Group();
      p.position.set(px, 0.7, 0);
      box(0.32, 0.7, 0.35, celana, 0, -0.35, 0, p);
      g.add(p);
      return p;
    });
    box(0.75, 0.8, 0.42, baju, 0, 1.1, 0, g);
    [-0.5, 0.5].forEach(px => {
      box(0.23, hijab ? 0.66 : 0.75, 0.3, hijab ? baju : "#e8b48c", px, hijab ? 1.15 : 1.1, 0, g);
      if (hijab) { box(0.27, 0.07, 0.34, "#ffffff", px, 0.82, 0, g); box(0.18, 0.14, 0.22, "#f0c29c", px, 0.72, 0, g); }
    });
    box(0.7, 0.65, 0.65, "#f0c29c", 0, 1.83, 0, g);
    box(0.76, 0.22, 0.72, rambut, 0, 2.22, 0, g);
    box(0.76, 0.6, 0.15, rambut, 0, 1.9, -0.36, g);
    [-0.16, 0.16].forEach(px => box(0.1, 0.1, 0.05, "#2c2825", px, 1.87, 0.34, g));
    box(0.22, 0.06, 0.05, "#ff2e63", 0, 1.66, 0.34, g);
    [-0.24, 0.24].forEach(px => box(0.14, 0.09, 0.04, "#ff8fb3", px, 1.73, 0.34, g));
    if (hijab) {
      box(0.86, 0.3, 0.82, "#c58bff", 0, 2.24, -0.02, g);
      [-0.4, 0.4].forEach(px => box(0.14, 0.75, 0.74, "#c58bff", px, 1.79, 0, g));
      box(0.86, 0.85, 0.16, "#c58bff", 0, 1.78, -0.38, g);
      box(0.9, 0.3, 0.72, "#c58bff", 0, 1.39, 0.02, g);
      box(0.92, 0.34, 0.6, baju, 0, 0.66, 0, g);
      box(1.08, 0.3, 0.74, baju, 0, 0.36, 0, g);
      box(1.12, 0.09, 0.78, "#ffffff", 0, 0.19, 0, g);
      [-0.17, 0.17].forEach(px => {
        box(0.16, 0.18, 0.03, "#2a1a3e", px, 1.87, 0.365, g);
        box(0.06, 0.06, 0.02, "#ffffff", px + 0.03, 1.91, 0.39, g);
        box(0.2, 0.04, 0.03, "#2a1a3e", px * 1.12, 1.98, 0.37, g);
      });
      [0.2, 0.38].forEach(px => box(0.16, 0.17, 0.08, "#ff2e63", px, 2.34, 0.41, g));
      box(0.08, 0.08, 0.1, "#ffd60a", 0.29, 2.34, 0.43, g);
    } else {
      box(0.72, 0.1, 0.14, rambut, 0, 2.17, 0.33, g);
      box(0.3, 0.1, 0.3, rambut, 0.1, 2.3, 0.1, g);
    }
    g.position.set(x, 0, z);
    g.scale.setScalar(1.12);
    scene.add(g);
    return { g, kaki };
  }
  const aku = orang("#2f7bff", "#3b3b55", "#2c2825", 0, 8);
  orang("#ff5fa8", "#d4006a", "#4a2c17", 6.5, 5.7, true);
  aku.g.add(teks("Fai ♥", 1.6, 0.4, 0, 2.85, 0, "#2f7bff"));

  function bingkai(x, z, r, judul, siapa, warna) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 256;
    const g = c.getContext("2d");
    g.fillStyle = "#ffd60a"; g.fillRect(0, 0, 320, 256);
    g.fillStyle = warna; g.fillRect(14, 14, 292, 228);
    g.imageSmoothingEnabled = false;
    siapa.forEach((n, i) => g.drawImage(S[n], 160 - siapa.length * 55 + i * 110, 40, 100, 118));
    g.fillStyle = "#fff"; g.fillRect(24, 180, 272, 50);
    g.fillStyle = "#2a1a3e"; g.textAlign = "center"; g.font = "bold 26px Silkscreen, monospace"; g.fillText(judul, 160, 214, 260);
    const m = new T.Mesh(new T.PlaneGeometry(2.8, 2.24), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }));
    m.position.set(x, 2, z); m.rotation.y = r; scene.add(m);
  }
  bingkai(-6, -11.9, 0, "Kita, 0 KM", ["fai", "caca"], "#ff8fb3");
  bingkai(6, -11.9, 0, "Mpui si Manajer", ["mpui"], "#38c8ff");
  bingkai(-9.9, -5, Math.PI / 2, "Janji Martabak", ["caca", "mpui"], "#3ddc4f");
  bingkai(-9.9, 3, Math.PI / 2, "Fai Ganteng", ["fai"], "#9b5cff");
  bingkai(9.9, -5, -Math.PI / 2, "Caca Cantik", ["caca"], "#38c8ff");
  bingkai(9.9, 1, -Math.PI / 2, "Tim Liburan", ["fai", "mpui", "caca"], "#ff9f1c");
  for (let i = -9; i <= 9; i++) box(0.5, 0.5, 0.08, ["#ff2e63", "#ffe600", "#00c46a"][(i + 9) % 3], i, 3.5, -11.9).rotation.z = Math.PI / 4;
  box(3.2, 1.1, 1.1, "#00c46a", 6.5, 0.55, 7); halang(6.5, 7, 3.2, 1.1);
  teks("KASIR CACA ♥", 3.2, 0.6, 6.5, 3.2, 6.2, "#ff2e63");
  box(2.6, 2.6, 0.3, "#9b5cff", -6.5, 1.3, 7.6); [-7.6, -5.4].forEach(px => box(0.4, 2.6, 1.2, "#ff2e63", px, 1.3, 7));
  box(0.5, 0.4, 0.2, "#2c2825", -6.5, 1.7, 7.35); halang(-6.5, 7.2, 2.6, 1);
  teks("PHOTOBOOTH", 3.2, 0.6, -6.5, 3.2, 6.8, "#9b5cff");

  const tekan = {};
  root.querySelectorAll("#t-pad button").forEach(btn => {
    const k = btn.dataset.k;
    btn.onpointerdown = e => { btn.setPointerCapture(e.pointerId); tekan[k] = true; };
    btn.onpointerup = btn.onpointercancel = btn.onlostpointercapture = () => tekan[k] = false;
  });
  const KEY = { ArrowUp: "maju", ArrowDown: "mundur", ArrowLeft: "kiri", ArrowRight: "kanan", w: "maju", s: "mundur", a: "kiri", d: "kanan" };
  let main = false, dekat = null;
  const key = v => e => {
    if (!root.isConnected || e.target.tagName === "INPUT") return;
    if (KEY[e.key]) { tekan[KEY[e.key]] = v; e.preventDefault(); }
    if (v && !e.repeat && (e.key === "e" || e.key === " ")) { e.preventDefault(); $("t-act").click(); }
  };
  addEventListener("keydown", key(true));
  addEventListener("keyup", key(false));
  $("t-go").onclick = () => { main = true; $("t-start").remove(); };

  $("t-act").onclick = () => {
    if (!main || !dekat) return;
    if (dekat === "kasir") return bayar();
    if (dekat === "booth") { main = false; Object.keys(tekan).forEach(k => tekan[k] = false); return photobooth(() => { main = true; info(); say("Stripnya cakep. Mpui minta dicetak satu lagi. Sekarang ke kasir."); }); }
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
    (async () => {
      await ucap("caca", "Di sini bayarnya pakai kuis. Tiga soal tentang aku.", ["Gas"]);
      const soal = [["Makanan kesukaan aku?", "Martabak telur", "Seblak", "Bakso"], ["Es krim kesukaan aku?", "Vanilla Oreo", "Cokelat", "Stroberi"], ["Baju tidur aku gambarnya?", "Monkey", "Beruang", "Dinosaurus"]];
      skor = 0; let komentar = "";
      for (const [tanya, benar, ...lain] of soal) {
        const jawab = await ucap("caca", komentar + tanya, [benar, ...lain].sort(() => Math.random() - 0.5));
        const tepat = jawab === benar;
        if (tepat) skor++;
        bunyi(tepat ? 1320 : 160, 0.3);
        komentar = tepat ? "Betul! " : "Salah, yang benar " + benar + ". ";
      }
      bayarPakai = skor === 3 ? "kuis, hadiah martabak telur" : "kuis, hukuman post story";
      await ucap("caca", komentar + "Skor " + skor + "/3. " + (skor === 3 ? "Hadiahnya: aku jajanin martabak telur." : "Hukumannya: post foto kita di story."), ["Cetak struk"]);
      d.remove(); selesai();
    })();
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
    if (!dekat && jarak({ x: 6.5, z: 7 }) < 2.8 && troli.length >= MIN && strip) dekat = "kasir";
    if (!dekat && jarak({ x: -6.5, z: 7 }) < 3) dekat = "booth";
    const act = $("t-act");
    act.disabled = !main || !dekat;
    act.textContent = dekat === "booth" ? "Foto 📸" : dekat === "kasir" ? "Bayar 💳" : dekat ? "Ambil " + (dekat === hati ? "💛" : dekat.b[1]) : "Ambil";
    items.forEach((o, i) => o.obj.position.y = 2 + Math.sin(t / 350 + i) * 0.12);
    ren.render(scene, cam);
  }
  requestAnimationFrame(loop);
}
})();
