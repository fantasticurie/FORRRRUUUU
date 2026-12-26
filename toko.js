@@ -1,12 +1,22 @@
/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
(() => {
const MIN = 3;
let AC;
function bukaSuara() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = "playback";
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state !== "running") AC.resume();
    if (typeof SoundEngine !== "undefined" && SoundEngine.enabled) SoundEngine.ensureContext();
  } catch (e) {}
}
["pointerdown", "touchend", "click"].forEach(n => addEventListener(n, bukaSuara, { capture: true, passive: true }));
function bunyi(f, d = 0.05, tipe = "square", tunda = 0) {
  if (!AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + tunda;
  o.type = tipe; o.frequency.value = f;
  g.gain.setValueAtTime(0.05, t);
  g.gain.setValueAtTime(0.18, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g); g.connect(AC.destination);
  o.start(t); o.stop(t + d);
@@ -24,7 +34,7 @@ function ketik(el, teksnya) {
  }, 40));
}

let dipungut = 0, foto = null;
let dipungut = 0, strip = null, topping = "";
const P = {k:"#2a1a3e",r:"#ff3b3b",p:"#ff8fb3",s:"#ffd0aa",h:"#3b2216",b:"#2f6bff",y:"#ffd60a",w:"#fff",o:"#9b5cff",q:"#ff5fa8"};
function sprite(rows) {
  const c = document.createElement("canvas"); c.width = rows[0].length * 8; c.height = rows.length * 8;
@@ -34,15 +44,15 @@ function sprite(rows) {
}
const S = {
  mpui: sprite([".rr......rr.","rpprrrrrrppr",".rrrrrrrrrr.",".rkwrrrrkwr.",".rrrpppprrr.",".rrrpkkprrr.","..rrrppprr..","..rrrrrrrr..",".rrrppppprr.",".rr.rrrr.rr.","...rr..rr..."]),
  maboiii: sprite(["...hhhhhh...","..hhhhhhhh..",".hhhhhhhhhh.",".hhhhsshhhh.",".hssssssssh.",".ssksssskss.","hhpssssssphh","hhsssksksshh","hh.sskkss.hh","h.bbbwwbbb.h",".sbbbbbbbbs.","..bbbbbbbb..","..kk....kk.."]),
  fai: sprite(["...hhhhhh...","..hhhhhhhh..",".hhhhhhhhhh.",".hhhhsshhhh.",".hssssssssh.",".ssksssskss.","hhpssssssphh","hhsssksksshh","hh.sskkss.hh","h.bbbwwbbb.h",".sbbbbbbbbs.","..bbbbbbbb..","..kk....kk.."]),
  caca: sprite(["....oooo....","..oooooooo..",".oooooooooo.",".oosssssyoo.",".osssssssso.",".osksssskso.",".opsssssspo.",".oosskkssoo.","..oooooooo..",".oooooooooo.",".sqqooooqqs.","..qqqqqqqq..","...kk..kk..."])
};
const NAMA = { maboiii: "Maboiii", caca: "Caca", mpui: "Mpui" };
const NAMA = { fai: "Fai", caca: "Caca", mpui: "Mpui" };
const gambarSprite = (n, w) => `<span style="display:inline-block;text-align:center;font-size:12px"><b style="display:block;background:#fff;border:2px solid #2a1a3e;border-radius:10px;padding:0 6px;margin-bottom:4px">${NAMA[n]} ♥</b><img alt="${NAMA[n]}" width="${w}" style="image-rendering:pixelated" src="${S[n].toDataURL()}"></span>`;
const dunia = () => [0,1,2].map(i => `<i class="awan" style="top:${6+i*17}%;animation-duration:${14+i*6}s;animation-delay:-${i*7}s"></i>`).join("") + [8,76,86].map((l,i) => `<i class="blok" style="left:${l}%;top:${[18,12,58][i]}%">★</i>`).join("") + `<i class="bukit" style="left:-60px"></i><i class="bukit" style="right:-70px"></i>`;
function gantiNama() {
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) if (!n.parentNode.closest("script,style")) n.nodeValue = n.nodeValue.replace(/Fairuz( Azri)?/gi, "Maboiii").replace(/Tasya/gi, "Caca").replace(/TOKO TEMU( • LAB QC)?/gi, "NENG’MART");
  while ((n = w.nextNode())) if (!n.parentNode.closest("script,style")) n.nodeValue = n.nodeValue.replace(/Fairuz( Azri)?/gi, "Fai").replace(/Tasya/gi, "Caca").replace(/TOKO TEMU( • LAB QC)?/gi, "NENG’MART");
  document.title = "Neng’mart";
}
gantiNama();
@@ -53,15 +63,15 @@ function intro(mulaiBelanja) {
  document.getElementById("toko").append(d);
  d.innerHTML = `${dunia()}<div class="judul">NENG’<br>MART</div>
    <div class="splash">Edisi kangen!</div>
    <div class="teman">${gambarSprite("maboiii",80)} ${gambarSprite("mpui",96)} ${gambarSprite("caca",80)}</div>
    <div class="teman">${gambarSprite("fai",80)} ${gambarSprite("mpui",96)} ${gambarSprite("caca",80)}</div>
    <button class="batu">▶ PLAY</button>`;
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    d.innerHTML = `${dunia()}<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Maboiii 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Ngobrol sama Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
    await ketik(d.querySelector("p"), "Pemain: Fai 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Wajib foto berdua di PHOTOBOOTH.\n5. Ngobrol sama Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
    b.hidden = false;
  };
}
@@ -101,7 +111,7 @@ function jalan(d, selesaiJalan) {
          else if (hit <= 0) { hit = 60; bunyi(90, 0.3); say("Mpui: Itu mobil orang, bukan mainan."); }
        }
      });
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Maboiii."); }
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Fai."); }
    } else if (p01 < 1) { p01 = Math.min(1, p01 + 0.008 * k); if ((p01 * 12 | 0) % 2) bunyi(700, 0.02); }
    box("#d9d4e8",0,0,300,420); box("#575075",40,0,180,420);
    for (let y = (dist * 40) % 60 - 60; y < 420; y += 60) { box("#fff",98,y,4,30); box("#fff",158,y,4,30); }
@@ -131,12 +141,98 @@ function jalan(d, selesaiJalan) {
    d.lastElementChild.replaceWith(b);
    b.onclick = async () => {
      b.remove(); belPintu();
      await say("Selamat datang di Neng’mart! Selamat belanja, Maboiii 💖");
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
    if (sibuk) return;
    if (!gambar && !video.videoWidth) { p.textContent = "Fotonya belum ada. Izinkan kamera atau pilih foto dulu."; return; }
    sibuk = true;
    for (const n of [3, 2, 1]) { p.textContent = n + "..."; bunyi(520 + (3 - n) * 200, 0.15); await new Promise(ok => setTimeout(ok, 800)); }
    const salin = document.createElement("canvas"); salin.width = 480; salin.height = 360; salin.getContext("2d").drawImage(c, 0, 0);
    hasil.push(salin); bunyi(1500, 0.2); c.animate([{ filter: "brightness(3)" }, { filter: "none" }], 350);
    tempel = []; gambar = null; sibuk = false;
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
  }
  lukis();
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    video.muted = true; video.playsInline = true;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } }).then(a => { alur = a; if (!hidup) return matikan(); video.srcObject = a; video.play(); }).catch(cadangan);
  } else cadangan();
}

async function kartuStory(baris) {
  await document.fonts.load("bold 40px Silkscreen");
  const baca = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } };
@@ -146,27 +242,25 @@ async function kartuStory(baris) {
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
  [[30,300],[900,230],[870,1090],[20,1420]].forEach(([a,b]) => { box("#fff",a,b,160,44); box("#fff",a+36,b-32,86,34); });
  for (let i = 0; i < 1080; i += 60) { box("#3ddc4f",i,1840,60,30); box("#b8692e",i,1870,60,50); }
  x.font = "bold 120px Silkscreen, monospace"; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = 22; x.strokeStyle = P.k; x.strokeText("NENG’MART",540,160,980);
  text("NENG’MART",540,160,120,"#ffd60a",980);
  tile("#ff5fa8",190,200,700,62); text("WRAPPED FAI & CACA",540,244,36,"#fff");
  x.save(); x.translate(300,700); x.rotate(-0.03);
  box(P.k,-232,-408,484,836); box("#fff",-244,-420,484,836);
  if (strip) x.drawImage(strip,-227,-403,450,800);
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
  [["#ffd60a",troli.length,"barang dibawa"],["#ff8fb3",dipungut,"hati di jalan"],["#3ddc4f",kupon+"/4","kupon diklaim"],["#fffaf0",rahasia ? "KETEMU" : "NGUMPET","hati emas"]].forEach(([w,v,l],i) => { const b = 300 + i * 205; tile(w,600,b,400,180); text(String(v),800,b+95,68,P.k,360); text(l,800,b+145,28,P.k,360); });
  text("PENGHARGAAN HARI INI",540,1195,40,P.k);
  [["#9b5cff","fai","Mulet Terganteng"],["#ff5fa8","caca","Kasir Tercantik"],["#ff9f1c","mpui","Manajer Ngemil"]].forEach(([w,n,l],i) => { const a = 80 + i * 315; tile(w,a,1220,290,240); x.drawImage(S[n],a+80,1240,130,140); text(l,a+145,1430,27,"#fff",260); });
  tile("#fffaf0",80,1490,920,330);
  x.fillStyle = "#e89a2c"; x.beginPath(); x.arc(200,1630,80,Math.PI,0); x.fill(); box("#a85d14",120,1630,160,22);
  [150,190,235].forEach((a,i) => box(i % 2 ? "#3ddc4f" : "#ffd60a",a,1590,18,18));
  text("Dibayar pakai " + bayarPakai,630,1555,34,P.k,680);
  text("Martabak rasa " + topping,630,1615,34,P.r,680);
  text(r ? "★".repeat(r.rating) + "☆".repeat(5 - r.rating) : "LOLOS UJI KANGEN",630,1680,44,P.r,680);
  text("“" + (r ? r.message : "Ketemu lagi, jangan cuma wacana").replace(/\s+/g, " ").slice(0, 70) + "”",630,1745,28,P.k,680);
  c.toBlob(async blob => {
    const file = new File([blob], "wrapped-neng-mart.png", { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
@@ -231,6 +325,13 @@ css.textContent += `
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
document.head.append(css);

const root = document.createElement("div");
@@ -252,7 +353,7 @@ document.body.append(root);
document.body.style.overflow = "hidden";
const $ = id => document.getElementById(id);
const info = () => $("t-info").textContent =
  `🛍️ ${troli.length} barang ${troli.map(b => b[1]).join("")}${rahasia ? "💛" : ""} | ${troli.length < MIN ? "ambil " + (MIN - troli.length) + " lagi" : "ke KASIR yuk!"}`;
  `🛍️ ${troli.length} barang ${troli.map(b => b[1]).join("")}${rahasia ? "💛" : ""} | ${troli.length < MIN ? "ambil " + (MIN - troli.length) + " lagi" : (strip ? "ke KASIR yuk!" : "foto dulu di PHOTOBOOTH 📸")}`;
const say = t => ketik($("t-msg"), t);
info();

@@ -285,11 +386,6 @@ function selesai() {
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
@@ -430,7 +526,7 @@ function mulai() {
  }
  const aku = orang("#2f7bff", "#3b3b55", "#2c2825", 0, 8);
  orang("#ff5fa8", "#d4006a", "#4a2c17", 6.5, 5.7, true);
  aku.g.add(teks("Maboiii ♥", 1.6, 0.4, 0, 2.85, 0, "#2f7bff"));
  aku.g.add(teks("Fai ♥", 1.6, 0.4, 0, 2.85, 0, "#2f7bff"));

  function bingkai(x, z, r, judul, siapa, warna) {
    const c = document.createElement("canvas"); c.width = 320; c.height = 256;
@@ -444,15 +540,18 @@ function mulai() {
    const m = new T.Mesh(new T.PlaneGeometry(2.8, 2.24), new T.MeshBasicMaterial({ map: new T.CanvasTexture(c) }));
    m.position.set(x, 2, z); m.rotation.y = r; scene.add(m);
  }
  bingkai(-6, -11.9, 0, "Kita, 0 KM", ["maboiii", "caca"], "#ff8fb3");
  bingkai(-6, -11.9, 0, "Kita, 0 KM", ["fai", "caca"], "#ff8fb3");
  bingkai(6, -11.9, 0, "Mpui si Manajer", ["mpui"], "#38c8ff");
  bingkai(-9.9, -5, Math.PI / 2, "Janji Martabak", ["caca", "mpui"], "#3ddc4f");
  bingkai(-9.9, 3, Math.PI / 2, "Mulet Ganteng", ["maboiii"], "#9b5cff");
  bingkai(-9.9, 3, Math.PI / 2, "Mulet Ganteng", ["fai"], "#9b5cff");
  bingkai(9.9, -5, -Math.PI / 2, "Caca Cantik", ["caca"], "#38c8ff");
  bingkai(9.9, 1, -Math.PI / 2, "Tim Liburan", ["maboiii", "mpui", "caca"], "#ff9f1c");
  bingkai(9.9, 1, -Math.PI / 2, "Tim Liburan", ["fai", "mpui", "caca"], "#ff9f1c");
  for (let i = -9; i <= 9; i++) box(0.5, 0.5, 0.08, ["#ff2e63", "#ffe600", "#00c46a"][(i + 9) % 3], i, 3.5, -11.9).rotation.z = Math.PI / 4;
  box(3.2, 1.1, 1.1, "#00c46a", 6.5, 0.55, 7); halang(6.5, 7, 3.2, 1.1);
  teks("KASIR CACA ♥", 3.2, 0.6, 6.5, 3.2, 6.2, "#ff2e63");
  box(2.6, 2.6, 0.3, "#9b5cff", -6.5, 1.3, 7.6); [-7.6, -5.4].forEach(px => box(0.4, 2.6, 1.2, "#ff2e63", px, 1.3, 7));
  box(0.5, 0.4, 0.2, "#2c2825", -6.5, 1.7, 7.35); halang(-6.5, 7.2, 2.6, 1);
  teks("PHOTOBOOTH", 3.2, 0.6, -6.5, 3.2, 6.8, "#9b5cff");

  const tekan = {};
  root.querySelectorAll("#t-pad button").forEach(btn => {
@@ -474,6 +573,7 @@ function mulai() {
  $("t-act").onclick = () => {
    if (!main || !dekat) return;
    if (dekat === "kasir") return bayar();
    if (dekat === "booth") { main = false; Object.keys(tekan).forEach(k => tekan[k] = false); return photobooth(() => { main = true; info(); say("Stripnya cakep. Mpui minta dicetak satu lagi. Sekarang ke kasir."); }); }
    if (dekat === hati) { rahasia = true; say("Kamu nemu hati emasnya! Jagain ya 💛"); }
    else { troli.push(dekat.b); say(dekat.b[4]); const isi = teks(dekat.b[1], 0.4, 0.4, 0.85 + (troli.length % 3 - 1) * 0.18, 0.95 + Math.floor((troli.length - 1) / 3) * 0.3, 0.1);
      aku.g.add(isi); bunyi(880, 0.1); bunyi(1320, 0.15, "square", 0.1); }
@@ -533,17 +633,21 @@ function mulai() {
        ["Kangen banget", null],
        ["Nggak", (b, ok) => { if (++kabur > 3) return ok(); bunyi(200, 0.2); b.style.transform = `translate(${kabur % 2 ? -90 : 50}px, ${kabur * 10}px)`; b.textContent = ["Eits", "Yakin?", "Iya deh, kangen"][kabur - 1]; }]
      ]);
      await ucap("maboiii", "Kangen. Sampai hafal jalan ke sini, plus lampu merahnya.", lanjut);
      await ucap("fai", "Kangen. Sampai hafal jalan ke sini, plus lampu merahnya.", lanjut);
      await ucap("caca", "Jawaban diterima. Mulet kamu hari ini juga lolos pemeriksaan.", lanjut);
      await ucap("maboiii", "Hijab kamu cantik. Boleh bayar pakai pujian?", lanjut);
      await ucap("fai", "Hijab kamu cantik. Boleh bayar pakai pujian?", lanjut);
      await ucap("caca", "Pujian masuk bonus. Tagihannya tetap ada.", lanjut);
      await ucap("mpui", "Manajer mengusulkan martabak. Manajer juga minta sepotong.", lanjut);
      const uang = ["Uang tunai", b => { b.textContent = "Nggak laku di sini"; b.disabled = true; }];
      const cara = await ucap("caca", "Jadi mau bayar pakai apa?", [["Post foto kita di story"], ["Traktiran martabak telur"], uang]);
      const martabak = cara.includes("martabak");
      bayarPakai = martabak ? "martabak telur" : "post foto di story";
      await ucap("caca", martabak ? "Deal. Aku yang jajanin martabak telur, kamu yang pilih abangnya." : "Deal. Fotonya aku yang pilih, kamu nggak boleh protes mukanya.", lanjut);
      await ucap("maboiii", "Siap, Bu Kasir. Struknya disimpan buat bukti.", [["Cetak struk"]]);
      await ucap("mpui", "Sebelum pulang, topping martabak diundi. Keputusan manajer mutlak.", [["Putar gacha 🎰"]]);
      topping = ["cokelat keju", "kacang susu", "keju dobel", "telur spesial", "cokelat kacang"][Math.random() * 5 | 0];
      await ucap("mpui", "Dapat " + topping + ". Potongan pertama buat manajer.", [["Protes"], ["Terima nasib"]]);
      await ucap("caca", "Protes ditolak, nasib diterima. Fotonya juga sudah aku simpan.", lanjut);
      await ucap("fai", "Siap, Bu Kasir. Struknya disimpan buat bukti.", [["Cetak struk"]]);
      selesai();
    })();
  }
@@ -597,10 +701,11 @@ function mulai() {

    const jarak = o => Math.hypot(pos.x - o.x, pos.z - o.z);
    dekat = [...items, hati].filter(o => o.obj.visible && jarak(o) < 2.3).sort((a, b) => jarak(a) - jarak(b))[0] || null;
    if (!dekat && jarak({ x: 6.5, z: 7 }) < 2.8 && troli.length >= MIN) dekat = "kasir";
    if (!dekat && jarak({ x: 6.5, z: 7 }) < 2.8 && troli.length >= MIN && strip) dekat = "kasir";
    if (!dekat && jarak({ x: -6.5, z: 7 }) < 3) dekat = "booth";
    const act = $("t-act");
    act.disabled = !main || !dekat;
    act.textContent = dekat === "kasir" ? "Bayar 💳" : dekat ? "Ambil " + (dekat === hati ? "💛" : dekat.b[1]) : "Ambil";
    act.textContent = dekat === "booth" ? "Foto 📸" : dekat === "kasir" ? "Bayar 💳" : dekat ? "Ambil " + (dekat === hati ? "💛" : dekat.b[1]) : "Ambil";
    items.forEach((o, i) => o.obj.position.y = 2 + Math.sin(t / 350 + i) * 0.12);
    ren.render(scene, cam);
  }
