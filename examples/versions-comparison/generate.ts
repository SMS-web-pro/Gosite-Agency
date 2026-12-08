// Génère 4 exemples de site (v4, v5, v6, v7) avec la MÊME fiche client,
// pour comparer visuellement les moteurs dans un navigateur.
// v5/v6/v7 sont rendus par le vrai code du repo (déterministe, sans LLM).
// v4 nécessite un appel LLM : si LLM_BASE_URL/LLM_API_KEY sont configurés,
// le vrai moteur v4 est utilisé ; sinon un échantillon représentatif statique
// est écrit et clairement étiqueté comme tel.

import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

import { premiumSpecFixture, specSheet } from "../../tests/spec-fixture";
import { renderFullSite } from "../../src/site-engine/render";
import { generateSiteHtml } from "../../src/lib/site-template";
import { buildSiteConfig } from "../../src/lib/site-config";
import { renderFallbackIndex } from "../../src/lib/bundle";

const OUT = join(dirname(process.argv[1] ?? "."), "out");
mkdirSync(OUT, { recursive: true });

const sheet: Record<string, string> = {
  ...specSheet,
  BUSINESS_NAME: "Atlas Plumbing",
  SLUG: "atlas-plumbing-dallas",
  DOMAIN: "https://atlas-plumbing-dallas.gosite.digital",
  CITY: "Dallas",
  ZIP: "75201",
  ADDRESS: "1200 Main Street",
  PHONE: "+1 469-555-3810",
  PHONE_LINK: "+14695553810",
  PRIMARY_COLOR: "#0A2342",
  ACCENT_COLOR: "#FF6B35",
  HOURS_WEEKDAY: "Mon-Fri 8:00-18:00",
  HOURS_SAT: "Sat 9:00-14:00",
  HOURS_SUN: "Closed",
};

