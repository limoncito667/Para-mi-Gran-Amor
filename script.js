
const CONFIG = {
  // Texto de la carta 
  carta:
    "Aveses te miro y no se como decirte o mostrarte lo mucho que te Amo, " +
    "Mucho es lo que siento y demasiado loque significas para mi," +
    "Ojala algun dia poder vivir contigo para haci reír, hablar, llorar, renegar, correr, saltar, todo a tu lado, " +
    "Recuerdo cada momento que estube contigo y cada momento que salimos, cada momento contigo es un regalo. ♥",

  // Fotos
  fotos: [
    { src: "foto1.jpg", texto: "Contigo…" },
    { src: "foto2.jpg", texto: "Siempre…" },
    { src: "foto3.jpg", texto: "Soy…" },
    { src: "foto4.jpg", texto: "Muy…" },
    { src: "foto5.jpg", texto: "Feliz…" },
    { src: "foto6.jpg", texto: "Me gustas…" },
    { src: "foto7.jpg", texto: "Mucho…" },
    { src: "foto8.jpg", texto: "💗…" }
    
  ],

  // Video 
  video: "Video.mp4",
  portada: "portada.png",

  // Música
  musica: "musica.mp3",

  // Cajita de recuerdos: fecha, título y texto
  recuerdos: [
    { fecha: "MARIA", titulo: "Lo que siento por ti", texto: "Para mi eres una persona muy especial, me atraes mucho cada dia, cuando te miro no puedo dejar de apreciarte lo hermosa que eres, aunque parezca estupido, tu sonrisa, tus ojos, tu nariz, tus labios, tu cabello, tus manos, amo cada parte de ti, cuando estoy contigo haces que el corazon se me acelere al 100, y mi nariz exaltar por tu aroma y mis manos temblar por lo cerca que estas, TE AMO MARIA." },
    { fecha: "TE", titulo: "Lugar especial", texto: "Recuerdo el primer dia que salimos a tomar Mate, en aquel parque y donde nos sentamos, el momento, el lugar y sobre todo con quien estaba ahi, el primer dia que salimos y el dia que subimos al cerro son los momentos mas especiales que guardo conmigo." },
    { fecha: "AMO", titulo: "El momento que nunca olvidaré", texto: "Nunca olvidare el momento que me hiciste subir a los juegos en las alasitas, casi me muero, pero estar contigo es lo mejor que me ha pasado." },
    { fecha: "MUCHO ", titulo: "Una anécdota solo nuestra", texto: "El dia que lloramos cerca de tu casa, en las gradas bajo un cielo oscuro y sin personas alrededor." }
  ]
};


