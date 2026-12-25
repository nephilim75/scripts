// ============================================================
// Saisonschmuck für Webseiten - powered by pc-fee.com
// https://pc-fee.com | https://github.com/nephilim75/scripts
//
// Schmückt eine Webseite im Winter, zu Ostern und zu Halloween und schaltet
// sich jedes Jahr nach dem Datum von selbst ein und aus. Eine Datei, keine
// weiteren Abhängigkeiten, keine Cookies, keine Verbindung zu anderen Servern.
//
// Anleitung: https://pc-fee.com/saisonschmuck/
//
// Einbau, am Ende der Seite vor </body>:
//   <script src="/saison.js" defer></script>
//
// Vorschau zu jeder Zeit: ?saison=winter, ?saison=ostern oder ?saison=halloween
// an die Adresse hängen. ?saison=aus schaltet den Schmuck ab.
//
// AI-Transparenzhinweis:
// Dieses Skript wurde unter Einsatz von KI-Modellen (Claude) recherchiert,
// erstellt und iterativ überarbeitet. Alle technischen Aussagen wurden gegen
// die Dokumentation von MDN und WordPress geprüft. Vor produktivem Einsatz
// eigenverantwortlich prüfen.
//
// Lizenz: MIT
// ============================================================
(() => {
  'use strict';

  // ---------- Einstellungen ----------
  const EINSTELLUNGEN = {
    saisons: ['winter', 'ostern', 'halloween'], // Nicht gewünschte einfach streichen
    flocken: 70,                                // Schneeflocken auf einem großen Bildschirm
    knopf: true,                                // Knopf zum Anhalten, unten links
    ebene: 900,                                 // z-index: höher = weiter vorn
  };

  // ---------- Welche Saison ist heute? ----------
  // Ostersonntag im gregorianischen Kalender (Monat ab 0)
  const ostersonntag = (jahr) => {
    const a = jahr % 19, b = Math.floor(jahr / 100), c = jahr % 100;
    const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
    const m = Math.floor((a + 11 * d + 22 * e) / 451), n = d + e - 7 * m + 114;
    return new Date(jahr, Math.floor(n / 31) - 1, (n % 31) + 1);
  };

  // Der erste und der letzte Tag zählen jeweils mit
  const saisonAm = (heute) => {
    const tag = (heute.getMonth() + 1) * 100 + heute.getDate();
    if (tag >= 1201 || tag <= 106) return 'winter';       // 1. Dezember bis 6. Januar
    if (tag >= 1024 && tag <= 1031) return 'halloween';   // 24. bis 31. Oktober
    const o = ostersonntag(heute.getFullYear());
    const abstand = Math.round((Date.UTC(heute.getFullYear(), heute.getMonth(), heute.getDate())
      - Date.UTC(o.getFullYear(), o.getMonth(), o.getDate())) / 864e5);
    return abstand >= -14 && abstand <= 1 ? 'ostern' : ''; // 14 Tage vorher bis Ostermontag
  };

  const wunsch = new URLSearchParams(location.search).get('saison');
  const saison = ['winter', 'ostern', 'halloween', 'aus'].includes(wunsch) ? wunsch : saisonAm(new Date());
  if (!EINSTELLUNGEN.saisons.includes(saison)) return;

  // ---------- Zeichnungen ----------
  const ei = (x, groesse, drehung, farbe, muster) => `<g transform="translate(${x} 88) rotate(${drehung}) scale(${groesse})">
    <path d="M0 0C-15 0-21-11-20-22C-19-38-9-52 0-52C9-52 19-38 20-22C21-11 15 0 0 0z" fill="${farbe}" stroke="#4a4a4a" stroke-width="1.5"/>
    <path d="${muster}" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></g>`;
  const ZACKEN = 'M-17-28L-11-21L-5-28L1-21L7-28L13-21L18-28', RINGE = 'M-18-31Q0-25 18-31M-18-18Q0-12 18-18';
  const gras = (x) => `<path fill="#5d8a3a" d="M${x} 90l3-20l4 20zM${x + 7} 90l5-28l3 28zM${x + 15} 90l1-18l6 18zM${x + 22} 90l6-24l2 24z"/>`;
  const kuerbis = (x, s) => `<g transform="translate(${x} 90) scale(${s})"><path d="M-3-54Q-4-68 8-72L13-66Q5-64 6-54z" fill="#5d6b34"/>
    <g fill="#e8751a" stroke="#8f3f05" stroke-width="1.5"><ellipse cx="-20" cy="-28" rx="20" ry="26"/><ellipse cx="20" cy="-28" rx="20" ry="26"/><ellipse cy="-28" rx="22" ry="28"/></g>
    <path d="M-22-32L-14-44L-6-32zM6-32L14-44L22-32zM-26-20Q0-10 26-20Q18-4 8-5L6-10L0-10L-2-4Q-18-4-26-20z" fill="#3a1d04"/></g>`;
  const FLEDERMAUS = 'M0 6L-5-6L-7 0C-16-14-30-14-42-6C-32-4-28 4-28 12C-22 6-14 8-11 14C-6 10-2 12 0 18C2 12 6 10 11 14C14 8 22 6 28 12C28 4 32-4 42-6C30-14 16-14 7 0L5-6z';

  // Je Saison: linke und rechte untere Ecke, jeweils 220 x 90
  const ECKEN = {
    winter: ['<path d="M0 90V38Q30 30 62 52Q104 44 134 70Q176 66 214 90z" fill="#fff" stroke="#c9d3dc" stroke-width="1.5"/>',
      '<path d="M220 90V46Q196 34 168 56Q128 46 100 72Q56 68 12 90z" fill="#fff" stroke="#c9d3dc" stroke-width="1.5"/>'],
    ostern: [gras(4) + ei(46, 1, -9, '#e8751a', ZACKEN) + ei(92, 1.15, 6, '#3b7ea1', RINGE) + gras(116),
      gras(70) + ei(128, 1.1, -6, '#b5487a', RINGE) + ei(176, .95, 8, '#5d8a3a', ZACKEN) + gras(192)],
    halloween: ['', kuerbis(92, .7) + kuerbis(162, 1)], // links sitzt der Knopf
  };

  const start = () => {
    const wenigBewegung = matchMedia('(prefers-reduced-motion: reduce)');
    // Eine eigene Ebene über der Seite, die keine Klicks abfängt und von Screenreadern übersprungen wird
    const ebene = document.createElement('div');
    ebene.setAttribute('aria-hidden', 'true');
    Object.assign(ebene.style, { position: 'fixed', inset: '0', overflow: 'hidden', pointerEvents: 'none', zIndex: EINSTELLUNGEN.ebene });
    ECKEN[saison].forEach((bild, i) => {
      const ecke = document.createElement('div');
      Object.assign(ecke.style, { position: 'absolute', bottom: '0', [i ? 'right' : 'left']: '0', width: 'clamp(110px, 17vw, 220px)', lineHeight: '0' });
      ecke.innerHTML = `<svg viewBox="0 0 220 90" width="100%">${bild}</svg>`;
      ebene.append(ecke);
    });
    document.body.append(ebene);

    let laeuft = false, los = () => {}, halt = () => {};

    if (saison === 'winter') {
      const flaeche = document.createElement('canvas'), stift = flaeche.getContext('2d');
      Object.assign(flaeche.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      ebene.prepend(flaeche);
      let breite, hoehe, flocken = [], bild = 0, zuletzt = 0;
      const neueFlocke = (oben) => ({ x: Math.random() * breite, y: oben ? -8 : Math.random() * hoehe, r: 1.5 + Math.random() * 3, v: 22 + Math.random() * 38, s: Math.random() * 6.3 });
      const messen = () => {
        const dichte = Math.min(devicePixelRatio || 1, 2);
        breite = innerWidth; hoehe = innerHeight;
        flaeche.width = breite * dichte; flaeche.height = hoehe * dichte;
        stift.setTransform(dichte, 0, 0, dichte, 0, 0);
        // Kleine Bildschirme bekommen weniger Flocken
        const anzahl = Math.round(EINSTELLUNGEN.flocken * Math.min(1, (breite * hoehe) / 1.2e6));
        flocken = Array.from({ length: anzahl }, () => neueFlocke(false));
      };
      const zeichnen = (zeit) => {
        const schritt = Math.min(.05, (zeit - zuletzt) / 1000 || 0); zuletzt = zeit;
        stift.clearRect(0, 0, breite, hoehe);
        // Weiß mit feinem Rand, damit die Flocken auch auf hellen Seiten zu sehen sind
        stift.fillStyle = '#fff'; stift.strokeStyle = 'rgba(120,140,160,.55)'; stift.lineWidth = .8;
        flocken.forEach((f, i) => {
          f.y += f.v * schritt; f.s += schritt;
          if (f.y > hoehe + 8) { flocken[i] = neueFlocke(true); return; }
          stift.beginPath(); stift.arc(f.x + Math.sin(f.s) * 14, f.y, f.r, 0, 6.3); stift.fill(); stift.stroke();
        });
        bild = requestAnimationFrame(zeichnen);
      };
      addEventListener('resize', messen);
      los = () => { messen(); zuletzt = performance.now(); bild = requestAnimationFrame(zeichnen); };
      halt = () => { cancelAnimationFrame(bild); stift.clearRect(0, 0, breite || 0, hoehe || 0); };
    }

    if (saison === 'halloween') {
      const tiere = [[12, 18, .8], [82, 14, 1], [90, 42, .6], [6, 52, .5]].map(([links, oben, groesse], i) => {
        const tier = document.createElement('div');
        Object.assign(tier.style, { position: 'absolute', left: links + '%', top: oben + '%', width: 84 * groesse + 'px', lineHeight: '0' });
        tier.innerHTML = `<svg viewBox="-44 -16 88 36" width="100%"><path d="${FLEDERMAUS}" fill="#3a3a3a" stroke="#fff" stroke-width="1"/></svg>`;
        ebene.append(tier);
        const flug = tier.animate([{ transform: 'translate(-24px, 10px) rotate(-4deg)' }, { transform: 'translate(8px, -16px) rotate(3deg)' }, { transform: 'translate(30px, 8px) rotate(-3deg)' }],
          { duration: 5200 + i * 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' });
        flug.pause(); return flug;
      });
      los = () => tiere.forEach((t) => t.play());
      halt = () => tiere.forEach((t) => t.pause());
    }

    const schalte = (an) => { if (an === laeuft) return; laeuft = an; an ? los() : halt(); };

    // Was sich länger bewegt, muss man anhalten können. Zu Ostern bewegt sich nichts, da braucht es keinen Knopf
    let knopf = null;
    if (EINSTELLUNGEN.knopf && saison !== 'ostern') {
      knopf = document.createElement('button');
      knopf.type = 'button';
      Object.assign(knopf.style, { position: 'fixed', left: '12px', bottom: '12px', zIndex: EINSTELLUNGEN.ebene + 1, minHeight: '36px', padding: '0 12px', border: '1px solid #4a4a4a', borderRadius: '18px', background: '#fff', color: '#2b2b2b', font: '600 14px/1 system-ui, sans-serif', cursor: 'pointer' });
      knopf.addEventListener('click', () => { schalte(!laeuft); beschrifte(); });
      document.body.append(knopf);
    }
    const beschrifte = () => {
      if (!knopf) return;
      const was = saison === 'winter' ? 'Schnee' : 'Fledermäuse';
      knopf.textContent = `${was} ${laeuft ? 'anhalten' : 'starten'}`;
    };

    // „Weniger Bewegung“ im Betriebssystem: Der Schmuck bleibt stehen, bis jemand ihn selbst startet
    schalte(!wenigBewegung.matches); beschrifte();
    wenigBewegung.addEventListener('change', () => { schalte(!wenigBewegung.matches); beschrifte(); });
  };

  if (document.body) start(); else addEventListener('DOMContentLoaded', start);
})();