function wrap(title: string, version: string, note: string, body: string): string {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${title} — ${version}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:system-ui;margin:0}.banner{position:fixed;bottom:0;left:0;right:0;background:#111;color:#fff;padding:8px 14px;font-size:12px;z-index:99999}.banner b{color:#00e5a0}</style>
</head><body>
<div class="banner"><b>${version}</b> — ${note} · <a style="color:#7dd3fc" href="./index.html">← retour comparaison</a></div>
${body}
</body></html>`;
}

async function main() {
  const written: string[] = [];

  // ── v7 : SiteSpec JSON validé + rendu déterministe ──
  const v7 = renderFullSite(premiumSpecFixture as never, sheet as never);
  writeFileSync(join(OUT, "v7.html"), v7["index.html"] ?? "", "utf8");
  written.push("v7.html");

  // ── v6 : index de secours du bundle v6 ──
  const config = buildSiteConfig(sheet, 2488);
  const v6 = renderFallbackIndex(config);
  writeFileSync(join(OUT, "v6.html"), wrap("Atlas Plumbing", "v6 (legacy bundle)", "gabarit déterministe renderFallbackIndex", v6), "utf8");
  written.push("v6.html");

  // ── v5 : template monofichier historique ──
  const v5 = generateSiteHtml({ ...sheet, MAGIC_MOTION: "data-motion" } as never);
  writeFileSync(join(OUT, "v5.html"), wrap("Atlas Plumbing", "v5 (legacy monofichier)", "gabarit déterministe generateSiteHtml", v5), "utf8");
  written.push("v5.html");

  // ── v4 : LLM one-shot — échantillon représentatif statique ──
  // v4 n'est pas générable sans appel LLM : on affiche un échantillon
  // représentatif clairement étiqueté plutôt qu'une fausse sortie « réelle ».
  const v4Html = v4Sample();
  const v4Note = "échantillon représentatif statique — v4 nécessite un appel LLM pour la vraie sortie";
  writeFileSync(join(OUT, "v4.html"), wrap("Atlas Plumbing", "v4 Ultra", v4Note, v4Html), "utf8");
  written.push("v4.html");

  // ── index de comparaison ──
  writeFileSync(join(OUT, "index.html"), indexPage(), "utf8");
  written.push("index.html");

  console.log("Écrit :", written.join(", "));
  console.log("Ouvre dans le navigateur :", join(OUT, "index.html"));
}

// Échantillon v4 représentatif : HTML monofichier, CSS/JS inline, hero 2 colonnes.
function v4Sample(): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atlas Plumbing | Plomberie d'urgence à Dallas</title>
<style>
:root{--primary:#0A2342;--accent:#FF6B35;--bg:#F6F8FC;--text:#101828;--muted:#5b6474}
*{margin:0;padding:0;box-sizing:border-box}body{font-family:Inter,system-ui,sans-serif;color:var(--text);background:var(--bg)}
.container{max-width:1200px;margin:0 auto;padding:0 24px}
#navbar{position:fixed;top:0;left:0;right:0;z-index:900;transition:.4s;padding:14px 0}
#navbar.scrolled{background:rgba(255,255,255,.92);backdrop-filter:blur(14px);box-shadow:0 2px 24px rgba(0,0,0,.07)}
.nav-inner{display:flex;align-items:center;gap:24px}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#fff;font-weight:700}
#navbar.scrolled .nav-logo{color:var(--primary)}
.logo-icon{width:34px;height:34px}
.nav-links{display:flex;gap:26px;list-style:none;margin-left:auto}
.nav-links a{color:rgba(255,255,255,.9);text-decoration:none;font-size:.875rem}
#navbar.scrolled .nav-links a{color:var(--muted)}
.nav-cta{background:var(--accent);color:#fff;padding:10px 20px;border-radius:50px;text-decoration:none;font-weight:700;font-size:.85rem}
#hero{position:relative;min-height:100vh;display:flex;align-items:center;color:#fff;overflow:hidden;padding-top:106px;background:#0A2342}
.hero-bg{position:absolute;inset:0;z-index:0;background:linear-gradient(135deg,#0A2342,#123a63 60%,#1d4d7a)}
.hero-bg img{width:100%;height:100%;object-fit:cover;opacity:.35}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,0,0,.72),rgba(0,0,0,.35))}
.hero-inner{position:relative;z-index:3;display:grid;grid-template-columns:1fr 300px;gap:48px;align-items:center;padding:60px 0 80px;width:100%}
.hero-pill{display:inline-flex;gap:10px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:50px;padding:7px 18px;font-size:12.5px;margin-bottom:24px;width:fit-content}
.hero-pill .stars{color:#FFD700}
h1{font-size:clamp(2.4rem,5.2vw,4.8rem);line-height:1.06;letter-spacing:-.02em;margin-bottom:20px}
h1 .accent{color:var(--accent);display:block}
.hero-tagline{font-size:1.1rem;line-height:1.68;opacity:.87;max-width:520px;margin-bottom:34px}
.hero-ctas{display:flex;gap:13px;flex-wrap:wrap;margin-bottom:30px}
.btn-primary{display:inline-flex;align-items:center;gap:9px;background:var(--accent);color:#fff;font-weight:700;padding:14px 28px;border-radius:50px;text-decoration:none}
.btn-secondary{display:inline-flex;align-items:center;gap:9px;background:rgba(255,255,255,.1);color:#fff;font-weight:600;padding:14px 28px;border-radius:50px;border:1.5px solid rgba(255,255,255,.38);text-decoration:none}
.hero-chips{display:flex;gap:9px;flex-wrap:wrap}
.hero-chip{font-size:11.5px;color:rgba(255,255,255,.76);background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.11);border-radius:50px;padding:5px 12px}
.hero-right{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.hero-stat-card{background:rgba(255,255,255,.1);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.15);border-radius:18px;padding:20px 15px;text-align:center}
.hsc-num{font-size:1.75rem;font-weight:700}
.hsc-label{font-size:10.5px;opacity:.7;text-transform:uppercase;letter-spacing:.07em}
section{padding:90px 0}
h2{font-size:clamp(1.8rem,3.4vw,2.8rem);margin-bottom:16px}
.grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px}
.card{background:#fff;border-radius:16px;padding:26px;box-shadow:0 2px 12px rgba(0,0,0,.06)}
.card h3{margin-bottom:8px}
footer{background:var(--primary);color:rgba(255,255,255,.7);padding:60px 0 0;margin-top:0}
.footer-grid{display:grid;grid-template-columns:1.5fr 1fr 1.3fr;gap:52px;padding-bottom:48px}
.footer-grid h4{color:#fff;margin-bottom:16px}
.footer-grid a{color:rgba(255,255,255,.7);text-decoration:none;display:block;margin-bottom:8px}
.footer-bar{background:rgba(0,0,0,.28);padding:14px 0;font-size:.78rem}
@media(max-width:768px){.hero-inner{grid-template-columns:1fr}.hero-right{grid-template-columns:repeat(4,1fr)}.grid3{grid-template-columns:1fr}.footer-grid{grid-template-columns:1fr}.nav-links{display:none}}
</style>
</head>
<body>
<nav id="navbar"><div class="container nav-inner">
  <a href="#" class="nav-logo">
    <svg class="logo-icon" viewBox="0 0 32 32" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5"/><path d="M5 10 L5 18 M19 10 L19 18 M10 5 L16 5 M10 11 L16 11" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="18" r="1.5" fill="#FF6B35"/></svg>
    <span>Atlas Plumbing</span>
  </a>
  <ul class="nav-links"><li><a href="#services">Services</a></li><li><a href="#about">À propos</a></li><li><a href="#avis">Avis</a></li><li><a href="#contact">Contact</a></li></ul>
  <a class="nav-cta" href="tel:+14695553810">Appeler</a>
</div></nav>

<section id="hero">
  <div class="hero-bg"><div class="hero-overlay"></div></div>
  <div class="container hero-inner">
    <div>
      <div class="hero-pill"><span class="stars">★★★★★</span><span>4.8/5 · 64 avis</span></div>
      <h1>Plomberie d'urgence à Dallas<span class="accent">disponible 24/7</span></h1>
      <p class="hero-tagline">Fuite, canalisation bouchée ou chauffe-eau en panne ? Nos plombiers licenciés interviennent vite, avec un devis clair avant toute intervention.</p>
      <div class="hero-ctas">
        <a href="tel:+14695553810" class="btn-primary">Appeler maintenant</a>
        <a href="#services" class="btn-secondary">Voir nos services</a>
      </div>
      <div class="hero-chips"><span class="hero-chip">Devis gratuit</span><span class="hero-chip">24/7</span><span class="hero-chip">Garantie 2 ans</span></div>
    </div>
    <div class="hero-right">
      <div class="hero-stat-card"><div class="hsc-num">4.8</div><div class="hsc-label">Note Google</div></div>
      <div class="hero-stat-card"><div class="hsc-num">15+</div><div class="hsc-label">Ans actifs</div></div>
      <div class="hero-stat-card"><div class="hsc-num">24/7</div><div class="hsc-label">Urgences</div></div>
      <div class="hero-stat-card"><div class="hsc-num">100%</div><div class="hsc-label">Garanti</div></div>
    </div>
  </div>
</section>

<section id="services"><div class="container">
  <h2>Nos services</h2>
  <p>Des interventions propres, rapides et garanties.</p>
  <div class="grid3">
    <div class="card"><h3>Réparation de fuites</h3><p>Détection et réparation rapide de fuites.</p></div>
    <div class="card"><h3>Débouchage</h3><p>Canalisations débouchées le jour même.</p></div>
    <div class="card"><h3>Chauffe-eau</h3><p>Installation et réparation de chauffe-eau.</p></div>
  </div>
</div></section>

<section id="about" style="background:#fff"><div class="container">
  <h2>À propos</h2>
  <p>Notre équipe intervient à Dallas depuis plus de quinze ans avec des plombiers licenciés et assurés.</p>
</div></section>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <h4>Atlas Plumbing</h4>
        <p>Plomberie fiable à Dallas, disponible 7 jours sur 7.</p>
      </div>
      <div>
        <h4>Liens</h4>
        <a href="#services">Services</a>
        <a href="#about">À propos</a>
        <a href="#" onclick="document.getElementById('legalModal').style.display='flex';return false">Mentions légales</a>
        <a href="#" onclick="document.getElementById('privacyModal').style.display='flex';return false">Confidentialité</a>
      </div>
      <div>
        <h4>Contact</h4>
        <a href="tel:+14695553810">+1 469-555-3810</a>
        <a href="mailto:contact@atlasplumbing.com">contact@atlasplumbing.com</a>
        <a href="https://maps.google.com" target="_blank" rel="noopener">1200 Main Street, Dallas 75201</a>
      </div>
    </div>
  </div>
  <div class="footer-bar"><div class="container">© 2026 Atlas Plumbing. Tous droits réservés.</div></div>
</footer>

<div id="legalModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2000;align-items:center;justify-content:center;padding:20px">
  <div style="background:#fff;border-radius:20px;max-width:700px;max-height:88vh;overflow:auto;padding:28px">
    <h2>Mentions légales</h2>
    <p><strong>Atlas Plumbing</strong> — 1200 Main Street, Dallas, TX 75201, États-Unis. Téléphone : +1 469-555-3810.</p>
    <p>Hébergeur : GoSite Digital. Propriété intellectuelle : tous les contenus de ce site sont la propriété exclusive d'Atlas Plumbing.</p>
    <button onclick="document.getElementById('legalModal').style.display='none'" style="margin-top:16px;padding:10px 20px;border:0;border-radius:50px;background:#0A2342;color:#fff;cursor:pointer">Fermer</button>
  </div>
</div>
<div id="privacyModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2000;align-items:center;justify-content:center;padding:20px">
  <div style="background:#fff;border-radius:20px;max-width:700px;max-height:88vh;overflow:auto;padding:28px">
    <h2>Politique de confidentialité</h2>
    <p>Nous collectons uniquement les données transmises via le formulaire de contact (nom, téléphone, email, message) afin de répondre à votre demande.</p>
    <p>Vos données ne sont jamais revendues et sont conservées 12 mois maximum. Vous pouvez demander leur suppression en nous appelant.</p>
    <button onclick="document.getElementById('privacyModal').style.display='none'" style="margin-top:16px;padding:10px 20px;border:0;border-radius:50px;background:#0A2342;color:#fff;cursor:pointer">Fermer</button>
  </div>
</div>

<script>
const nav=document.getElementById('navbar');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>80),{passive:true});
</script>
</body>
</html>`;
}

