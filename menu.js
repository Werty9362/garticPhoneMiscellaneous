// Menù comune a tutte le pagine: gestisce il pulsante "condividi".

function mostraAvviso(testo) {
  const a = document.getElementById("avviso");
  a.textContent = testo;
  a.hidden = false;
  clearTimeout(mostraAvviso.timer);
  mostraAvviso.timer = setTimeout(() => (a.hidden = true), 2000);
}

async function condividi() {
  // Link alla pagina dei disegni con #random: chi lo apre vede un disegno a caso.
  const url = new URL("disegno.html#random", location.href).href;

  if (navigator.share) {
    try {
      await navigator.share({ title: "GarticPhone madness", url });
    } catch (e) {
      // l'utente ha chiuso il pannello di condivisione: niente da fare
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(url);
    mostraAvviso("Link copiato!");
  } catch (e) {
    prompt("Copia questo link:", url);
  }
}

document.getElementById("btn-condividi").addEventListener("click", condividi);
