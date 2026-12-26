@@ -1,10 +1,6 @@
/* TOKO TEMU: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
(() => {
const MIN = 3;
const namai = t => t.replace(/TOKO TEMU( • LAB QC)?/g, "NENG’MART").replace(/Fairuz( Azri)?/gi, "Maboiii").replace(/Tasya/gi, "Caca");
const jalanTeks = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = jalanTeks.nextNode());) if (!/SCRIPT|STYLE/.test(n.parentNode.nodeName)) n.nodeValue = namai(n.nodeValue);
document.title = namai(document.title);
let AC;
function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
@@ -15,7 +11,7 @@ function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
}
const belPintu = () => [988, 784, 988, 784].forEach((f, i) => bunyi(f, 0.5, "triangle", i * 0.28));
const belPintu = () => [784, 988, 1175, 988, 1568].forEach((f, i) => bunyi(f, 0.45, "sine", i * 0.17));
function ketik(el, teksnya) {
  clearInterval(el._i);
  const a = Array.from(teksnya);
@@ -28,155 +24,159 @@ function ketik(el, teksnya) {
  }, 40));
}

let dipungut = 0, foto = null;
const P = {k:"#2a1a3e",r:"#ff3b3b",p:"#ff8fb3",s:"#ffd0aa",h:"#3b2216",b:"#2f6bff",y:"#ffd60a",w:"#fff",o:"#9b5cff",q:"#ff5fa8"};
function sprite(rows) {
  const c = document.createElement("canvas"); c.width = rows[0].length * 8; c.height = rows.length * 8;
  const x = c.getContext("2d");
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (P[ch]) { x.fillStyle = P[ch]; x.fillRect(i * 8, j * 8, 8, 8); } }));
  return c;
}
const S = {
  mpui: sprite([".rr......rr.","rpprrrrrrppr",".rrrrrrrrrr.",".rkwrrrrkwr.",".rrrpppprrr.",".rrrpkkprrr.","..rrrppprr..","..rrrrrrrr..",".rrrppppprr.",".rr.rrrr.rr.","...rr..rr..."]),
  maboiii: sprite(["...hhhhhh...","..hhhhhhhh..",".hhhhhhhhhh.",".hhhhsshhhh.",".hssssssssh.",".ssksssskss.","hhpssssssphh","hhsssksksshh","hh.sskkss.hh","h.bbbwwbbb.h",".sbbbbbbbbs.","..bbbbbbbb..","..kk....kk.."]),
  caca: sprite(["....oooo....","..oooooooo..",".oooooooooo.",".oosssssyoo.",".osssssssso.",".osksssskso.",".opsssssspo.",".oosskkssoo.","..oooooooo..",".oooooooooo.",".sqqooooqqs.","..qqqqqqqq..","...kk..kk..."])
};
const NAMA = { maboiii: "Maboiii", caca: "Caca", mpui: "Mpui" };
const gambarSprite = (n, w) => `<span style="display:inline-block;text-align:center;font-size:12px"><b style="display:block;background:#fff;border:2px solid #2a1a3e;border-radius:10px;padding:0 6px;margin-bottom:4px">${NAMA[n]} ♥</b><img alt="${NAMA[n]}" width="${w}" style="image-rendering:pixelated" src="${S[n].toDataURL()}"></span>`;
const dunia = () => [0,1,2].map(i => `<i class="awan" style="top:${6+i*17}%;animation-duration:${14+i*6}s;animation-delay:-${i*7}s"></i>`).join("") + [8,76,86].map((l,i) => `<i class="blok" style="left:${l}%;top:${[18,12,58][i]}%">★</i>`).join("") + `<i class="bukit" style="left:-60px"></i><i class="bukit" style="right:-70px"></i>`;
function gantiNama() {
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) if (!n.parentNode.closest("script,style")) n.nodeValue = n.nodeValue.replace(/Fairuz( Azri)?/gi, "Maboiii").replace(/Tasya/gi, "Caca").replace(/TOKO TEMU( • LAB QC)?/gi, "NENG’MART");
  document.title = "Neng’mart";
}
gantiNama();

function intro(mulaiBelanja) {
  const d = document.createElement("div");
  d.id = "t-intro";
  document.getElementById("toko").append(d);
  d.innerHTML = `<i class="awan">☁️</i><i class="awan">☁️</i><div class="judul">NENG’<br>MART</div>
  d.innerHTML = `${dunia()}<div class="judul">NENG’<br>MART</div>
    <div class="splash">Edisi kangen!</div>
    <div class="teman">👦🏻 🧸 🧕🏻</div>
    <div class="teman">${gambarSprite("maboiii",80)} ${gambarSprite("mpui",96)} ${gambarSprite("caca",80)}</div>
    <button class="batu">▶ PLAY</button>`;
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    d.innerHTML = `<i class="awan">☁️</i><i class="awan">☁️</i><i class="awan">☁️</i><div class="dunia">⭐ 🧱 🎁 🧱 ⭐<br>🪙 🪙 🪙</div><div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    d.innerHTML = `${dunia()}<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Maboiii 👦🏻 dan Caca 🧕🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’Mart pakai ◀ ▶.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Bayar ke Kasir Caca, lalu simpan struknya.");
    await ketik(d.querySelector("p"), "Pemain: Maboiii 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Ngobrol sama Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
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
  d.innerHTML = `<canvas width="300" height="420" style="position:static;width:min(300px,82vw);height:auto;border:3px solid #2a1a3e"></canvas><div class="kartu"><p></p></div><div style="display:flex;gap:40px"><button class="batu">◀</button><button class="batu">▶</button></div>`;
  const x = d.querySelector("canvas").getContext("2d"), p = d.querySelector("p"), say = t => ketik(p, t);
  let lane = 1, dist = 0, benda = [], spawn = 0, wait = 0, lit = false, hit = 0, lalu = performance.now();
  dipungut = 0;
  const pindah = n => { lane = Math.max(0, Math.min(2, lane + n)); bunyi(300, 0.06); };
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
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Maboiii."); }
    } else if (p01 < 1) { p01 = Math.min(1, p01 + 0.008 * k); if ((p01 * 12 | 0) % 2) bunyi(700, 0.02); }
    box("#d9d4e8",0,0,300,420); box("#575075",40,0,180,420);
    for (let y = (dist * 40) % 60 - 60; y < 420; y += 60) { box("#fff",98,y,4,30); box("#fff",158,y,4,30); }
    const geser = dist * 14;
    for (let n = -1; n < 5; n++) {
      const y = n * 100 + geser % 100, i = ((n - Math.floor(geser / 100)) % 5 + 5) % 5;
      gedung(0,y,36,i); if (dist < 90) gedung(228,y,72,(i + 2) % 5);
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
      await ketik(toko.querySelector("p"), "Selamat datang di Neng’Mart! Selamat belanja, Maboiii 💖");
      await say("Selamat datang di Neng’mart! Selamat belanja, Maboiii 💖");
      setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
    };
  }
  requestAnimationFrame(gambar);
  })(lalu);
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
async function kartuStory(baris) {
  await document.fonts.load("bold 40px Silkscreen");
  const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
  const r = baca("tokotemu_qc_review_v1", null), kupon = Object.keys(baca("tokotemu_qc_coupons_v1", {})).length;
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1920;
  const x = c.getContext("2d"), box = (w, a, b, pw, ph) => { x.fillStyle = w; x.fillRect(a, b, pw, ph); };
  const text = (t, a, b, u, w = P.k, max = 900) => { x.fillStyle = w; x.textAlign = "center"; x.font = `bold ${u}px Silkscreen, monospace`; x.fillText(t, a, b, max); };
  const tile = (w, a, b, pw, ph) => { box(P.k,a+10,b+10,pw,ph); box(P.k,a,b,pw,ph); box(w,a+6,b+6,pw-12,ph-12); };
  box("#38c8ff",0,0,1080,1920);
  [[40,60],[820,120],[20,760],[900,1010],[50,1500]].forEach(([a,b]) => { box("#fff",a,b,160,44); box("#fff",a+36,b-32,86,34); });
  for (let i = 0; i < 1080; i += 60) { box("#3ddc4f",i,1830,60,30); box("#b8692e",i,1860,60,60); }
  text("NENG’MART",540,140,100,"#fff"); text("WRAPPED MABOIII & CACA",540,205,46);
  x.save(); x.translate(540,560); x.rotate(-0.03);
  tile("#fffaf0",-390,-310,780,640); box("#ffb3c7",-360,-280,720,500);
  x.imageSmoothingEnabled = !!foto;
  if (foto) { const s = Math.max(720 / foto.width, 500 / foto.height), w = 720 / s, h = 500 / s; x.drawImage(foto,(foto.width-w)/2,(foto.height-h)/2,w,h,-360,-280,720,500); }
  else { x.drawImage(S.maboiii,-300,-190,260,282); x.drawImage(S.caca,40,-190,260,282); x.drawImage(S.mpui,-100,30,200,183); }
  text("bukti kita ketemu ♥",0,285,42); box("#ffd60a",-90,-340,180,55);
  x.restore(); x.imageSmoothingEnabled = false;
  [["#ffd60a",troli.length,"barang dibawa"],["#ff8fb3",dipungut,"hati di jalan"],["#3ddc4f",kupon+"/4","kupon diklaim"]].forEach(([w,v,l],i) => { const a = 80 + i * 315; tile(w,a,930,290,190); text(String(v),a+145,1030,72); text(l,a+145,1085,26,P.k,260); });
  text("PENGHARGAAN HARI INI",540,1200,40,"#fff");
  [["#9b5cff","maboiii","Mulet Terganteng"],["#ff5fa8","caca","Kasir Tercantik"],["#ff9f1c","mpui","Manajer Ngemil"]].forEach(([w,n,l],i) => { const a = 80 + i * 315; tile(w,a,1225,290,240); x.drawImage(S[n],a+80,1245,130,140); text(l,a+145,1435,27,"#fff",260); });
  tile("#fffaf0",80,1500,920,300);
  x.fillStyle = "#e89a2c"; x.beginPath(); x.arc(200,1640,80,Math.PI,0); x.fill(); box("#a85d14",120,1640,160,22);
  [150,190,235].forEach((a,i) => box(i % 2 ? "#3ddc4f" : "#ffd60a",a,1600,18,18));
  text("Dibayar pakai " + bayarPakai,630,1565,34,P.k,680);
  text("Voucher: ditraktir martabak telur",630,1625,32,P.r,680);
  text(r ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "LOLOS UJI KANGEN",630,1690,44,P.r,680);
  text("“" + (r ? r.message : "Ketemu lagi, jangan cuma wacana").replace(/\s+/g, " ").slice(0, 70) + "”",630,1750,28,P.k,680);
  text(rahasia ? "+ hati emas ketemu!" : "hati emasnya masih ngumpet",540,1820,26);
  c.toBlob(async blob => {
    const file = new File([blob], "kenangan-nengmart.png", { type: "image/png" });
    const file = new File([blob], "wrapped-neng-mart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { return await navigator.share({ files: [file] }); }
      catch (e) { if (e.name === "AbortError") return; }
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
    a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  });
}

// [nama, emoji, x, z, pesan saat diambil]
const BARANG = [
  ["Cokelat Kangen", "🍫", -5, -4, "Manisnya buat nebus chat yang telat dibales."],
@@ -185,7 +185,7 @@ const BARANG = [
  ["Es Krim Baikan", "🍦", 0, 1, "Berlaku kalau ada yang ngambek."],
  ["Susu Semangat", "🥛", 5, -4, "Biar kuat kuliah lagi."],
  ["Bunga Kotak", "🌷", 5, 1, "Nggak bakal layu, kan pixel."],
  ["Martabak Telur", "🥟", -5, -10, "Masih anget. Bagi dua ya!"],
  ["Martabak Telur", "🍳", -5, -10, "Traktiran dari Caca. Telurnya dobel."],
  ["Tiket Nge-date", "🎟️", 4, -10, "Tanggalnya kamu yang pilih."]
];
const troli = [];
@@ -213,11 +213,6 @@ css.textContent = `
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
@@ -227,6 +222,15 @@ css.textContent = `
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
document.head.append(css);

const root = document.createElement("div");
@@ -277,10 +281,18 @@ function selesai() {
  document.querySelector(".store-title").textContent = "NENG’MART 🧸";
  const simpan = document.createElement("button");
  simpan.className = "ctrl-btn";
  simpan.textContent = "📸 Simpan kenangan buat story";
  simpan.textContent = "📸 Wrapped buat story";
  simpan.style.cssText = "margin-bottom:14px;background:#ff3d94;color:#fff;font-size:12px";
  simpan.onclick = () => kartuStory(baris);
  document.querySelector(".page-wrap").prepend(simpan);
  const pilih = document.createElement("label");
  pilih.className = "ctrl-btn"; pilih.style.marginBottom = "10px";
  pilih.innerHTML = `Foto bareng buat Wrapped (opsional)<br><input type="file" accept="image/*">`;
  pilih.querySelector("input").onchange = e => { const f = e.target.files[0]; if (!f) return; const i = new Image(); i.onload = () => foto = i; i.src = URL.createObjectURL(f); };
  document.querySelector(".page-wrap").prepend(pilih);
  const sfx = document.getElementById("sfxToggle");
  if (sfx && sfx.getAttribute("aria-pressed") !== "true") sfx.click();
  gantiNama();
  runPrintAnimation();
  hujan();
}
@@ -365,21 +377,6 @@ function mulai() {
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
@@ -398,8 +395,8 @@ function mulai() {
  const hati = { x: -8.8, z: -10.8, obj: teks("💛", 0.8, 0.8, -8.8, 0.8, -10.8) };
  box(1, 2, 0.6, "#d4006a", -8.8, 1, -9.6); halang(-8.8, -9.6, 1, 0.6);

  function orang(baju, celana, x, z, hijab, nama) {
    const g = new T.Group(), R = "#2c1d14", H = "#ff5fa8";
  function orang(baju, celana, rambut, x, z, hijab) {
    const g = new T.Group();
    const kaki = [-0.18, 0.18].map(px => {
      const p = new T.Group();
      p.position.set(px, 0.7, 0);
@@ -408,33 +405,52 @@ function mulai() {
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
    [-0.5, 0.5].forEach(px => box(0.23, 0.75, 0.3, "#e8b48c", px, 1.1, 0, g));
    box(0.7, 0.65, 0.65, "#f0c29c", 0, 1.83, 0, g);
    box(0.76, 0.22, 0.72, rambut, 0, 2.22, 0, g);
    box(0.76, 0.6, 0.15, rambut, 0, 1.9, -0.36, g);
    [-0.16, 0.16].forEach(px => box(0.1, 0.1, 0.05, "#2c2825", px, 1.87, 0.34, g));
    box(0.22, 0.06, 0.05, "#ff2e63", 0, 1.66, 0.34, g);
    [-0.24, 0.24].forEach(px => box(0.14, 0.09, 0.04, "#ff8fb3", px, 1.73, 0.34, g));
    if (hijab) {
      box(0.9, 0.22, 0.8, H, 0, 2.26, 0, g);
      [-0.43, 0.43].forEach(px => box(0.14, 0.75, 0.76, H, px, 1.83, -0.02, g));
      box(0.9, 0.85, 0.16, H, 0, 1.82, -0.37, g);
      box(0.92, 0.26, 0.72, H, 0, 1.45, 0.02, g);
      box(0.86, 0.3, 0.82, "#9b5cff", 0, 2.24, -0.02, g);
      [-0.4, 0.4].forEach(px => box(0.14, 0.75, 0.74, "#9b5cff", px, 1.79, 0, g));
      box(0.86, 0.85, 0.16, "#9b5cff", 0, 1.78, -0.38, g);
      box(0.9, 0.3, 0.72, "#9b5cff", 0, 1.39, 0.02, g);
      box(0.14, 0.14, 0.05, "#ffd60a", 0.26, 2.2, 0.41, g);
    } else {
      box(0.82, 0.24, 0.74, R, 0, 2.25, 0, g);
      box(0.5, 0.14, 0.5, R, 0.08, 2.42, 0.05, g);
      box(0.45, 0.14, 0.08, R, -0.14, 2.12, 0.36, g);
      [-0.4, 0.4].forEach(px => box(0.1, 0.35, 0.5, R, px, 2, -0.1, g));
      box(0.72, 0.85, 0.18, R, 0, 1.75, -0.4, g);
      box(0.8, 0.14, 0.2, rambut, 0.04, 2.14, 0.34, g);
      box(0.6, 0.55, 0.16, rambut, 0, 1.45, -0.36, g);
      [-0.36, 0.36].forEach(px => box(0.14, 0.4, 0.2, rambut, px, 1.5, -0.28, g));
      box(0.4, 0.14, 0.4, rambut, 0.08, 2.38, 0.08, g);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    g.add(teks(nama, 1.5, 0.38, 0, 2.85, 0, "#d4006a"));
    return { g, kaki };
  }
  const aku = orang("#2f7bff", "#3b3b55", 0, 8, false, "Maboiii");
  orang("#8b5cf6", "#d4006a", 6.5, 5.7, true, "Caca");
  const aku = orang("#2f7bff", "#3b3b55", "#2c2825", 0, 8);
  orang("#ff5fa8", "#d4006a", "#4a2c17", 6.5, 5.7, true);
  aku.g.add(teks("Maboiii ♥", 1.6, 0.4, 0, 2.85, 0, "#2f7bff"));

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
  bingkai(-6, -11.9, 0, "Kita, 0 KM", ["maboiii", "caca"], "#ff8fb3");
  bingkai(6, -11.9, 0, "Mpui si Manajer", ["mpui"], "#38c8ff");
  bingkai(-9.9, -5, Math.PI / 2, "Janji Martabak", ["caca", "mpui"], "#3ddc4f");
  bingkai(-9.9, 3, Math.PI / 2, "Mulet Ganteng", ["maboiii"], "#9b5cff");
  bingkai(9.9, -5, -Math.PI / 2, "Caca Cantik", ["caca"], "#38c8ff");
  bingkai(9.9, 1, -Math.PI / 2, "Tim Liburan", ["maboiii", "mpui", "caca"], "#ff9f1c");
  for (let i = -9; i <= 9; i++) box(0.5, 0.5, 0.08, ["#ff2e63", "#ffe600", "#00c46a"][(i + 9) % 3], i, 3.5, -11.9).rotation.z = Math.PI / 4;
  box(3.2, 1.1, 1.1, "#00c46a", 6.5, 0.55, 7); halang(6.5, 7, 3.2, 1.1);
  teks("KASIR CACA ♥", 3.2, 0.6, 6.5, 3.2, 6.2, "#ff2e63");

@@ -493,52 +509,43 @@ function mulai() {
    }
  }

  // kuis di kasir sebelum struk keluar
  // obrolan di kasir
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
    d.className = "t-box"; d.id = "t-tanya"; root.append(d);
    const ucap = async (siapa, teksnya, pilihan) => {
      d.innerHTML = `${gambarSprite(siapa, 64)}<p></p>`;
      await ketik(d.querySelector("p"), teksnya);
      return new Promise(ok => pilihan.forEach(([label, aksi]) => {
        const b = document.createElement("button");
        b.textContent = label;
        b.onclick = () => aksi(b);
        b.onclick = () => aksi ? aksi(b, ok) : ok(label);
        d.append(b);
      });
      return d.querySelectorAll("button");
      }));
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
    const lanjut = [["Lanjut ▶"]];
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
    (async () => {
      await ucap("caca", "Halo, Kak. Belanjanya banyak banget. Buat siapa?", [["Buat kasirnya, kalau mau"]]);
      await ucap("caca", "Kasirnya mau. Tapi jawab dulu: kamu kangen aku nggak?", [
        ["Kangen banget", null],
        ["Nggak", (b, ok) => { if (++kabur > 3) return ok(); bunyi(200, 0.2); b.style.transform = `translate(${kabur % 2 ? -90 : 50}px, ${kabur * 10}px)`; b.textContent = ["Eits", "Yakin?", "Iya deh, kangen"][kabur - 1]; }]
      ]);
      await ucap("maboiii", "Kangen. Sampai hafal jalan ke sini, plus lampu merahnya.", lanjut);
      await ucap("caca", "Jawaban diterima. Mulet kamu hari ini juga lolos pemeriksaan.", lanjut);
      await ucap("maboiii", "Hijab kamu cantik. Boleh bayar pakai pujian?", lanjut);
      await ucap("caca", "Pujian masuk bonus. Tagihannya tetap ada.", lanjut);
      await ucap("mpui", "Manajer mengusulkan martabak. Manajer juga minta sepotong.", lanjut);
      const uang = ["Uang tunai", b => { b.textContent = "Nggak laku di sini"; b.disabled = true; }];
      const cara = await ucap("caca", "Jadi mau bayar pakai apa?", [["Post foto kita di story"], ["Traktiran martabak telur"], uang]);
      const martabak = cara.includes("martabak");
      bayarPakai = martabak ? "martabak telur" : "post foto di story";
      await ucap("caca", martabak ? "Deal. Aku yang jajanin martabak telur, kamu yang pilih abangnya." : "Deal. Fotonya aku yang pilih, kamu nggak boleh protes mukanya.", lanjut);
      await ucap("maboiii", "Siap, Bu Kasir. Struknya disimpan buat bukti.", [["Cetak struk"]]);
      selesai();
    })();
  }