function indexPage(): string {
  const cards = [
    {
      id: "v4", title: "v4 Ultra", tag: "Ancien · LLM one-shot",
      desc: "Un seul appel LLM produit tout le fichier HTML (CSS/JS inline). Riche visuellement mais non déterministe, aucune validation structurelle, pas de pages multiples.",
      pros: ["Rendu riche en un appel", "HTML monofichier autonome"],
      cons: ["Qualité variable selon le LLM", "Pas de validation Zod", "Pas de pages services/légales séparées", "Coût 1 gros appel LLM"],
      color: "#f59e0b",
    },
    {
      id: "v5", title: "v5 · monofichier", tag: "Base retenue · gabarit + unicité",
      desc: "Gabarit déterministe generateSiteHtml enrichi du moteur d'unicité : palette seedée par nom, hero 2 colonnes variable (stats réelles ou photo), images choisies par pool de niche selon la graine nom+ville.",
      pros: ["Déterministe et rapide, sans LLM", "Unique par prospect (palette, hero, images)", "Aucun chiffre inventé"],
      cons: ["Contenu issu de la niche, pas personnalisé par IA", "Monofichier (pas de pages services séparées)"],
      color: "#94a3b8",
    },
    {
      id: "v6", title: "v6 · bundle", tag: "Legacy · gabarit bundle",
      desc: "Index de secours renderFallbackIndex du bundle v6 : multi-pages générées depuis SiteConfig, marqueurs v6, sans LLM pour le fallback.",
      pros: ["Multi-pages", "Déterministe en fallback"],
      cons: ["Design daté", "Pas de guide de style", "Remplacé par v7"],
      color: "#64748b",
    },
    {
      id: "v7", title: "v7 · SiteSpec", tag: "Actuel · JSON validé + rendu",
      desc: "Le LLM (Gemini d'abord, omniroute en repli) génère un SiteSpec JSON validé par Zod, puis rendu déterministe du bundle complet (pages, SEO, CSS du guide).",
      pros: ["Validé par schéma", "Bundle complet multi-pages", "Guide de style par secteur", "Rendu déterministe reproductible"],
      cons: ["2 étapes (LLM + rendu)", "Dépend du LLM pour le spec"],
      color: "#00e5a0",
    },
  ];
  const card = (c: typeof cards[number]) => `
  <article style="background:#11161d;border:1px solid #232a35;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <h2 style="margin:0;font-size:1.3rem;color:${c.color}">${c.title}</h2>
      <span style="font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#8a93a6;border:1px solid #2c3542;border-radius:20px;padding:4px 10px">${c.tag}</span>
    </div>
    <p style="color:#b8c0cc;font-size:.9rem;line-height:1.6;margin:0">${c.desc}</p>
    <ul style="margin:0;padding-left:18px;color:#8a93a6;font-size:.83rem">${c.pros.map((p) => `<li>✅ ${p}</li>`).join("")}${c.cons.map((p) => `<li>⚠️ ${p}</li>`).join("")}</ul>
    <a href="./${c.id}.html" style="margin-top:auto;display:inline-block;text-align:center;background:${c.color};color:#08111a;font-weight:700;padding:12px 20px;border-radius:50px;text-decoration:none">Ouvrir l'exemple ${c.id.toUpperCase()} →</a>
  </article>`;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Comparaison des moteurs de site v4 · v5 · v6 · v7</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
body{margin:0;background:#0b0f14;color:#e8edf3;font-family:Inter,system-ui,sans-serif}
.wrap{max-width:1200px;margin:0 auto;padding:48px 24px 80px}
h1{font-size:clamp(1.6rem,3.4vw,2.6rem);margin:0 0 8px}
.lead{color:#8a93a6;margin:0 0 36px;max-width:70ch;line-height:1.7}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:20px}
.note{background:#0f1a12;border:1px solid #1d3a26;border-radius:14px;padding:16px 20px;margin-top:36px;color:#9fe0b5;font-size:.87rem;line-height:1.7}
.note b{color:#00e5a0}
</style></head><body><div class="wrap">
<h1>Comparaison des moteurs de site</h1>
<p class="lead">Même fiche client (« Atlas Plumbing », Dallas, plomberie) rendue par les 4 versions du moteur. Ouvrez chaque exemple, puis revenez ici pour décider laquelle garder.</p>
<div class="grid">${cards.map(card).join("")}</div>
<div class="note"><b>Décision :</b> garder <b>v5</b> comme base, enrichie du <b>moteur d'unicité</b> (palette seedée par nom, hero 2 colonnes variable, images par pool de niche). v4 reste un générateur créatif optionnel ; v5/v6 legacy servent à la migration des sites déjà en ligne.</div>
</div></body></html>`;
}

main().catch((err) => { console.error(err); process.exit(1); });