const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Estrellas */
(() => {
  const box = $("#stars");
  for (let i = 0; i < 70; i++) {
    const s = document.createElement("i");
    s.className = "star";
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 60}%;animation-delay:${Math.random() * 3}s`;
    box.appendChild(s);
  }
})();

/* Corazón pixel art */
(() => {
  const map = [
    "..###.###..", ".####.####.", "#####.#####".replace(".", "#"),
    "###########", "###########", ".#########.", "..#######..", "...#####...", "....###....", ".....#....."
  ];
  const svg = $("#pixelHeart");
  map.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === "#") svg.insertAdjacentHTML("beforeend", `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`);
  }));
  svg.insertAdjacentHTML("beforeend", `<rect class="hl" x="1" y="1" width="1" height="1"/><rect class="hl" x="2" y="1" width="1" height="1"/><rect class="hl" x="1" y="2" width="1" height="1"/>`);
})();

/* Corazones y pétalos flotantes */
const symbols = ["❤", "♥", "🌹", "🌸", "💗"];
function floater() {
  const el = document.createElement("span");
  el.className = "floater";
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  const dur = 8 + Math.random() * 8;
  el.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 22}px;color:#ff6f9c;` +
    `--dx:${(Math.random() - .5) * 120}px;--rot:${(Math.random() - .5) * 120}deg;animation-duration:${dur}s`;
  $("#floaters").appendChild(el);
  setTimeout(() => el.remove(), dur * 1000);
}
if (!reduce) setInterval(floater, 1100);
$("#moreHearts").addEventListener("click", () => {
  for (let i = 0; i < 30; i++) setTimeout(floater, i * 70);
});

/* Carta: escritura al aparecer */
const letter = $("#letterText");
let typed = false;
function typeLetter() {
  if (typed) return; typed = true;
  if (reduce) { letter.textContent = CONFIG.carta; return; }
  letter.classList.add("typing");
  let i = 0;
  const t = setInterval(() => {
    letter.textContent = CONFIG.carta.slice(0, ++i);
    if (i >= CONFIG.carta.length) { clearInterval(t); letter.classList.remove("typing"); }
  }, 35);
}

/* Galería */
const gallery = $("#gallery");
CONFIG.fotos.forEach((f, i) => {
  const rot = (i % 2 ? 1 : -1) * (2 + Math.random() * 5);
  const d = document.createElement("figure");
  d.className = "polaroid reveal";
  d.tabIndex = 0;
  d.style.setProperty("--r", rot + "deg");
  d.innerHTML = `<div class="ph"><img src="${f.src}" alt="${f.texto}" loading="lazy"></div><span>${f.texto} ♡</span>`;
  d.querySelector("img").onerror = (e) => e.target.remove(); // si falta la foto, queda el fondo de color
  gallery.appendChild(d);
});

/* Cajita de recuerdos */
const list = $("#memories");
CONFIG.recuerdos.forEach((r) => {
  const li = document.createElement("li");
  li.innerHTML = `<button aria-expanded="false"><span class="date">${r.fecha}</span><span>${r.titulo}</span><span class="plus">✚</span></button><div class="txt"><p>${r.texto}</p></div>`;
  const btn = li.querySelector("button"), txt = li.querySelector(".txt");
  btn.onclick = () => {
    const open = li.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    txt.style.maxHeight = open ? txt.scrollHeight + 40 + "px" : 0;
  };
  list.appendChild(li);
});

/* Video personalizado */
const player = $("#player"), v = $("#video"), seek = $("#seek"), time = $("#time");
const fmt = (s) => isNaN(s) ? "0:00" : Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
if (CONFIG.video) v.src = CONFIG.video; else player.classList.add("empty");
if (CONFIG.portada) v.poster = CONFIG.portada;
v.addEventListener("error", () => player.classList.add("empty"));
const toggle = () => { if (player.classList.contains("empty")) return; v.paused ? v.play() : v.pause(); };
$("#bigPlay").onclick = toggle; $("#btnPlay").onclick = toggle; v.onclick = toggle;
v.onplay = () => { if (!music.paused) setMusic(false); player.classList.add("playing"); $("#btnPlay").textContent = "❚❚"; };
v.onpause = () => { player.classList.remove("playing"); $("#btnPlay").textContent = "▶"; };
v.ontimeupdate = () => { seek.value = (v.currentTime / v.duration) * 100 || 0; time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`; };
v.onloadedmetadata = () => time.textContent = `0:00 / ${fmt(v.duration)}`;
seek.oninput = () => v.currentTime = (seek.value / 100) * v.duration;
$("#btnMute").onclick = () => { v.muted = !v.muted; $("#btnMute").textContent = v.muted ? "🔇" : "🔊"; };
$("#btnFull").onclick = () => document.fullscreenElement ? document.exitFullscreen() : (player.requestFullscreen || v.webkitEnterFullscreen).call(player.requestFullscreen ? player : v);

/* Música de fondo opcional */
const music = $("#music"), bug = $("#ladybug"), toast = $("#toast");
if (CONFIG.musica) { music.src = CONFIG.musica; music.volume = .45; }
function say(msg) { toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2600); }
function setMusic(on) {
  if (!on) { music.pause(); bug.classList.remove("on"); bug.setAttribute("aria-pressed", "false"); return; }
  if (!CONFIG.musica) return say("Agrega tu canción en la carpeta media");
  music.play().then(() => { bug.classList.add("on"); bug.setAttribute("aria-pressed", "true"); })
    .catch(() => say("Coloca tu canción en media/musica.mp3"));
}
bug.addEventListener("click", () => setMusic(music.paused));
music.addEventListener("error", () => { bug.classList.remove("on"); say("Coloca tu canción en media/musica.mp3"); });

/* Aparición al desplazarse */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    if (e.target.classList.contains("letter")) typeLetter();
    io.unobserve(e.target);
  });
}, { threshold: .2 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (el.classList.contains("polaroid") ? i * 0.12 : 0) + "s"; io.observe(el); });
