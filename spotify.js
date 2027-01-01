// open.spotify.com, en el mundo de la página: silencia los anuncios mientras duran (como en Twitch). No bloquea ni salta nada:
// el anuncio corre entero y la música sigue sola. Lo prende content.js con <html data-hiber-spa="1">.
(() => {
  const AD = '[data-testid="context-item-info-ad-title"],[data-testid="context-item-info-ad-subtitle"],[data-testid="ad-countdown-timer"]';
  const media = new Set(), hushed = new Set();
  // El reproductor de Spotify puede no estar en el documento: se lo conoce cuando arranca.
  const play = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { media.add(this); return play.call(this); };
  setInterval(() => {
    if (document.documentElement.dataset.hiberSpa && document.querySelector(AD)) media.forEach((m) => { if (!m.muted) { m.muted = true; hushed.add(m); } });
    else { hushed.forEach((m) => { m.muted = false; }); hushed.clear(); } // solo lo que silenció Hiber
  }, 250);
})();
