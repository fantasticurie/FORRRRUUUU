/* NENG’MART: supermarket kotak-kotak. Pasang di index.html sebelum </body> */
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
  d.innerHTML = `${dunia()}<div class="judul">NENG’<br>MART</div>
    <div class="splash">Edisi kangen!</div>
    <div class="teman">${gambarSprite("maboiii",80)} ${gambarSprite("mpui",96)} ${gambarSprite("caca",80)}</div>
    <button class="batu">▶ PLAY</button>`;
  d.querySelector("button").onclick = async () => {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    d.innerHTML = `${dunia()}<div class="kartu"><h3>📜 Petunjuk</h3><p></p><button class="batu" hidden>Gas berangkat! 🚗</button></div>`;
    const b = d.querySelector("button");
    b.onclick = () => jalan(d, mulaiBelanja);
    await ketik(d.querySelector("p"), "Pemain: Maboiii 👦🏻 dan Caca 👧🏻, ditemani Mpui si beruang merah 🧸\n\n1. Nyetir ke Neng’mart pakai ◀ ▶. Ambil hati, hindari mobil lain.\n2. Di toko, jalan pakai panah. Masukkan minimal 3 barang ke tas.\n3. Cari hati emas yang ngumpet.\n4. Ngobrol sama Kasir Caca, bayar, lalu simpan struk dan Wrapped-nya.");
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
      if (dist >= 100) { awal = 70 + lane * 60; benda = []; say("Sein kanan. Parkir pelan-pelan, Maboiii."); }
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
      await say("Selamat datang di Neng’mart! Selamat belanja, Maboiii 💖");
      setTimeout(() => { d.remove(); selesaiJalan(); }, 1200);
    };
  })(lalu);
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
    [-0.5, 0.5].forEach(px => box(0.23, 0.75, 0.3, "#e8b48c", px, 1.1, 0, g));
    box(0.7, 0.65, 0.65, "#f0c29c", 0, 1.83, 0, g);
    box(0.76, 0.22, 0.72, rambut, 0, 2.22, 0, g);
    box(0.76, 0.6, 0.15, rambut, 0, 1.9, -0.36, g);
    [-0.16, 0.16].forEach(px => box(0.1, 0.1, 0.05, "#2c2825", px, 1.87, 0.34, g));
    box(0.22, 0.06, 0.05, "#ff2e63", 0, 1.66, 0.34, g);
    [-0.24, 0.24].forEach(px => box(0.14, 0.09, 0.04, "#ff8fb3", px, 1.73, 0.34, g));
    if (hijab) {
      box(0.86, 0.3, 0.82, "#9b5cff", 0, 2.24, -0.02, g);
      [-0.4, 0.4].forEach(px => box(0.14, 0.75, 0.74, "#9b5cff", px, 1.79, 0, g));
      box(0.86, 0.85, 0.16, "#9b5cff", 0, 1.78, -0.38, g);
      box(0.9, 0.3, 0.72, "#9b5cff", 0, 1.39, 0.02, g);
      box(0.14, 0.14, 0.05, "#ffd60a", 0.26, 2.2, 0.41, g);
    } else {
      box(0.8, 0.14, 0.2, rambut, 0.04, 2.14, 0.34, g);
      box(0.6, 0.55, 0.16, rambut, 0, 1.45, -0.36, g);
      [-0.36, 0.36].forEach(px => box(0.14, 0.4, 0.2, rambut, px, 1.5, -0.28, g));
      box(0.4, 0.14, 0.4, rambut, 0.08, 2.38, 0.08, g);
    }
    g.position.set(x, 0, z);
    scene.add(g);
    return { g, kaki };
  }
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
