const el = (id) => document.getElementById(id);

let indice = 0;
let audio = null;
let caricato = false;

function indiceCasuale(escludi) {
  if (DISEGNI.length < 2) return 0;
  let i;
  do {
    i = Math.floor(Math.random() * DISEGNI.length);
  } while (i === escludi);
  return i;
}

function vaiA(i) {
  location.hash = DISEGNI[i].id;
}

function fermaSuono() {
  if (audio) {
    audio.pause();
    audio = null;
  }
}

function mostra() {
  const id = decodeURIComponent(location.hash.slice(1));

  if (id === "random" || id === "primo") {
    // Sceglie il disegno e mette il suo id nell'indirizzo,
    // così il tasto "indietro" non riporta a #random o #primo.
    // Se arriva dal pulsante (pagina già aperta) evita il disegno attuale.
    indice = id === "primo" ? 0 : indiceCasuale(caricato ? indice : -1);
    history.replaceState(null, "", "#" + DISEGNI[indice].id);
  } else {
    const trovato = DISEGNI.findIndex((d) => d.id === id);
    indice = trovato === -1 ? 0 : trovato;
  }

  const d = DISEGNI[indice];
  const n = DISEGNI.length;

  fermaSuono();

  el("titolo").textContent = d.titolo;
  el("immagine").src = d.file;
  el("immagine").alt = d.titolo;
  el("btn-suono").hidden = !d.suono;
  el("prec").href = "#" + DISEGNI[(indice - 1 + n) % n].id;
  el("succ").href = "#" + DISEGNI[(indice + 1) % n].id;
  el("contatore").textContent = (indice + 1) + " / " + n;
  document.title = d.titolo + " – GarticPhone madness";
  caricato = true;
}

function suona() {
  const d = DISEGNI[indice];
  if (!d.suono) return;
  fermaSuono();
  audio = new Audio(d.suono);
  audio.play().catch(() => {});
}

// Pulsanti
el("btn-suono").addEventListener("click", suona);

// Frecce della tastiera
document.addEventListener("keydown", (e) => {
  const n = DISEGNI.length;
  if (e.key === "ArrowLeft") vaiA((indice - 1 + n) % n);
  if (e.key === "ArrowRight") vaiA((indice + 1) % n);
});

// Swipe su telefono
let inizioX = null;
el("visore").addEventListener("touchstart", (e) => {
  inizioX = e.touches[0].clientX;
}, { passive: true });
el("visore").addEventListener("touchend", (e) => {
  if (inizioX === null) return;
  const dx = e.changedTouches[0].clientX - inizioX;
  const n = DISEGNI.length;
  if (dx > 50) vaiA((indice - 1 + n) % n);
  if (dx < -50) vaiA((indice + 1) % n);
  inizioX = null;
});

window.addEventListener("hashchange", mostra);
mostra();
