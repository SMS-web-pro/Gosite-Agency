"use strict";
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};

// src/site-engine/css/generate-theme.ts
function fontHrefs(pairing) {
  return FONT_MAP[pairing].hrefs;
}
function hexToRgb(hex) {
  const h = hex.replace("#", "");
  const n = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const int = Number.parseInt(n, 16);
  if (!Number.isFinite(int)) return "0, 0, 0";
  return `${int >> 16 & 255}, ${int >> 8 & 255}, ${int & 255}`;
}
function generateThemeCSS(palette, fontPairing, borderRadius) {
  const fonts = FONT_MAP[fontPairing];
  const radius = RADIUS_MAP[borderRadius];
  return `
:root {
  /* Palette */
  --color-primary: ${palette.primary};
  --color-accent: ${palette.accent};
  --color-bg: ${palette.neutralBg};
  --color-text: ${palette.textDark};
  --color-text-light: ${palette.textLight};
  --color-primary-rgb: ${hexToRgb(palette.primary)};
  --color-accent-rgb: ${hexToRgb(palette.accent)};

  /* Typography */
  --font-heading: ${fonts.heading};
  --font-body: ${fonts.body};
  --font-size-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
  --font-size-h1: clamp(2rem, 1.5rem + 2.5vw, 3.5rem);
  --font-size-h2: clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem);
  --font-size-h3: clamp(1.15rem, 1rem + 0.75vw, 1.5rem);
  --line-height-body: 1.65;
  --line-height-heading: 1.15;

  /* Spacing */
  --space-xs: 0.5rem;
  --space-sm: 1rem;
  --space-md: 2rem;
  --space-lg: 4rem;
  --space-xl: 6rem;
  --section-padding: clamp(3rem, 5vw, 6rem) clamp(1rem, 5vw, 3rem);

  /* Borders */
  --radius-sm: ${radius.sm};
  --radius-md: ${radius.md};
  --radius-lg: ${radius.lg};
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
  --shadow-md: 0 4px 12px rgba(0,0,0,0.1);
  --shadow-lg: 0 8px 30px rgba(0,0,0,0.12);

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-base: 250ms ease;
  --transition-slow: 400ms ease;

  /* Container */
  --container-max: 1200px;
  --container-narrow: 800px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;
}
var google, FONT_MAP, RADIUS_MAP;
var init_generate_theme = __esm({
  "src/site-engine/css/generate-theme.ts"() {
    "use strict";
    google = (families) => `https://fonts.googleapis.com/css2?${families}&display=swap`;
    FONT_MAP = {
      "inter+cabinet": {
        heading: "'Cabinet Grotesk', sans-serif",
        body: "'Inter', sans-serif",
        // Cabinet Grotesk n'est pas sur Google Fonts : Fontshare + Google.
        hrefs: [
          "https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@500,700,800&display=swap",
          google("family=Inter:wght@400;500;600")
        ]
      },
      "playfair+source": {
        heading: "'Playfair Display', serif",
        body: "'Source Sans 3', sans-serif",
        hrefs: [google("family=Playfair+Display:wght@500;600;700&family=Source+Sans+3:wght@400;500;600")]
      },
      "poppins+inter": {
        heading: "'Poppins', sans-serif",
        body: "'Inter', sans-serif",
        hrefs: [google("family=Poppins:wght@500;600;700&family=Inter:wght@400;500;600")]
      },
      "dm-serif+dm-sans": {
        heading: "'DM Serif Display', serif",
        body: "'DM Sans', sans-serif",
        hrefs: [google("family=DM+Serif+Display&family=DM+Sans:wght@400;500;700")]
      },
      "rubik+karla": {
        heading: "'Rubik', sans-serif",
        body: "'Karla', sans-serif",
        hrefs: [google("family=Rubik:wght@500;600;700&family=Karla:wght@400;500;700")]
      },
      "lora+nunito": {
        heading: "'Lora', serif",
        body: "'Nunito', sans-serif",
        hrefs: [google("family=Lora:wght@500;600;700&family=Nunito:wght@400;500;700")]
      },
      "montserrat+opensans": {
        heading: "'Montserrat', sans-serif",
        body: "'Open Sans', sans-serif",
        hrefs: [google("family=Montserrat:wght@500;600;700&family=Open+Sans:wght@400;500;600")]
      },
      "fraunces+manrope": {
        heading: "'Fraunces', serif",
        body: "'Manrope', sans-serif",
        hrefs: [google("family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Manrope:wght@400;500;600")]
      },
      "space-grotesk+inter": {
        heading: "'Space Grotesk', sans-serif",
        body: "'Inter', sans-serif",
        hrefs: [google("family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600")]
      },
      "archivo+inter": {
        heading: "'Archivo', sans-serif",
        body: "'Inter', sans-serif",
        hrefs: [google("family=Archivo:wght@500;600;700&family=Inter:wght@400;500;600")]
      }
    };
    RADIUS_MAP = {
      sharp: { sm: "2px", md: "4px", lg: "6px" },
      soft: { sm: "4px", md: "8px", lg: "12px" },
      rounded: { sm: "8px", md: "12px", lg: "20px" },
      pill: { sm: "12px", md: "20px", lg: "9999px" }
    };
  }
});

// src/site-engine/css/base.ts
var BASE_CSS;
var init_base = __esm({
  "src/site-engine/css/base.ts"() {
    "use strict";
    BASE_CSS = `
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}}
body{margin:0;font-family:var(--font-body);font-size:var(--font-size-base);line-height:var(--line-height-body);color:var(--color-text);background:var(--color-bg);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{max-width:100%;height:auto;display:block}
svg{display:inline-block;vertical-align:middle}
h1,h2,h3,h4,h5,h6{font-family:var(--font-heading);line-height:var(--line-height-heading);margin:0 0 var(--space-sm);font-weight:700;letter-spacing:-.01em}
h1{font-size:var(--font-size-h1)}
h2{font-size:var(--font-size-h2)}
h3{font-size:var(--font-size-h3)}
p{margin:0 0 var(--space-sm)}
p:last-child{margin-bottom:0}
a{color:var(--color-primary);text-decoration:none;transition:color var(--transition-fast)}
a:hover{text-decoration:underline}
ul,ol{margin:0;padding:0;list-style:none}
button{font:inherit;color:inherit}
:focus-visible{outline:3px solid var(--color-accent);outline-offset:2px;border-radius:var(--radius-sm)}
.container{width:100%;max-width:var(--container-max);margin-inline:auto;padding-inline:clamp(1rem,4vw,2rem)}
.container-narrow{max-width:var(--container-narrow)}
.section{padding:var(--section-padding)}
section[id]{scroll-margin-top:84px}
.section-head{max-width:720px;margin:0 auto var(--space-md);text-align:center}
.section-sub{color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:1.05rem;max-width:60ch;margin-inline:auto}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.skip-link{position:absolute;left:-9999px;top:0;z-index:1000;background:var(--color-primary);color:var(--color-text-light);padding:.75rem 1.25rem;border-radius:0 0 var(--radius-md) 0}
.skip-link:focus{left:0}
/* R\xE9v\xE9lation au scroll \u2014 activ\xE9e uniquement si le JS a pos\xE9 .has-js (sinon
   le contenu reste visible avec JS d\xE9sactiv\xE9). */
html.has-js .reveal{opacity:0;transform:translateY(18px);transition:opacity .6s ease,transform .6s ease}
html.has-js .reveal.is-visible{opacity:1;transform:none}
html.has-js .hero-immersive [data-anim]{opacity:0;transform:translateY(22px);transition:opacity .7s ease,transform .7s ease}
html.has-js .hero-immersive [data-anim].is-visible{opacity:1;transform:none}
@media (prefers-reduced-motion: reduce){
  html.has-js .reveal,
  html.has-js .hero-immersive [data-anim]{opacity:1!important;transform:none!important;transition:none!important}
}
/* D\xE9grad\xE9s de repli quand une image ne charge pas (onerror masque l'img). */
.hero-media,.hero-bg,.about-media,.gallery-item,.hero-immersive-media{background:linear-gradient(135deg,color-mix(in srgb,var(--color-primary) 82%,#000) 0%,var(--color-primary) 45%,var(--color-accent) 100%)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.85rem 1.6rem;border-radius:var(--radius-full);font-family:var(--font-heading);font-weight:700;font-size:.95rem;letter-spacing:.01em;line-height:1;border:2px solid transparent;cursor:pointer;transition:transform var(--transition-fast),box-shadow var(--transition-fast),background-color var(--transition-fast),border-color var(--transition-fast);text-decoration:none;white-space:nowrap}
.btn:hover{text-decoration:none;transform:translateY(-2px)}
.btn:active{transform:translateY(0)}
.btn-accent{background:var(--color-accent-ui,var(--color-accent));color:var(--color-on-accent,#fff);box-shadow:var(--shadow-md)}
.btn-accent:hover{background:var(--color-accent-ui,var(--color-accent));color:var(--color-on-accent,#fff);box-shadow:var(--shadow-lg)}
.btn-primary{background:var(--color-primary);color:var(--color-text-light);box-shadow:var(--shadow-md)}
.btn-primary:hover{background:color-mix(in srgb,var(--color-primary) 85%,#000);color:var(--color-text-light);box-shadow:var(--shadow-lg)}
.btn-ghost{border-color:color-mix(in srgb,var(--color-text) 25%,transparent);color:var(--color-text);background:transparent}
.btn-ghost:hover{border-color:var(--color-text);background:color-mix(in srgb,var(--color-text) 5%,transparent)}
.btn-glass{background:rgba(255,255,255,.16);border-color:rgba(255,255,255,.45);color:#fff;backdrop-filter:blur(8px)}
.btn-glass:hover{background:rgba(255,255,255,.26);color:#fff}
.btn-block{width:100%}
@media (prefers-reduced-motion: reduce){.btn:hover{transform:none}}
@keyframes premium-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes premium-float{from{transform:scale(1.02) translateY(0)}to{transform:scale(1.06) translateY(-1.5%)}}
@keyframes premium-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
.hero-immersive-media img{animation:premium-float 18s ease-in-out infinite alternate}
.hero-eyebrow,.hero-scroll-cue,.reputation-card,.brand-mark svg{animation:premium-in .8s cubic-bezier(.16,1,.3,1) both}
html.has-js:not(.gsap-ready) .reveal,
html.has-js:not(.gsap-ready) .hero-immersive [data-anim]{opacity:1;transform:none;animation:premium-in .7s cubic-bezier(.16,1,.3,1) both}
html.has-js:not(.gsap-ready) .services-grid-3 .reveal:nth-child(2),
html.has-js:not(.gsap-ready) .gallery-masonry .reveal:nth-child(2),
html.has-js:not(.gsap-ready) .testimonials-grid .reveal:nth-child(2){animation-delay:80ms}
html.has-js:not(.gsap-ready) .services-grid-3 .reveal:nth-child(3),
html.has-js:not(.gsap-ready) .gallery-masonry .reveal:nth-child(3),
html.has-js:not(.gsap-ready) .testimonials-grid .reveal:nth-child(3){animation-delay:160ms}
html.has-js:not(.gsap-ready) .services-grid-3 .reveal:nth-child(n+4),
html.has-js:not(.gsap-ready) .gallery-masonry .reveal:nth-child(n+4){animation-delay:240ms}
@media (prefers-reduced-motion: reduce){.hero-immersive-media img,.hero-eyebrow,.hero-scroll-cue,.reputation-card,.brand-mark svg,html.has-js:not(.gsap-ready) .reveal,html.has-js:not(.gsap-ready) .hero-immersive [data-anim]{animation:none!important}}
`;
  }
});

// src/site-engine/css/components.ts
var COMPONENTS_CSS;
var init_components = __esm({
  "src/site-engine/css/components.ts"() {
    "use strict";
    COMPONENTS_CSS = `
/* ===== Header ===== */
.site-header{position:sticky;top:0;z-index:100;background:color-mix(in srgb,var(--color-bg) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);transition:background-color .25s ease,box-shadow .25s ease,border-color .25s ease}
.site-header.is-scrolled{background:color-mix(in srgb,var(--color-bg) 95%,transparent);box-shadow:0 8px 28px color-mix(in srgb,var(--color-text) 14%,transparent);border-bottom-color:color-mix(in srgb,var(--color-text) 12%,transparent)}
.header-inner{display:flex;align-items:center;gap:1rem;min-height:68px;position:relative}
.brand{display:inline-flex;align-items:center;gap:.65rem;font-family:var(--font-heading);font-weight:800;font-size:1.15rem;color:var(--color-text);text-decoration:none;white-space:nowrap;z-index:2}
.brand:hover{text-decoration:none;color:var(--color-primary)}
.brand-mark{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:var(--radius-md);background:linear-gradient(135deg,var(--color-primary),var(--color-accent));color:var(--color-text-light);box-shadow:var(--shadow-sm);flex-shrink:0}
.brand-mark svg{display:block;width:28px;height:28px}
.brand-mark.brand-light{background:color-mix(in srgb,var(--color-accent) 22%,transparent);color:var(--color-accent);box-shadow:none}
.brand-wordmark{line-height:1.05}
.footer-brand .brand{color:#fff;font-size:1.25rem}
.footer-brand .brand-light{color:var(--color-accent)}
.nav-toggle{position:absolute;opacity:0;pointer-events:none}
.nav-burger{display:flex;flex-direction:column;justify-content:center;gap:5px;margin-inline-start:auto;width:44px;height:44px;padding:10px;cursor:pointer;border-radius:var(--radius-sm)}
.burger-line{display:block;width:22px;height:2px;background:var(--color-text);transition:transform var(--transition-fast),opacity var(--transition-fast)}
.nav-toggle:checked~.nav-burger .burger-line:nth-last-of-type(3){transform:translateY(7px) rotate(45deg)}
.nav-toggle:checked~.nav-burger .burger-line:nth-last-of-type(2){opacity:0}
.nav-toggle:checked~.nav-burger .burger-line:nth-last-of-type(1){transform:translateY(-7px) rotate(-45deg)}
.site-nav{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:var(--color-bg);border-bottom:1px solid color-mix(in srgb,var(--color-text) 10%,transparent);box-shadow:var(--shadow-lg);padding:.5rem 1rem 1rem}
.site-nav a{display:block;padding:.8rem .5rem;font-weight:600;color:var(--color-text);border-radius:var(--radius-sm)}
.site-nav a:hover{background:color-mix(in srgb,var(--color-primary) 7%,transparent);text-decoration:none}
.nav-toggle:checked~.site-nav{display:flex}
.header-cta{display:none}
@media (min-width:900px){
  .nav-burger{display:none}
  .site-nav{position:static;display:flex;flex-direction:row;align-items:center;gap:.25rem;margin-inline-start:auto;background:transparent;border:0;box-shadow:none;padding:0}
  .site-nav a{padding:.5rem .75rem;font-size:.95rem;color:color-mix(in srgb,var(--color-text) 82%,transparent)}
  .site-nav a:hover{background:transparent;color:var(--color-primary)}
  .header-cta{display:inline-flex;padding:.65rem 1.15rem;font-size:.9rem}
}

/* ===== Hero ===== */
.hero{position:relative;overflow:hidden}
.hero h1{max-width:20ch}
.hero-sub{font-size:clamp(1.05rem,1rem + .4vw,1.25rem);color:color-mix(in srgb,var(--color-text) 74%,transparent);max-width:56ch;margin-bottom:var(--space-md)}
.chips{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:var(--space-md)}
.chips li{background:color-mix(in srgb,var(--color-primary) 8%,transparent);border:1px solid color-mix(in srgb,var(--color-primary) 22%,transparent);color:var(--color-primary);font-weight:600;font-size:.85rem;padding:.4rem .9rem;border-radius:var(--radius-full)}
.chips-center{justify-content:center}
.hero-actions{display:flex;flex-wrap:wrap;gap:.75rem}
.hero-split{padding:clamp(2.5rem,6vw,5rem) 0}
.hero-split .hero-grid{display:grid;gap:var(--space-lg);align-items:center}
.hero-media{border-radius:var(--radius-lg);overflow:hidden;box-shadow:var(--shadow-lg);aspect-ratio:4/3;display:flex;align-items:stretch;justify-content:stretch}
.hero-media img{width:100%;height:100%;object-fit:cover}
.hero-split .hero-media{
  transform-style:preserve-3d;
  perspective:800px;
  transition:transform .3s ease;
}
.hero-split .hero-media:hover{
  transform:rotateY(6deg)rotateX(4deg)scale(1.03);
}
.hero-split .hero-media::before{
  content:"";
  position:absolute;
  inset:0;
  background:linear-gradient(135deg,rgba(255,255,255,0.07),transparent 50%);
  pointer-events:none;
  border-radius:var(--radius-lg);
  z-index:1;
}
@media (min-width:900px){.hero-split .hero-grid{grid-template-columns:1.05fr .95fr}}
.hero-centered{padding:clamp(3rem,8vw,6rem) 0;background:linear-gradient(180deg,color-mix(in srgb,var(--color-primary) 7%,var(--color-bg)) 0%,var(--color-bg) 100%);text-align:center}
.hero-centered .hero-sub,.hero-centered h1{margin-inline:auto}
.hero-kicker{text-transform:uppercase;letter-spacing:.14em;font-weight:700;font-size:.8rem;color:var(--color-accent);margin-bottom:var(--space-sm)}
.hero-centered-inner{display:flex;flex-direction:column;align-items:center}
.hero-fullwidth{min-height:76vh;display:flex;align-items:center;color:#fff}
.hero-bg{position:absolute;inset:0;z-index:0}
.hero-bg img{width:100%;height:100%;object-fit:cover}
.hero-overlay{position:absolute;inset:0;z-index:1;background:linear-gradient(180deg,rgba(0,0,0,.38) 0%,rgba(0,0,0,.62) 100%)}
.hero-fullwidth-inner{position:relative;z-index:2;text-align:center;padding-block:var(--space-xl)}
.hero-fullwidth h1,.hero-fullwidth .hero-sub{margin-inline:auto}
.hero-fullwidth .hero-sub{color:rgba(255,255,255,.88)}
.hero-fullwidth .chips li{background:rgba(255,255,255,.14);border-color:rgba(255,255,255,.4);color:#fff}
.hero-minimal{padding:clamp(2rem,5vw,4rem) 0;border-bottom:1px solid color-mix(in srgb,var(--color-text) 8%,transparent)}
.hero-immersive{position:relative;display:flex;align-items:flex-end;min-height:max(620px,92svh);overflow:hidden;isolation:isolate;background:var(--color-primary);color:var(--color-text-light)}
.hero-immersive-media{position:absolute;inset:0;z-index:0}
.hero-immersive-media img{width:100%;height:100%;object-fit:cover}
.hero-immersive-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(4,8,16,.18) 0%,rgba(4,8,16,.78) 100%)}
.hero-immersive-inner{position:relative;z-index:1;width:100%;padding-block:clamp(6rem,12vw,9rem) clamp(2.5rem,6vw,4.5rem)}
.hero-immersive h1{font-size:clamp(2.4rem,6vw,5.5rem);line-height:1;letter-spacing:-.04em;max-width:18ch;text-wrap:balance}
.hero-immersive .hero-sub{color:color-mix(in srgb,var(--color-text-light) 84%,transparent);max-width:52ch}
.hero-immersive .chips li{background:color-mix(in srgb,var(--color-text-light) 13%,transparent);border-color:color-mix(in srgb,var(--color-text-light) 38%,transparent);color:var(--color-text-light);backdrop-filter:blur(8px)}
html[data-guide] .hero-immersive .chips li,
html[data-guide] .hero-fullwidth .chips li{background:color-mix(in srgb,var(--color-text-light) 13%,transparent);border-color:color-mix(in srgb,var(--color-text-light) 38%,transparent);color:var(--color-text-light)}
.hero-immersive .btn-glass{background:color-mix(in srgb,var(--color-text-light) 12%,transparent);border-color:color-mix(in srgb,var(--color-text-light) 46%,transparent);color:var(--color-text-light)}
.hero-eyebrow{font-size:.8rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--color-text-light);margin-bottom:.85rem}
.hero-scroll-cue{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;margin-top:var(--space-md);border:1px solid color-mix(in srgb,var(--color-text-light) 40%,transparent);border-radius:var(--radius-full);color:var(--color-text-light);font-size:1.1rem;text-decoration:none;background:color-mix(in srgb,var(--color-text-light) 8%,transparent)}
.hero-scroll-cue:hover{background:color-mix(in srgb,var(--color-text-light) 18%,transparent);text-decoration:none}
.hero-immersive[data-hero="editorial-split"] .hero-immersive-media{inset:0 0 0 auto;width:min(46%,680px)}
.hero-immersive[data-hero="editorial-split"] .hero-immersive-overlay{background:linear-gradient(90deg,rgba(4,8,16,.16) 0%,rgba(4,8,16,.58) 100%)}
.hero-immersive[data-hero="collage"] .hero-immersive-media{inset:7% 5% 17% auto;width:min(42%,540px);border-radius:var(--radius-lg);overflow:hidden;box-shadow:0 28px 70px rgba(0,0,0,.28);transform:rotate(1.4deg)}
.hero-immersive[data-hero="collage"] .hero-immersive-overlay{background:linear-gradient(180deg,rgba(4,8,16,.04) 0%,rgba(4,8,16,.36) 100%)}
.hero-immersive[data-hero="brutalist"] .hero-immersive-media{inset:0 0 0 42%}
.hero-immersive[data-hero="brutalist"] h1{text-transform:uppercase;letter-spacing:-.055em}
.hero-immersive[data-hero="brutalist"] .hero-immersive-inner{border-left:10px solid var(--color-accent);padding-inline-start:clamp(1rem,4vw,3rem)}
.hero-immersive[data-hero="technical"] .hero-immersive-media{inset:0 0 0 38%;clip-path:polygon(8% 0,100% 0,100% 100%,0 100%)}
.hero-immersive[data-hero="technical"] .hero-immersive-inner{border-left:1px solid var(--color-accent);padding-inline-start:clamp(1rem,3vw,2rem)}
.hero-immersive[data-hero="technical"] h1{letter-spacing:-.03em}
@media (min-width:900px){.hero-immersive{min-height:max(680px,100svh)}}
@media (max-width:899px){
  .hero-immersive[data-hero="editorial-split"] .hero-immersive-media,
  .hero-immersive[data-hero="collage"] .hero-immersive-media,
  .hero-immersive[data-hero="brutalist"] .hero-immersive-media,
  .hero-immersive[data-hero="technical"] .hero-immersive-media{inset:0;width:auto;border-radius:0;clip-path:none;box-shadow:none;transform:none}
  .hero-immersive[data-hero="editorial-split"] .hero-immersive-overlay,
  .hero-immersive[data-hero="collage"] .hero-immersive-overlay{background:linear-gradient(180deg,rgba(4,8,16,.12) 0%,rgba(4,8,16,.8) 100%)}
  .hero-immersive[data-hero="brutalist"] .hero-immersive-inner,
  .hero-immersive[data-hero="technical"] .hero-immersive-inner{border-left:0;padding-inline-start:0}
}
@media (prefers-reduced-motion:reduce){
  .hero-immersive [data-anim]{opacity:1;transform:none;transition:none}
  .hero-immersive-media img{transform:none}
}

/* ===== Sections services ===== */
.services-grid{display:grid;gap:1rem}
.service-card{position:relative;background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-md);padding:1.5rem;box-shadow:var(--shadow-sm);transition:transform var(--transition-base),box-shadow var(--transition-base);display:flex;flex-direction:column;gap:.6rem;align-items:flex-start}
.service-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-lg)}
.service-card h3{margin:0;font-size:1.1rem}
.service-card h3 a{color:var(--color-text)}
.service-card h3 a:hover{color:var(--color-primary);text-decoration:none}
.service-card p{color:color-mix(in srgb,var(--color-text) 72%,transparent);font-size:.94rem;margin:0}
.icon-badge{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:var(--radius-md);background:linear-gradient(135deg,var(--color-primary),var(--color-accent));color:#fff;font-family:var(--font-heading);font-weight:800;font-size:1.15rem;box-shadow:var(--shadow-sm);flex-shrink:0}
.service-icon{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:var(--radius-md);background:linear-gradient(135deg,var(--color-primary),var(--color-accent));color:var(--color-text-light);font-family:var(--font-heading);font-weight:800;font-size:1.15rem;box-shadow:var(--shadow-sm);flex-shrink:0}
.service-icon svg{display:block;width:22px;height:22px}
.service-arrow{position:absolute;right:1.25rem;bottom:1.1rem;font-size:1.2rem;color:var(--color-accent);transition:transform var(--transition-fast)}
.service-card:hover .service-arrow{transform:translateX(4px)}
@media (min-width:640px){.services-grid-3,.services-grid-2{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1024px){.services-grid-3{grid-template-columns:repeat(3,1fr)}}
.services-list{display:grid;gap:0}
.services-list-item{display:flex;gap:1.25rem;align-items:flex-start;padding:1.35rem 0;border-bottom:1px solid color-mix(in srgb,var(--color-text) 10%,transparent)}
.services-list-num{font-family:var(--font-heading);font-weight:800;color:var(--color-accent);font-size:1rem;min-width:2.4rem;padding-top:.2rem}
.services-list-item h3{margin:0 0 .25rem;font-size:1.1rem}
.services-list-item h3 a{color:var(--color-text)}
.services-list-item p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.95rem}
.services-h{display:grid;gap:1rem}
.service-h-card{position:relative;display:flex;align-items:center;gap:1.1rem;background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-md);padding:1.25rem 3rem 1.25rem 1.25rem;box-shadow:var(--shadow-sm);transition:box-shadow var(--transition-base),transform var(--transition-base)}
.service-h-card:hover{box-shadow:var(--shadow-lg);transform:translateY(-3px)}
.service-h-body h3{margin:0 0 .2rem;font-size:1.05rem}
.service-h-body h3 a{color:var(--color-text)}
.service-h-body p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.92rem}
@media (min-width:1024px){.services-h{grid-template-columns:repeat(2,1fr)}}

/* ===== Process ===== */
.timeline{position:relative;display:grid;gap:var(--space-md);max-width:760px;margin-inline:auto;padding-inline-start:1.5rem;border-inline-start:2px solid color-mix(in srgb,var(--color-primary) 25%,transparent)}
.timeline-step{position:relative}
.timeline-dot{position:absolute;left:-2.35rem;top:.15rem;width:1.65rem;height:1.65rem;border-radius:var(--radius-full);background:var(--color-primary);color:var(--color-text-light);font-weight:700;font-size:.8rem;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 0 0 4px color-mix(in srgb,var(--color-primary) 15%,transparent)}
.timeline-body h3{margin:0 0 .25rem;font-size:1.1rem}
.timeline-body p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.95rem}
.process-numbered{display:grid;gap:1rem}
.process-card{position:relative;background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-md);padding:1.5rem;box-shadow:var(--shadow-sm)}
.process-num{display:block;font-family:var(--font-heading);font-weight:800;font-size:2rem;color:color-mix(in srgb,var(--color-accent) 80%,var(--color-text));margin-bottom:.5rem}
.process-card h3{margin:0 0 .3rem;font-size:1.05rem}
.process-card p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.94rem}
@media (min-width:768px){.process-numbered{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1024px){.process-numbered{grid-template-columns:repeat(3,1fr)}}
.process-icons{display:grid;gap:1.5rem;text-align:center}
.process-icon{display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:var(--radius-full);background:linear-gradient(135deg,var(--color-primary),var(--color-accent));color:#fff;font-family:var(--font-heading);font-weight:800;font-size:1.2rem;margin-bottom:.75rem;box-shadow:var(--shadow-md)}
.process-icon-step h3{margin:0 0 .25rem;font-size:1.05rem}
.process-icon-step p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.92rem}
@media (min-width:768px){.process-icons{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1024px){.process-icons{grid-template-columns:repeat(4,1fr)}}

/* ===== About ===== */
.about-grid{display:grid;gap:var(--space-lg);align-items:center}
.about-media{border-radius:var(--radius-lg);overflow:hidden;aspect-ratio:4/3;box-shadow:var(--shadow-lg)}
.about-media img{width:100%;height:100%;object-fit:cover}
.para{color:color-mix(in srgb,var(--color-text) 78%,transparent);max-width:64ch}
.highlights{display:flex;flex-wrap:wrap;gap:var(--space-md);margin-top:var(--space-md)}
.highlight{display:flex;flex-direction:column;gap:.15rem;padding-inline-start:1rem;border-inline-start:3px solid var(--color-accent)}
.highlight-value{font-family:var(--font-heading);font-weight:800;font-size:1.7rem;color:var(--color-primary);line-height:1}
.highlight-label{font-size:.88rem;color:color-mix(in srgb,var(--color-text) 65%,transparent)}
@media (min-width:900px){.about-grid{grid-template-columns:1.05fr .95fr}}

/* ===== FAQ ===== */
.faq-list{display:grid;gap:.75rem}
.faq-item{background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 9%,transparent);border-radius:var(--radius-md);padding:0;overflow:hidden;box-shadow:var(--shadow-sm)}
.faq-item summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:1.1rem 1.25rem;font-weight:700;font-family:var(--font-heading)}
.faq-item summary::-webkit-details-marker{display:none}
.faq-item summary::after{content:"+";font-size:1.35rem;color:var(--color-accent);line-height:1;transition:transform var(--transition-fast)}
.faq-item[open] summary::after{transform:rotate(45deg)}
.faq-item p{padding:0 1.25rem 1.2rem;margin:0;color:color-mix(in srgb,var(--color-text) 74%,transparent)}

/* ===== FAQ split ===== */
.faq-split .faq-grid{
  display:grid;
  gap:var(--space-md);
}
.faq-split .faq-column{
  display:flex;
  flex-direction:column;
  gap:var(--space-sm);
}
.faq-split .faq-item{
  background:color-mix(in srgb,var(--color-bg) 55%,#fff);
  border:1px solid color-mix(in srgb,var(--color-text) 9%,transparent);
  border-radius:var(--radius-md);
  padding:0;
  overflow:hidden;
  box-shadow:var(--shadow-sm);
}

/* ===== Testimonials ===== */
.testimonials-grid{display:grid;gap:1rem}
.testimonial-card{margin:0;background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-md);padding:1.5rem;box-shadow:var(--shadow-sm);display:flex;flex-direction:column;gap:.75rem}
.stars{color:var(--color-accent);font-size:1rem;letter-spacing:.08em}
.stars-dim{color:color-mix(in srgb,var(--color-text) 18%,transparent)}
.testimonial-card blockquote{margin:0}
.testimonial-card blockquote p{margin:0;color:color-mix(in srgb,var(--color-text) 80%,transparent);font-size:.98rem}
.testimonial-card figcaption{display:flex;flex-direction:column;gap:.1rem;margin-top:auto}
.testimonial-name{font-weight:700;font-family:var(--font-heading);font-size:.95rem}
.testimonial-role{font-size:.85rem;color:color-mix(in srgb,var(--color-text) 60%,transparent)}
@media (min-width:768px){.testimonials-grid{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1024px){.testimonials-grid{grid-template-columns:repeat(3,1fr)}}

.reputation-card{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:.75rem 1.5rem;padding:clamp(1.5rem,4vw,2.5rem);border-radius:var(--radius-lg);background:color-mix(in srgb,var(--color-primary) 7%,var(--color-bg));border:1px solid color-mix(in srgb,var(--color-primary) 14%,transparent);box-shadow:var(--shadow-sm);text-align:center}
.reputation-score{font-family:var(--font-heading);font-weight:800;font-size:clamp(2.2rem,5vw,3.5rem);color:var(--color-primary);line-height:1}
.reputation-count{font-weight:700;color:var(--color-text)}
.reputation-note{font-size:.9rem;color:color-mix(in srgb,var(--color-text) 65%,transparent)}

/* ===== Gallery ===== */
.gallery-item{position:relative;margin:0;border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-sm)}
.gallery-item img{width:100%;height:100%;object-fit:cover;transition:transform var(--transition-slow)}
.gallery-item:hover img{transform:scale(1.04)}
.gallery-item figcaption{position:absolute;inset-inline:0;bottom:0;padding:2.2rem .9rem .7rem;color:#fff;font-size:.85rem;font-weight:600;background:linear-gradient(180deg,transparent,rgba(0,0,0,.66))}
.gallery-masonry{columns:2;column-gap:.8rem}
.gallery-masonry-item{break-inside:avoid;margin-bottom:.8rem;aspect-ratio:1/1}
.gallery-masonry-item:nth-child(3n+2){aspect-ratio:4/5}
.gallery-grid-2x2{display:grid;grid-template-columns:repeat(2,1fr);gap:.8rem}
.gallery-grid-2x2 .gallery-item{aspect-ratio:1/1}
.gallery-slider{display:flex;gap:.8rem;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:.5rem;-webkit-overflow-scrolling:touch}
.gallery-slider .gallery-item{flex:0 0 78%;scroll-snap-align:start;aspect-ratio:4/3}
.gallery-full{display:grid;grid-template-columns:repeat(2,1fr);gap:.8rem}
.gallery-full .gallery-item{aspect-ratio:16/10}
@media (min-width:768px){.gallery-masonry{columns:3}}
@media (min-width:1024px){.gallery-masonry{columns:4}.gallery-slider .gallery-item{flex-basis:38%}}

/* ===== Contact ===== */
.contact-grid{display:grid;gap:var(--space-lg)}
.contact-line{color:color-mix(in srgb,var(--color-text) 78%,transparent);margin-bottom:.6rem}
.contact-map{margin-top:var(--space-md);border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-md)}
.contact-map iframe{width:100%;height:280px;border:0;display:block}
.contact-form{display:grid;gap:1rem;background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-lg);padding:clamp(1.25rem,3vw,2rem);box-shadow:var(--shadow-md)}
.form-field{display:flex;flex-direction:column;gap:.35rem;font-size:.9rem;font-weight:600}
.form-field input,.form-field textarea,.form-field select{width:100%;padding:.75rem .9rem;border:1px solid color-mix(in srgb,var(--color-text) 18%,transparent);border-radius:var(--radius-sm);background:#fff;font:inherit;font-weight:400;color:var(--color-text);transition:border-color var(--transition-fast),box-shadow var(--transition-fast)}
.form-field input:focus,.form-field textarea:focus,.form-field select:focus{outline:none;border-color:var(--color-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--color-primary) 18%,transparent)}
.form-field-full{grid-column:1/-1}
.hp-field{position:absolute;left:-9999px;width:1px;height:1px;opacity:0;overflow:hidden}
@media (min-width:768px){.contact-form{grid-template-columns:repeat(2,1fr)}.contact-form .btn,.contact-form .form-field-full{grid-column:1/-1}}
@media (min-width:900px){.contact-grid{grid-template-columns:.95fr 1.05fr;align-items:start}}

/* ===== Trust ===== */
.trust-title{text-align:center;text-transform:uppercase;letter-spacing:.12em;font-size:.8rem;font-weight:700;color:color-mix(in srgb,var(--color-text) 60%,transparent);margin-bottom:var(--space-sm)}
.trust-bar{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1rem;text-align:center;padding:var(--space-md) 0}
.trust-item{display:flex;flex-direction:column;gap:.2rem}
.trust-value{font-family:var(--font-heading);font-weight:800;font-size:1.6rem;color:var(--color-primary);line-height:1}
.trust-label{font-size:.85rem;color:color-mix(in srgb,var(--color-text) 65%,transparent)}

/* ===== Footer ===== */
.site-footer{margin-top:var(--space-xl);background:color-mix(in srgb,var(--color-text) 94%,#000);color:color-mix(in srgb,var(--color-text-light) 88%,transparent);padding-top:var(--space-lg)}
.footer-grid{display:grid;gap:var(--space-md);padding-bottom:var(--space-lg)}
.footer-brand{font-family:var(--font-heading);font-weight:800;font-size:1.25rem;color:#fff;margin-bottom:.4rem}
.footer-tagline{font-size:.92rem;color:color-mix(in srgb,var(--color-text-light) 65%,transparent)}
.site-footer h4{color:#fff;font-size:.85rem;text-transform:uppercase;letter-spacing:.1em;margin-bottom:.6rem}
.site-footer p,.site-footer a{color:color-mix(in srgb,var(--color-text-light) 78%,transparent);font-size:.92rem;line-height:1.7}
.site-footer a:hover{color:var(--color-accent)}
.footer-hours{white-space:pre-line}
.footer-bottom{display:flex;flex-wrap:wrap;gap:.75rem;justify-content:space-between;align-items:center;padding-block:1.1rem;border-top:1px solid color-mix(in srgb,var(--color-text-light) 14%,transparent);font-size:.85rem}
.footer-bottom p{color:color-mix(in srgb,var(--color-text-light) 55%,transparent)}
@media (min-width:768px){.footer-grid{grid-template-columns:2fr 1fr 1fr 1fr}}

/* ===== Pages int\xE9rieures ===== */
.page-hero{padding:clamp(2rem,4vw,3.5rem) 0 clamp(1.5rem,3vw,2.5rem);border-bottom:1px solid color-mix(in srgb,var(--color-text) 8%,transparent)}
.breadcrumb{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem;font-size:.82rem;color:color-mix(in srgb,var(--color-text) 60%,transparent);margin-bottom:var(--space-sm)}
.breadcrumb a{color:color-mix(in srgb,var(--color-text) 60%,transparent)}
.breadcrumb a:hover{color:var(--color-primary)}
.breadcrumb span[aria-hidden]{opacity:.5}
.page-hero h1{max-width:24ch}
.prose{max-width:var(--container-narrow)}
.prose h2{margin-top:var(--space-md)}
.para-em{font-family:var(--font-heading);font-weight:600;color:var(--color-primary)}
.check-list{display:grid;gap:.55rem;margin-top:var(--space-md)}
.check-list li{position:relative;padding-inline-start:1.6rem;color:color-mix(in srgb,var(--color-text) 82%,transparent)}
.check-list li::before{content:"";position:absolute;left:0;top:.45em;width:.65rem;height:.65rem;border-radius:var(--radius-full);background:var(--color-accent)}
.section-alt{background:color-mix(in srgb,var(--color-primary) 5%,var(--color-bg))}
.mt-lg{margin-top:var(--space-lg)}
.cta-band{background:linear-gradient(135deg,var(--color-primary),color-mix(in srgb,var(--color-primary) 70%,var(--color-accent)));color:var(--color-text-light)}
.cta-band h2{color:var(--color-text-light);margin-bottom:.25rem}
.cta-band p{color:color-mix(in srgb,var(--color-text-light) 82%,transparent);margin:0}
.cta-band .btn-ghost{border-color:rgba(255,255,255,.45);color:var(--color-text-light)}
.cta-band .btn-ghost:hover{border-color:#fff;background:rgba(255,255,255,.1);color:#fff}
.cta-band-inner{display:flex;flex-direction:column;gap:var(--space-md);align-items:flex-start}
.values-grid{display:grid;gap:1rem;margin-top:var(--space-sm)}
.value-card{color:var(--color-text);background:color-mix(in srgb,var(--color-bg) 55%,#fff);border:1px solid color-mix(in srgb,var(--color-text) 8%,transparent);border-radius:var(--radius-md);padding:1.35rem;box-shadow:var(--shadow-sm)}
.value-card h3{margin:0 0 .3rem;font-size:1.05rem}
.value-card p{margin:0;color:color-mix(in srgb,var(--color-text) 70%,transparent);font-size:.94rem}
.legal-block{margin-bottom:var(--space-md)}
.legal-block:last-child{margin-bottom:0}
.legal-updated{font-size:.85rem;color:color-mix(in srgb,var(--color-text) 55%,transparent);margin-top:.5rem}
.error-page{text-align:center;padding-block:clamp(4rem,10vw,8rem)}
.error-code{font-family:var(--font-heading);font-weight:800;font-size:clamp(4rem,10vw,7rem);line-height:1;color:color-mix(in srgb,var(--color-primary) 18%,transparent);margin:0 0 .5rem}
.error-page .para{margin-inline:auto;max-width:48ch;margin-bottom:var(--space-md)}
@media (min-width:768px){.values-grid{grid-template-columns:repeat(2,1fr)}.cta-band-inner{flex-direction:row;align-items:center;justify-content:space-between}}
@media (min-width:1024px){.values-grid{grid-template-columns:repeat(3,1fr)}}

/* ===== Mobile bar ===== */
.mobile-bar{position:fixed;inset-inline:0;bottom:0;z-index:200;display:flex;gap:.6rem;padding:.55rem .8rem calc(.55rem + env(safe-area-inset-bottom));background:color-mix(in srgb,var(--color-bg) 94%,transparent);backdrop-filter:blur(10px);border-top:1px solid color-mix(in srgb,var(--color-text) 10%,transparent)}
.mbar-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:.45rem;padding:.8rem .5rem;border-radius:var(--radius-full);font-weight:700;font-size:.92rem;color:#fff;text-decoration:none}
.mbar-btn:hover{text-decoration:none;opacity:.92}
.mbar-call{background:var(--color-primary)}
.mbar-wa{background:#1f9d55}
.mbar-contact{background:var(--color-accent-ui,var(--color-accent));color:var(--color-on-accent,#fff)}
body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}
@media (min-width:900px){.mobile-bar{display:none}body{padding-bottom:0}}
`;
  }
});

// src/site-engine/site-spec.schema.ts
var import_zod, STYLE_GUIDE_IDS, HERO_VARIANTS, MOTION_LEVELS, PALETTE_MODES, DesignSpecSchema, SectionHero, SectionServices, SectionProcess, SectionAbout, SectionFaq, SectionTestimonials, SectionGallery, SectionContact, SectionTrust, HomeSectionSchema, ServicePageSchema, AboutPageSchema, LegalPageSchema, SiteSpecSchema;
var init_site_spec_schema = __esm({
  "src/site-engine/site-spec.schema.ts"() {
    "use strict";
    import_zod = require("zod");
    STYLE_GUIDE_IDS = [
      "craft-scrapbook",
      "ai-brutalist",
      "calendly-navy",
      "awesomic-grid",
      "interviews-editorial",
      "officevibe-playful",
      "basis-technical"
    ];
    HERO_VARIANTS = [
      "immersive-full",
      "editorial-split",
      "collage",
      "brutalist",
      "technical",
      "3d-split"
    ];
    MOTION_LEVELS = ["subtle", "balanced", "expressive"];
    PALETTE_MODES = ["guide", "brand"];
    DesignSpecSchema = import_zod.z.object({
      styleGuide: import_zod.z.enum(STYLE_GUIDE_IDS),
      hero: import_zod.z.enum(HERO_VARIANTS),
      motion: import_zod.z.enum(MOTION_LEVELS),
      paletteMode: import_zod.z.enum(PALETTE_MODES)
    });
    SectionHero = import_zod.z.object({
      type: import_zod.z.literal("hero"),
      headline: import_zod.z.string().min(10).max(80),
      subheadline: import_zod.z.string().min(20).max(200),
      eyebrow: import_zod.z.string().max(48).optional(),
      primaryCta: import_zod.z.object({
        label: import_zod.z.string().max(30),
        action: import_zod.z.enum(["call", "form", "whatsapp", "booking"])
      }),
      secondaryCta: import_zod.z.object({
        label: import_zod.z.string().max(30),
        action: import_zod.z.enum(["scroll", "link"])
      }).optional(),
      chips: import_zod.z.array(import_zod.z.string().max(40)).min(3).max(6),
      style: import_zod.z.enum(["split", "centered", "fullwidth-bg", "minimal", "immersive"])
    });
    SectionServices = import_zod.z.object({
      type: import_zod.z.literal("services"),
      title: import_zod.z.string().max(60),
      subtitle: import_zod.z.string().max(120).optional(),
      layout: import_zod.z.enum(["grid-3", "grid-2", "list", "cards-horizontal"]),
      items: import_zod.z.array(import_zod.z.object({
        title: import_zod.z.string().max(50),
        slug: import_zod.z.string().regex(/^[a-z0-9-]+$/),
        shortDesc: import_zod.z.string().max(120),
        icon: import_zod.z.string().max(30)
      })).min(3).max(12)
    });
    SectionProcess = import_zod.z.object({
      type: import_zod.z.literal("process"),
      title: import_zod.z.string().max(60),
      steps: import_zod.z.array(import_zod.z.object({
        title: import_zod.z.string().max(40),
        desc: import_zod.z.string().max(100)
      })).min(3).max(6),
      layout: import_zod.z.enum(["timeline", "numbered", "icons-row"])
    });
    SectionAbout = import_zod.z.object({
      type: import_zod.z.literal("about"),
      title: import_zod.z.string().max(60),
      paragraphs: import_zod.z.array(import_zod.z.string().max(300)).min(1).max(4),
      highlights: import_zod.z.array(import_zod.z.object({
        value: import_zod.z.string().max(10),
        label: import_zod.z.string().max(30)
      })).min(2).max(4)
    });
    SectionFaq = import_zod.z.object({
      type: import_zod.z.literal("faq"),
      title: import_zod.z.string().max(60),
      variant: import_zod.z.enum(["default", "split"]).optional(),
      items: import_zod.z.array(import_zod.z.object({
        question: import_zod.z.string().max(100),
        answer: import_zod.z.string().max(400)
      })).min(4).max(10)
    });
    SectionTestimonials = import_zod.z.object({
      type: import_zod.z.literal("testimonials"),
      title: import_zod.z.string().max(60),
      items: import_zod.z.array(import_zod.z.object({
        name: import_zod.z.string().max(30),
        role: import_zod.z.string().max(40).optional(),
        text: import_zod.z.string().max(200),
        rating: import_zod.z.number().int().min(3).max(5)
      })).min(2).max(6)
    });
    SectionGallery = import_zod.z.object({
      type: import_zod.z.literal("gallery"),
      title: import_zod.z.string().max(60),
      captions: import_zod.z.array(import_zod.z.string().max(40)).min(4).max(8),
      layout: import_zod.z.enum(["masonry", "grid-2x2", "slider", "fullwidth"])
    });
    SectionContact = import_zod.z.object({
      type: import_zod.z.literal("contact"),
      title: import_zod.z.string().max(60),
      subtitle: import_zod.z.string().max(120).optional(),
      formFields: import_zod.z.array(import_zod.z.enum(["name", "email", "phone", "message", "service-select"])).min(3),
      showMap: import_zod.z.boolean()
    });
    SectionTrust = import_zod.z.object({
      type: import_zod.z.literal("trust"),
      title: import_zod.z.string().max(60).optional(),
      items: import_zod.z.array(import_zod.z.object({
        value: import_zod.z.string().max(10),
        label: import_zod.z.string().max(30)
      })).min(3).max(5)
    });
    HomeSectionSchema = import_zod.z.discriminatedUnion("type", [
      SectionHero,
      SectionServices,
      SectionProcess,
      SectionAbout,
      SectionFaq,
      SectionTestimonials,
      SectionGallery,
      SectionContact,
      SectionTrust
    ]);
    ServicePageSchema = import_zod.z.object({
      slug: import_zod.z.string().regex(/^[a-z0-9-]+$/),
      title: import_zod.z.string().max(60),
      metaDescription: import_zod.z.string().max(160),
      heroSubtitle: import_zod.z.string().max(200),
      paragraphs: import_zod.z.array(import_zod.z.string().max(400)).min(2).max(5),
      bullets: import_zod.z.array(import_zod.z.string().max(80)).min(3).max(8),
      cta: import_zod.z.object({
        label: import_zod.z.string().max(30),
        action: import_zod.z.enum(["call", "form", "whatsapp", "booking"])
      }),
      relatedServices: import_zod.z.array(import_zod.z.string()).min(1).max(3)
    });
    AboutPageSchema = import_zod.z.object({
      metaTitle: import_zod.z.string().max(60),
      metaDescription: import_zod.z.string().max(160),
      story: import_zod.z.array(import_zod.z.string().max(400)).min(2).max(6),
      mission: import_zod.z.string().max(300),
      values: import_zod.z.array(import_zod.z.object({
        title: import_zod.z.string().max(30),
        desc: import_zod.z.string().max(120)
      })).min(3).max(6),
      teamNote: import_zod.z.string().max(200).optional()
    });
    LegalPageSchema = import_zod.z.object({
      title: import_zod.z.string().max(60),
      lastUpdated: import_zod.z.string(),
      sections: import_zod.z.array(import_zod.z.object({
        heading: import_zod.z.string().max(60),
        content: import_zod.z.string().max(600)
      })).min(3).max(12)
    });
    SiteSpecSchema = import_zod.z.object({
      // Méta global
      lang: import_zod.z.string().min(2).max(5),
      dir: import_zod.z.enum(["ltr", "rtl"]),
      businessModel: import_zod.z.enum([
        "contractor",
        // plombier, électricien, peintre, etc.
        "membership",
        // gym, club, école de musique, etc.
        "retail",
        // boutique, magasin, e-commerce
        "restaurant",
        // restaurant, café, boulangerie
        "professional",
        // avocat, médecin, comptable, consultant
        "education",
        // école, formation, centre de langues
        "wellness",
        // spa, salon de beauté, coiffeur, barbier
        "automotive"
        // garage, carwash, auto-école
      ]),
      // Design
      palette: import_zod.z.object({
        primary: import_zod.z.string().regex(/^#[0-9a-fA-F]{6}$/),
        accent: import_zod.z.string().regex(/^#[0-9a-fA-F]{6}$/),
        neutralBg: import_zod.z.string().regex(/^#[0-9a-fA-F]{6}$/),
        textDark: import_zod.z.string().regex(/^#[0-9a-fA-F]{6}$/),
        textLight: import_zod.z.string().regex(/^#[0-9a-fA-F]{6}$/)
      }),
      fontPairing: import_zod.z.enum([
        "inter+cabinet",
        // moderne, tech, clean
        "playfair+source",
        // élégant, luxe, cabinet
        "poppins+inter",
        // friendly, startup, accessible
        "dm-serif+dm-sans",
        // editorial, storytelling
        "rubik+karla",
        // bold, sport, énergie
        "lora+nunito",
        // chaleureux, artisanal, boulangerie
        "montserrat+opensans",
        // corporate, professionnel
        "fraunces+manrope",
        // papier, éditorial, artisanal
        "space-grotesk+inter",
        // brutalist, technique, tech
        "archivo+inter"
        // éditorial, grid, surdimensionné
      ]),
      borderRadius: import_zod.z.enum(["sharp", "soft", "rounded", "pill"]),
      design: DesignSpecSchema.optional(),
      // Contenu page d'accueil
      homeSections: import_zod.z.array(HomeSectionSchema).min(5).max(10),
      // Pages
      servicePages: import_zod.z.array(ServicePageSchema).min(3).max(12),
      aboutPage: AboutPageSchema,
      privacyPage: LegalPageSchema,
      termsPage: LegalPageSchema,
      // SEO global
      metaTitle: import_zod.z.string().max(60),
      metaDescription: import_zod.z.string().max(160),
      ogDescription: import_zod.z.string().max(200)
    });
  }
});

// src/site-engine/design/full-style-guides.ts
var init_full_style_guides = __esm({
  "src/site-engine/design/full-style-guides.ts"() {
    "use strict";
  }
});

// src/site-engine/design/style-guides.ts
function allowedHero(guideId, hero) {
  return STYLE_GUIDES[guideId].allowedHeroes.includes(hero);
}
function applyDesignToSpec(spec) {
  const design = spec.design;
  if (!design) return spec;
  const guide = STYLE_GUIDES[design.styleGuide];
  let hero = design.hero && allowedHero(design.styleGuide, design.hero) ? design.hero : null;
  if (guide.allowedHeroes.includes("3d-split") && !hero) {
    hero = "3d-split";
  }
  if (!hero) {
    hero = allowedHero(design.styleGuide, design.hero) ? design.hero : guide.defaultHero;
  }
  return {
    ...spec,
    palette: design.paletteMode === "brand" ? { ...spec.palette } : { ...guide.palette },
    fontPairing: guide.fontPairing,
    borderRadius: guide.borderRadius,
    design: { ...design, hero }
  };
}
function linearChannel(hex, offset) {
  const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
  return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
}
function relativeLuminance(hex) {
  return 0.2126 * linearChannel(hex, 1) + 0.7152 * linearChannel(hex, 3) + 0.0722 * linearChannel(hex, 5);
}
function onAccent(accent) {
  const luminance = relativeLuminance(accent);
  const white = 1.05 / (luminance + 0.05);
  const ink = (luminance + 0.05) / (relativeLuminance(ON_ACCENT_INK) + 0.05);
  return white >= ink ? "#FFFFFF" : ON_ACCENT_INK;
}
function styleGuideCSS(spec) {
  if (!spec.design) return "";
  const css = STYLE_GUIDES[spec.design.styleGuide].css;
  if (spec.design.paletteMode !== "brand") return css;
  return `${css}
html[data-guide="${spec.design.styleGuide}"]{--color-accent-ui:var(--color-accent);--color-on-accent:${onAccent(spec.palette.accent)}}`;
}
var CRAFT_CSS, BRUTALIST_CSS, CALENDLY_CSS, AWESOMIC_CSS, INTERVIEWS_CSS, OFFICEVIBE_CSS, BASIS_CSS, STYLE_GUIDES, ON_ACCENT_INK;
var init_style_guides = __esm({
  "src/site-engine/design/style-guides.ts"() {
    "use strict";
    init_site_spec_schema();
    init_full_style_guides();
    CRAFT_CSS = `
html[data-guide="craft-scrapbook"] {
  --guide-paper: color-mix(in srgb, var(--color-bg) 84%, var(--color-text-light) 16%);
  --guide-rule: color-mix(in srgb, var(--color-text) 18%, transparent);
  --guide-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --color-on-accent: #FFFDF8;
  --color-accent-ui: color-mix(in srgb, var(--color-accent) 85%, var(--color-text));
}
html[data-guide="craft-scrapbook"] body {
  background-color: var(--color-bg);
}
html[data-guide="craft-scrapbook"] .section {
  background-color: var(--color-bg);
  background-image: radial-gradient(color-mix(in srgb, var(--color-text) 13%, transparent) 0.65px, transparent 0.65px);
  background-size: 8px 8px;
}
html[data-guide="craft-scrapbook"] .section-alt {
  background-color: color-mix(in srgb, var(--color-bg) 84%, var(--color-accent) 16%);
}
html[data-guide="craft-scrapbook"] .section-head h2,
html[data-guide="craft-scrapbook"] .hero-immersive h1 {
  font-style: italic;
  font-weight: 600;
  letter-spacing: -0.025em;
}
html[data-guide="craft-scrapbook"] .hero-eyebrow,
html[data-guide="craft-scrapbook"] .hero-kicker {
  font-family: var(--guide-mono);
  color: var(--color-accent);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}
html[data-guide="craft-scrapbook"] .btn {
  border: 1px solid var(--color-text);
  box-shadow: 3px 3px 0 var(--guide-rule);
}
html[data-guide="craft-scrapbook"] .chips li {
  border: 1px solid var(--guide-rule);
  border-radius: var(--radius-sm);
  background: var(--guide-paper);
}
html[data-guide="craft-scrapbook"] .service-card,
html[data-guide="craft-scrapbook"] .testimonial-card {
  border: 1px solid var(--guide-rule);
  border-radius: var(--radius-sm);
  box-shadow: 6px 6px 0 var(--guide-rule);
  background: var(--guide-paper);
}
html[data-guide="craft-scrapbook"] .service-card:nth-child(even) {
  transform: rotate(0.4deg);
}
html[data-guide="craft-scrapbook"] .service-card:nth-child(odd) {
  transform: rotate(-0.35deg);
}
html[data-guide="craft-scrapbook"] .faq-item,
html[data-guide="craft-scrapbook"] .contact-form {
  border: 1px solid var(--guide-rule);
  background: var(--guide-paper);
}
html[data-guide="craft-scrapbook"] .hero-immersive-media {
  border: 8px solid var(--guide-paper);
  box-shadow: 12px 12px 0 color-mix(in srgb, var(--color-text) 18%, transparent);
}
html[data-guide="craft-scrapbook"] [data-hero="collage"] .hero-immersive-inner {
  max-width: 760px;
}
`;
    BRUTALIST_CSS = `
html[data-guide="ai-brutalist"] {
  --guide-line: color-mix(in srgb, var(--color-text) 88%, transparent);
  --guide-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --color-on-accent: #11110F;
}
html[data-guide="ai-brutalist"] body {
  background-color: var(--color-bg);
}
html[data-guide="ai-brutalist"] .section {
  background-color: var(--color-bg);
}
html[data-guide="ai-brutalist"] .section-alt {
  background-color: var(--color-primary);
  color: var(--color-text-light);
}
html[data-guide="ai-brutalist"] .section-alt .section-sub,
html[data-guide="ai-brutalist"] .section-alt .para {
  color: color-mix(in srgb, var(--color-text-light) 74%, transparent);
}
html[data-guide="ai-brutalist"] .section-head h2,
html[data-guide="ai-brutalist"] .hero-immersive h1 {
  text-transform: uppercase;
  letter-spacing: -0.045em;
  font-weight: 700;
}
html[data-guide="ai-brutalist"] .hero-eyebrow,
html[data-guide="ai-brutalist"] .hero-kicker {
  font-family: var(--guide-mono);
  border: 2px solid currentColor;
  padding: 0.35rem 0.6rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
html[data-guide="ai-brutalist"] .btn {
  border: 2px solid var(--color-text);
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  box-shadow: 5px 5px 0 var(--color-accent);
}
html[data-guide="ai-brutalist"] .chips li {
  border: 2px solid currentColor;
  border-radius: 0;
  background: transparent;
}
html[data-guide="ai-brutalist"] .service-card,
html[data-guide="ai-brutalist"] .process-card,
html[data-guide="ai-brutalist"] .testimonial-card,
html[data-guide="ai-brutalist"] .faq-item,
html[data-guide="ai-brutalist"] .contact-form {
  border: 2px solid var(--guide-line);
  border-radius: 0;
  box-shadow: none;
  background: color-mix(in srgb, var(--color-bg) 92%, var(--color-accent) 8%);
}
html[data-guide="ai-brutalist"] .site-header {
  border-bottom: 2px solid var(--color-text);
  box-shadow: none;
}
html[data-guide="ai-brutalist"] .hero-immersive-media img {
  filter: grayscale(1) contrast(1.08);
}
html[data-guide="ai-brutalist"] [data-hero="brutalist"] .hero-immersive-inner {
  border-left: 10px solid var(--color-accent);
  padding-left: clamp(1rem, 4vw, 3rem);
}
`;
    CALENDLY_CSS = `
html[data-guide="calendly-navy"] {
  --guide-card: color-mix(in srgb, var(--color-bg) 72%, var(--color-text-light) 28%);
  --guide-line: color-mix(in srgb, var(--color-primary) 14%, transparent);
  --color-on-accent: #FFFFFF;
}
html[data-guide="calendly-navy"] body {
  background-color: var(--color-bg);
}
html[data-guide="calendly-navy"] .section {
  background-color: var(--color-bg);
}
html[data-guide="calendly-navy"] .section-alt {
  background-color: color-mix(in srgb, var(--color-bg) 78%, var(--color-primary) 22%);
}
html[data-guide="calendly-navy"] .section-head h2,
html[data-guide="calendly-navy"] .hero-immersive h1 {
  letter-spacing: -0.035em;
  font-weight: 700;
}
html[data-guide="calendly-navy"] .hero-eyebrow,
html[data-guide="calendly-navy"] .hero-kicker {
  color: var(--color-accent);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 600;
}
html[data-guide="calendly-navy"] .btn {
  border: 1px solid var(--guide-line);
  box-shadow: 0 10px 24px color-mix(in srgb, var(--color-primary) 18%, transparent);
}
html[data-guide="calendly-navy"] .chips li {
  border: 1px solid var(--guide-line);
  background: var(--guide-card);
}
html[data-guide="calendly-navy"] .service-card,
html[data-guide="calendly-navy"] .process-card,
html[data-guide="calendly-navy"] .testimonial-card,
html[data-guide="calendly-navy"] .value-card {
  border: 1px solid var(--guide-line);
  background: var(--guide-card);
  box-shadow: 0 18px 44px color-mix(in srgb, var(--color-primary) 11%, transparent);
}
html[data-guide="calendly-navy"] .faq-item {
  border: 1px solid var(--guide-line);
  background: var(--guide-card);
}
html[data-guide="calendly-navy"] .site-header {
  background: color-mix(in srgb, var(--color-bg) 82%, transparent);
  border-bottom: 1px solid var(--guide-line);
}
html[data-guide="calendly-navy"] .hero-immersive-media img {
  border-radius: var(--radius-lg);
}
html[data-guide="calendly-navy"] [data-hero="immersive-full"] .hero-immersive-inner {
  max-width: 920px;
}
`;
    AWESOMIC_CSS = `
html[data-guide="awesomic-grid"] {
  --guide-grid: color-mix(in srgb, var(--color-text) 11%, transparent);
  --guide-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --color-on-accent: #151515;
}
html[data-guide="awesomic-grid"] body {
  background-color: var(--color-bg);
}
html[data-guide="awesomic-grid"] .section {
  background-color: var(--color-bg);
  background-image:
    linear-gradient(var(--guide-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--guide-grid) 1px, transparent 1px);
  background-size: 40px 40px;
}
html[data-guide="awesomic-grid"] .section-alt {
  background-color: color-mix(in srgb, var(--color-bg) 86%, var(--color-accent) 14%);
}
html[data-guide="awesomic-grid"] .section-head h2 {
  font-size: clamp(2.4rem, 5vw, 4.8rem);
  line-height: 0.96;
  letter-spacing: -0.055em;
  text-transform: uppercase;
}
html[data-guide="awesomic-grid"] .hero-immersive h1 {
  font-size: clamp(2.8rem, 7vw, 6.4rem);
  line-height: 0.9;
  letter-spacing: -0.06em;
  text-transform: uppercase;
}
html[data-guide="awesomic-grid"] .hero-eyebrow,
html[data-guide="awesomic-grid"] .hero-kicker {
  font-family: var(--guide-mono);
  color: var(--color-accent);
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
html[data-guide="awesomic-grid"] .btn {
  border: 1px solid var(--color-text);
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
html[data-guide="awesomic-grid"] .chips li {
  border: 1px solid var(--guide-grid);
  border-radius: 0;
}
html[data-guide="awesomic-grid"] .service-card,
html[data-guide="awesomic-grid"] .process-card,
html[data-guide="awesomic-grid"] .testimonial-card,
html[data-guide="awesomic-grid"] .faq-item {
  border: 1px solid var(--guide-grid);
  border-radius: 0;
  background: color-mix(in srgb, var(--color-bg) 94%, var(--color-text-light) 6%);
}
html[data-guide="awesomic-grid"] .service-card {
  border-top: 4px solid var(--color-accent);
}
html[data-guide="awesomic-grid"] .site-header {
  border-bottom: 1px solid var(--guide-grid);
  background: color-mix(in srgb, var(--color-bg) 90%, transparent);
}
html[data-guide="awesomic-grid"] .hero-immersive-media img {
  filter: saturate(0.82) contrast(1.08);
}
html[data-guide="awesomic-grid"] [data-hero="brutalist"] .hero-immersive-inner {
  align-self: flex-end;
}
`;
    INTERVIEWS_CSS = `
html[data-guide="interviews-editorial"] {
  --guide-rule: color-mix(in srgb, var(--color-text) 16%, transparent);
  --guide-warm: color-mix(in srgb, var(--color-bg) 88%, var(--color-accent) 12%);
  --color-on-accent: #14201F;
}
html[data-guide="interviews-editorial"] body {
  background-color: var(--color-bg);
}
html[data-guide="interviews-editorial"] .section {
  background-color: var(--color-bg);
}
html[data-guide="interviews-editorial"] .section-alt {
  background-color: var(--guide-warm);
}
html[data-guide="interviews-editorial"] .section-head {
  border-top: 1px solid var(--guide-rule);
  padding-top: var(--space-md);
}
html[data-guide="interviews-editorial"] .section-head h2,
html[data-guide="interviews-editorial"] .hero-immersive h1 {
  font-style: italic;
  font-weight: 500;
  letter-spacing: -0.02em;
}
html[data-guide="interviews-editorial"] .hero-eyebrow,
html[data-guide="interviews-editorial"] .hero-kicker {
  color: var(--color-accent);
  letter-spacing: 0.2em;
  text-transform: uppercase;
}
html[data-guide="interviews-editorial"] .btn {
  border: 1px solid var(--color-text);
  box-shadow: none;
}
html[data-guide="interviews-editorial"] .chips li {
  border: 0;
  border-bottom: 1px solid var(--guide-rule);
  border-radius: 0;
  background: transparent;
}
html[data-guide="interviews-editorial"] .service-card,
html[data-guide="interviews-editorial"] .process-card,
html[data-guide="interviews-editorial"] .testimonial-card,
html[data-guide="interviews-editorial"] .faq-item {
  border: 0;
  border-bottom: 1px solid var(--guide-rule);
  border-radius: 0;
  box-shadow: none;
  background: transparent;
}
html[data-guide="interviews-editorial"] .service-card {
  padding-left: var(--space-md);
  border-left: 2px solid var(--color-accent);
}
html[data-guide="interviews-editorial"] .site-header {
  background: color-mix(in srgb, var(--color-bg) 92%, transparent);
  border-bottom: 1px solid var(--guide-rule);
}
html[data-guide="interviews-editorial"] .hero-immersive-media {
  border-radius: 0;
  clip-path: inset(0 0 0 8%);
}
html[data-guide="interviews-editorial"] [data-hero="editorial-split"] .hero-immersive-inner {
  max-width: 620px;
}
`;
    OFFICEVIBE_CSS = `
html[data-guide="officevibe-playful"] {
  --guide-card: color-mix(in srgb, var(--color-bg) 76%, var(--color-text-light) 24%);
  --guide-line: color-mix(in srgb, var(--color-primary) 12%, transparent);
  --color-on-accent: #1C2340;
}
html[data-guide="officevibe-playful"] body {
  background-color: var(--color-bg);
}
html[data-guide="officevibe-playful"] .section {
  background-color: var(--color-bg);
  background-image:
    radial-gradient(circle at 8% 12%, color-mix(in srgb, var(--color-accent) 16%, transparent), transparent 26%),
    radial-gradient(circle at 92% 78%, color-mix(in srgb, var(--color-primary) 13%, transparent), transparent 30%);
}
html[data-guide="officevibe-playful"] .section-alt {
  background-color: color-mix(in srgb, var(--color-bg) 82%, var(--color-primary) 18%);
}
html[data-guide="officevibe-playful"] .section-head h2,
html[data-guide="officevibe-playful"] .hero-immersive h1 {
  letter-spacing: -0.03em;
  font-weight: 700;
}
html[data-guide="officevibe-playful"] .hero-eyebrow,
html[data-guide="officevibe-playful"] .hero-kicker {
  color: var(--color-accent);
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
html[data-guide="officevibe-playful"] .btn {
  border: 0;
  border-radius: var(--radius-full);
  box-shadow: 0 12px 28px color-mix(in srgb, var(--color-primary) 20%, transparent);
}
html[data-guide="officevibe-playful"] .chips li {
  border: 0;
  border-radius: var(--radius-full);
  background: var(--guide-card);
}
html[data-guide="officevibe-playful"] .service-card,
html[data-guide="officevibe-playful"] .process-card,
html[data-guide="officevibe-playful"] .testimonial-card,
html[data-guide="officevibe-playful"] .faq-item,
html[data-guide="officevibe-playful"] .contact-form {
  border: 0;
  border-radius: var(--radius-lg);
  background: var(--guide-card);
  box-shadow: 0 18px 40px color-mix(in srgb, var(--color-primary) 10%, transparent);
}
html[data-guide="officevibe-playful"] .service-card:nth-child(2n) {
  transform: rotate(-0.6deg);
}
html[data-guide="officevibe-playful"] .service-card:nth-child(3n) {
  transform: rotate(0.5deg);
}
html[data-guide="officevibe-playful"] .icon-badge,
html[data-guide="officevibe-playful"] .service-icon {
  border-radius: 50%;
  background: color-mix(in srgb, var(--color-accent) 20%, var(--guide-card));
  color: var(--color-primary);
}
html[data-guide="officevibe-playful"] .site-header {
  border-bottom: 1px solid var(--guide-line);
  background: color-mix(in srgb, var(--color-bg) 86%, transparent);
}
html[data-guide="officevibe-playful"] [data-hero="collage"] .hero-immersive-media {
  border-radius: 42% 58% 54% 46% / 44% 42% 58% 56%;
}
`;
    BASIS_CSS = `
html[data-guide="basis-technical"] {
  --guide-grid: color-mix(in srgb, var(--color-primary) 10%, transparent);
  --guide-glow: color-mix(in srgb, var(--color-accent) 26%, transparent);
  --guide-mono: ui-monospace, "SFMono-Regular", Consolas, monospace;
  --color-on-accent: #082C2B;
}
html[data-guide="basis-technical"] body {
  background-color: var(--color-bg);
}
html[data-guide="basis-technical"] .section {
  background-color: var(--color-bg);
  background-image:
    linear-gradient(var(--guide-grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--guide-grid) 1px, transparent 1px);
  background-size: 32px 32px;
}
html[data-guide="basis-technical"] .section-alt {
  background-color: color-mix(in srgb, var(--color-bg) 88%, var(--color-accent) 12%);
}
html[data-guide="basis-technical"] .section-head h2,
html[data-guide="basis-technical"] .hero-immersive h1 {
  letter-spacing: -0.04em;
  font-weight: 600;
}
html[data-guide="basis-technical"] .hero-eyebrow,
html[data-guide="basis-technical"] .hero-kicker {
  font-family: var(--guide-mono);
  color: var(--color-accent);
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
html[data-guide="basis-technical"] .btn {
  border: 1px solid var(--color-primary);
  border-radius: 0;
  box-shadow: 0 0 24px var(--guide-glow);
}
html[data-guide="basis-technical"] .chips li {
  border: 1px solid var(--guide-grid);
  border-radius: 0;
  background: color-mix(in srgb, var(--color-bg) 92%, var(--color-accent) 8%);
}
html[data-guide="basis-technical"] .service-card,
html[data-guide="basis-technical"] .process-card,
html[data-guide="basis-technical"] .testimonial-card,
html[data-guide="basis-technical"] .faq-item,
html[data-guide="basis-technical"] .contact-form {
  border: 1px solid var(--guide-grid);
  border-radius: 0;
  background: color-mix(in srgb, var(--color-bg) 94%, var(--color-primary) 6%);
  box-shadow: inset 0 1px 0 color-mix(in srgb, var(--color-accent) 22%, transparent);
}
html[data-guide="basis-technical"] .service-card::before,
html[data-guide="basis-technical"] .process-card::before {
  content: "";
  position: absolute;
  top: 10px;
  right: 10px;
  width: 6px;
  height: 6px;
  background: var(--color-accent);
  box-shadow: 0 0 14px var(--guide-glow);
}
html[data-guide="basis-technical"] .site-header {
  border-bottom: 1px solid var(--guide-grid);
  background: color-mix(in srgb, var(--color-bg) 86%, transparent);
}
html[data-guide="basis-technical"] .hero-immersive-media {
  clip-path: polygon(0 0, 100% 0, 100% 94%, 94% 100%, 0 100%);
}
html[data-guide="basis-technical"] .hero-immersive-media img {
  filter: saturate(0.72) contrast(1.1);
}
html[data-guide="basis-technical"] [data-hero="technical"] .hero-immersive-inner {
  border-left: 1px solid var(--color-accent);
  padding-left: clamp(1rem, 3vw, 2rem);
}
`;
    STYLE_GUIDES = {
      "craft-scrapbook": {
        id: "craft-scrapbook",
        label: "Craft Scrapbook",
        promptBrief: "papier cr\xE8me, collage, notes punais\xE9es, labels mono, chaleur artisanale",
        palette: {
          primary: "#1E2A44",
          accent: "#C3653F",
          neutralBg: "#F3EEE3",
          textDark: "#1E2A44",
          textLight: "#FFFDF8"
        },
        fontPairing: "fraunces+manrope",
        borderRadius: "soft",
        defaultHero: "collage",
        allowedHeroes: ["collage", "immersive-full", "editorial-split", "3d-split"],
        defaultMotion: "balanced",
        css: CRAFT_CSS
      },
      "ai-brutalist": {
        id: "ai-brutalist",
        label: "AI Brutalist",
        promptBrief: "off-black, lime, gros grotesk, bordures 2 px, contraste frontal",
        palette: {
          primary: "#11110F",
          accent: "#D6FF4B",
          neutralBg: "#F4F0E6",
          textDark: "#11110F",
          textLight: "#F4F0E6"
        },
        fontPairing: "space-grotesk+inter",
        borderRadius: "sharp",
        defaultHero: "brutalist",
        allowedHeroes: ["brutalist", "immersive-full", "3d-split"],
        defaultMotion: "expressive",
        css: BRUTALIST_CSS
      },
      "calendly-navy": {
        id: "calendly-navy",
        label: "Calendly Navy",
        promptBrief: "navy premium, bleu, panneaux doux, cartes flottantes, confiance B2B",
        palette: {
          primary: "#0B1F3A",
          accent: "#2F6FED",
          neutralBg: "#F4F7FB",
          textDark: "#0B1F3A",
          textLight: "#FFFFFF"
        },
        fontPairing: "inter+cabinet",
        borderRadius: "rounded",
        defaultHero: "immersive-full",
        allowedHeroes: ["immersive-full", "editorial-split", "3d-split"],
        defaultMotion: "balanced",
        css: CALENDLY_CSS
      },
      "awesomic-grid": {
        id: "awesomic-grid",
        label: "Awesomic Grid",
        promptBrief: "zinc, grille visible, orange br\xFBl\xE9, titres surdimensionn\xE9s, \xE9nergie studio",
        palette: {
          primary: "#151515",
          accent: "#D95D2B",
          neutralBg: "#F1F1EE",
          textDark: "#151515",
          textLight: "#FFFFFF"
        },
        fontPairing: "archivo+inter",
        borderRadius: "sharp",
        defaultHero: "brutalist",
        allowedHeroes: ["brutalist", "immersive-full", "3d-split"],
        defaultMotion: "expressive",
        css: AWESOMIC_CSS
      },
      "interviews-editorial": {
        id: "interviews-editorial",
        label: "Interviews Editorial",
        promptBrief: "blanc chaud, teal profond, serif, asym\xE9trie, filets fins, ton magazine",
        palette: {
          primary: "#0D4F4A",
          accent: "#C97B5A",
          neutralBg: "#FAF8F2",
          textDark: "#14201F",
          textLight: "#FFFFFF"
        },
        fontPairing: "playfair+source",
        borderRadius: "soft",
        defaultHero: "editorial-split",
        allowedHeroes: ["editorial-split", "immersive-full", "3d-split"],
        defaultMotion: "subtle",
        css: INTERVIEWS_CSS
      },
      "officevibe-playful": {
        id: "officevibe-playful",
        label: "Officevibe Playful",
        promptBrief: "cr\xE8me, cobalt, corail, blobs, cartes arrondies, ton humain et joyeux",
        palette: {
          primary: "#2340D8",
          accent: "#FF6B5A",
          neutralBg: "#FFF6E8",
          textDark: "#1C2340",
          textLight: "#FFFFFF"
        },
        fontPairing: "poppins+inter",
        borderRadius: "pill",
        defaultHero: "collage",
        allowedHeroes: ["collage", "immersive-full", "editorial-split", "3d-split"],
        defaultMotion: "expressive",
        css: OFFICEVIBE_CSS
      },
      "basis-technical": {
        id: "basis-technical",
        label: "Basis Technical",
        promptBrief: "blanc froid, aqua, grille technique, glow contenu, labels mono, pr\xE9cision",
        palette: {
          primary: "#082C2B",
          accent: "#0FB5A6",
          neutralBg: "#F8FBFB",
          textDark: "#082C2B",
          textLight: "#FFFFFF"
        },
        fontPairing: "space-grotesk+inter",
        borderRadius: "sharp",
        defaultHero: "technical",
        allowedHeroes: ["technical", "immersive-full", "3d-split"],
        defaultMotion: "subtle",
        css: BASIS_CSS
      }
    };
    ON_ACCENT_INK = "#11110F";
  }
});

// src/site-engine/utils/escape.ts
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ENTITIES[c]);
}
function safeUrl(value) {
  const v = String(value ?? "").trim();
  if (/^https?:\/\//i.test(v) || /^tel:\+?[0-9()\s-]+$/i.test(v) || /^mailto:[^@\s]+@[^@\s]+$/i.test(v)) {
    return escapeHtml(v);
  }
  return "#";
}
function jsonLdSafe(obj) {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}
var ENTITIES;
var init_escape = __esm({
  "src/site-engine/utils/escape.ts"() {
    "use strict";
    ENTITIES = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };
  }
});

// src/site-engine/components/common/ui.ts
function imgTag(src, alt, opts) {
  const imageSrc = src ?? opts?.fallback ?? "/images/placeholder.svg";
  const cls = opts?.className ? ` class="${opts.className}"` : "";
  const load = opts?.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"';
  return `<img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(alt)}"${cls}${load} decoding="async">`;
}
function galleryImages(sheet2) {
  return (sheet2.GALLERY_IMAGE_URLS ?? "").split("|").map((s) => s.trim()).filter((s) => /^https?:\/\//i.test(s) || s.startsWith("/"));
}
function ctaHref(action, sheet2) {
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  if (action === "call" && phone) return safeUrl(`tel:${phone}`);
  if (action === "whatsapp") {
    const wa = safeUrl(sheet2.WHATSAPP_URL);
    if (wa !== "#") return wa;
  }
  return "#contact";
}
function ctaExtra(action) {
  return action === "whatsapp" ? ' rel="noopener" target="_blank"' : "";
}
function iconBadge(title, className = "icon-badge") {
  const letter = escapeHtml((title.trim()[0] ?? "\u2022").toUpperCase());
  return `<span class="${className}" aria-hidden="true">${letter}</span>`;
}
function stars(rating, outOfLabel) {
  const r = Math.max(0, Math.min(5, Math.round(rating)));
  return `<span class="stars" role="img" aria-label="${r} ${escapeHtml(outOfLabel)}">${"\u2605".repeat(r)}<span class="stars-dim">${"\u2605".repeat(5 - r)}</span></span>`;
}
function sectionOpen(cls, id) {
  return `<section class="section ${cls}"${id ? ` id="${id}"` : ""}>`;
}
function paragraphs(items, cls = "para") {
  return items.map((p) => `<p class="${cls}">${escapeHtml(p)}</p>`).join("\n      ");
}
var init_ui = __esm({
  "src/site-engine/components/common/ui.ts"() {
    "use strict";
    init_escape();
  }
});

// src/site-engine/components/hero/hero-split.ts
function heroActions(section, sheet2) {
  const sec = section.secondaryCta;
  return `<div class="hero-actions">
      <a class="btn btn-accent" href="${escapeHtml(ctaHref(section.primaryCta.action, sheet2))}"${ctaExtra(section.primaryCta.action)}>${escapeHtml(section.primaryCta.label)}</a>
      ${sec ? `<a class="btn btn-ghost" href="${sec.action === "scroll" ? "#services" : "#about"}">${escapeHtml(sec.label)}</a>` : ""}
    </div>`;
}
function heroSplit(section, sheet2, _spec) {
  return `<section class="hero hero-split">
  <div class="container hero-grid">
    <div class="hero-copy reveal">
      <h1>${escapeHtml(section.headline)}</h1>
      <p class="hero-sub">${escapeHtml(section.subheadline)}</p>
      <ul class="chips">${section.chips.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
      ${heroActions(section, sheet2)}
    </div>
    <div class="hero-media reveal">${imgTag(sheet2.HERO_IMAGE_URL, sheet2.BUSINESS_NAME ?? "", { eager: true })}</div>
  </div>
</section>`;
}
var init_hero_split = __esm({
  "src/site-engine/components/hero/hero-split.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/hero/hero-centered.ts
function heroActions2(section, sheet2) {
  const sec = section.secondaryCta;
  return `<div class="hero-actions">
      <a class="btn btn-accent" href="${escapeHtml(ctaHref(section.primaryCta.action, sheet2))}"${ctaExtra(section.primaryCta.action)}>${escapeHtml(section.primaryCta.label)}</a>
      ${sec ? `<a class="btn btn-ghost" href="${sec.action === "scroll" ? "#services" : "#about"}">${escapeHtml(sec.label)}</a>` : ""}
    </div>`;
}
function heroCentered(section, sheet2, _spec) {
  return `<section class="hero hero-centered">
  <div class="container hero-centered-inner reveal">
    <p class="hero-kicker">${escapeHtml(sheet2.NICHE_LABEL ?? "")}</p>
    <h1>${escapeHtml(section.headline)}</h1>
    <p class="hero-sub">${escapeHtml(section.subheadline)}</p>
    <ul class="chips chips-center">${section.chips.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
    ${heroActions2(section, sheet2)}
  </div>
</section>`;
}
var init_hero_centered = __esm({
  "src/site-engine/components/hero/hero-centered.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/hero/hero-fullwidth.ts
function heroFullwidth(section, sheet2, _spec) {
  const sec = section.secondaryCta;
  return `<section class="hero hero-fullwidth">
  <div class="hero-bg">${imgTag(sheet2.HERO_IMAGE_URL, "", { eager: true })}</div>
  <div class="hero-overlay"></div>
  <div class="container hero-fullwidth-inner reveal">
    <h1>${escapeHtml(section.headline)}</h1>
    <p class="hero-sub">${escapeHtml(section.subheadline)}</p>
    <ul class="chips chips-center">${section.chips.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
    <div class="hero-actions">
      <a class="btn btn-accent" href="${escapeHtml(ctaHref(section.primaryCta.action, sheet2))}"${ctaExtra(section.primaryCta.action)}>${escapeHtml(section.primaryCta.label)}</a>
      ${sec ? `<a class="btn btn-glass" href="${sec.action === "scroll" ? "#services" : "#about"}">${escapeHtml(sec.label)}</a>` : ""}
    </div>
  </div>
</section>`;
}
var init_hero_fullwidth = __esm({
  "src/site-engine/components/hero/hero-fullwidth.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/hero/hero-minimal.ts
function heroMinimal(section, sheet2, _spec) {
  const sec = section.secondaryCta;
  return `<section class="hero hero-minimal">
  <div class="container hero-minimal-inner reveal">
    <h1>${escapeHtml(section.headline)}</h1>
    <p class="hero-sub">${escapeHtml(section.subheadline)}</p>
    <ul class="chips">${section.chips.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
    <div class="hero-actions">
      <a class="btn btn-primary" href="${escapeHtml(ctaHref(section.primaryCta.action, sheet2))}"${ctaExtra(section.primaryCta.action)}>${escapeHtml(section.primaryCta.label)}</a>
      ${sec ? `<a class="btn btn-ghost" href="${sec.action === "scroll" ? "#services" : "#about"}">${escapeHtml(sec.label)}</a>` : ""}
    </div>
  </div>
</section>`;
}
var init_hero_minimal = __esm({
  "src/site-engine/components/hero/hero-minimal.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/utils/labels.ts
function labels(lang) {
  const l = (lang ?? "en").slice(0, 2).toLowerCase();
  return l === "fr" ? FR : l === "ar" ? AR : EN;
}
var FR, EN, AR;
var init_labels = __esm({
  "src/site-engine/utils/labels.ts"() {
    "use strict";
    FR = {
      navHome: "Accueil",
      navServices: "Services",
      navAbout: "\xC0 propos",
      navReviews: "Avis",
      navContact: "Contact",
      call: "Appeler",
      whatsapp: "WhatsApp",
      menu: "Ouvrir le menu",
      close: "Fermer le menu",
      hours: "Horaires",
      formName: "Nom",
      formEmail: "Email",
      formPhone: "T\xE9l\xE9phone",
      formMessage: "Message",
      formService: "Service souhait\xE9",
      formChoose: "Choisir un service",
      formSend: "Envoyer la demande",
      privacy: "Confidentialit\xE9",
      terms: "Conditions",
      footerRights: "Tous droits r\xE9serv\xE9s.",
      mapTitle: "Carte et localisation",
      starsOutOf: "sur 5",
      skip: "Aller au contenu",
      legalNav: "Informations l\xE9gales",
      contactTitle: "Contact",
      breadcrumb: "Fil d'Ariane",
      relatedTitle: "Services li\xE9s",
      ctaTitle: "Besoin de ce service ?",
      ctaText: "Appelez-nous ou demandez un devis gratuit.",
      backHome: "Retour \xE0 l'accueil",
      notFoundTitle: "Page introuvable",
      notFoundText: "La page demand\xE9e n'existe pas ou a \xE9t\xE9 d\xE9plac\xE9e.",
      missionTitle: "Notre mission",
      valuesTitle: "Nos valeurs",
      legalUpdated: "Derni\xE8re mise \xE0 jour"
    };
    EN = {
      navHome: "Home",
      navServices: "Services",
      navAbout: "About",
      navReviews: "Reviews",
      navContact: "Contact",
      call: "Call",
      whatsapp: "WhatsApp",
      menu: "Open menu",
      close: "Close menu",
      hours: "Hours",
      formName: "Name",
      formEmail: "Email",
      formPhone: "Phone",
      formMessage: "Message",
      formService: "Requested service",
      formChoose: "Choose a service",
      formSend: "Send request",
      privacy: "Privacy",
      terms: "Terms",
      footerRights: "All rights reserved.",
      mapTitle: "Map and location",
      starsOutOf: "out of 5",
      skip: "Skip to content",
      legalNav: "Legal",
      contactTitle: "Contact",
      breadcrumb: "Breadcrumb",
      relatedTitle: "Related services",
      ctaTitle: "Need this service?",
      ctaText: "Call us or request a free quote.",
      backHome: "Back to home",
      notFoundTitle: "Page not found",
      notFoundText: "The requested page does not exist or has moved.",
      missionTitle: "Our mission",
      valuesTitle: "Our values",
      legalUpdated: "Last updated"
    };
    AR = {
      navHome: "\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
      navServices: "\u0627\u0644\u062E\u062F\u0645\u0627\u062A",
      navAbout: "\u0645\u0646 \u0646\u062D\u0646",
      navReviews: "\u0627\u0644\u062A\u0642\u064A\u064A\u0645\u0627\u062A",
      navContact: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627",
      call: "\u0627\u062A\u0635\u0644",
      whatsapp: "\u0648\u0627\u062A\u0633\u0627\u0628",
      menu: "\u0641\u062A\u062D \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
      close: "\u0625\u063A\u0644\u0627\u0642 \u0627\u0644\u0642\u0627\u0626\u0645\u0629",
      hours: "\u0633\u0627\u0639\u0627\u062A \u0627\u0644\u0639\u0645\u0644",
      formName: "\u0627\u0644\u0627\u0633\u0645",
      formEmail: "\u0627\u0644\u0628\u0631\u064A\u062F \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A",
      formPhone: "\u0627\u0644\u0647\u0627\u062A\u0641",
      formMessage: "\u0627\u0644\u0631\u0633\u0627\u0644\u0629",
      formService: "\u0627\u0644\u062E\u062F\u0645\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629",
      formChoose: "\u0627\u062E\u062A\u0631 \u062E\u062F\u0645\u0629",
      formSend: "\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0637\u0644\u0628",
      privacy: "\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629",
      terms: "\u0627\u0644\u0634\u0631\u0648\u0637",
      footerRights: "\u062C\u0645\u064A\u0639 \u0627\u0644\u062D\u0642\u0648\u0642 \u0645\u062D\u0641\u0648\u0638\u0629.",
      mapTitle: "\u0627\u0644\u062E\u0631\u064A\u0637\u0629 \u0648\u0627\u0644\u0645\u0648\u0642\u0639",
      starsOutOf: "\u0645\u0646 5",
      skip: "\u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",
      legalNav: "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0642\u0627\u0646\u0648\u0646\u064A\u0629",
      contactTitle: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627",
      breadcrumb: "\u0645\u0633\u0627\u0631 \u0627\u0644\u062A\u0646\u0642\u0644",
      relatedTitle: "\u062E\u062F\u0645\u0627\u062A \u0630\u0627\u062A \u0635\u0644\u0629",
      ctaTitle: "\u0647\u0644 \u062A\u062D\u062A\u0627\u062C \u0647\u0630\u0647 \u0627\u0644\u062E\u062F\u0645\u0629\u061F",
      ctaText: "\u0627\u062A\u0635\u0644 \u0628\u0646\u0627 \u0623\u0648 \u0627\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u0639\u0631 \u0645\u062C\u0627\u0646\u064A.",
      backHome: "\u0627\u0644\u0639\u0648\u062F\u0629 \u0625\u0644\u0649 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629",
      notFoundTitle: "\u0627\u0644\u0635\u0641\u062D\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629",
      notFoundText: "\u0627\u0644\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0637\u0644\u0648\u0628\u0629 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F\u0629 \u0623\u0648 \u062A\u0645 \u0646\u0642\u0644\u0647\u0627.",
      missionTitle: "\u0645\u0647\u0645\u062A\u0646\u0627",
      valuesTitle: "\u0642\u064A\u0645\u0646\u0627",
      legalUpdated: "\u0622\u062E\u0631 \u062A\u062D\u062F\u064A\u062B"
    };
  }
});

// src/site-engine/components/common/cta.ts
function normalizeSecondaryHref(cta, sheet2) {
  const text = `${cta.label ?? ""} ${cta.action ?? ""}`.toLowerCase();
  if (/appel|appeler|call|téléphon|telephon/.test(text)) {
    const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
    return phone ? `tel:${phone}` : "#contact";
  }
  if (/devis|quote|contact|prendre|rendez/.test(text)) return "#contact";
  if (/service|prestation|carte|prestations/.test(text)) return "#services";
  if (/avis|review|témoign/.test(text)) return "#reviews";
  if (cta.action === "link") return "#about";
  return "#services";
}
var init_cta = __esm({
  "src/site-engine/components/common/cta.ts"() {
    "use strict";
  }
});

// src/site-engine/components/hero/hero-immersive.ts
function heroImmersive(section, sheet2, spec) {
  const sec = section.secondaryCta;
  const eyebrow = section.eyebrow || sheet2.NICHE_LABEL;
  const variant = spec.design?.hero ?? "immersive-full";
  const secondaryHref = sec ? normalizeSecondaryHref(sec, sheet2) : "";
  return `<section class="hero hero-immersive" data-hero="${escapeHtml(variant)}">
  <div class="hero-immersive-media" data-hero-media>
    ${imgTag(sheet2.HERO_IMAGE_URL, sheet2.BUSINESS_NAME ?? "", { eager: true })}
    <div class="hero-immersive-overlay" aria-hidden="true"></div>
  </div>
  <div class="container hero-immersive-inner">
    ${eyebrow ? `<p class="hero-eyebrow reveal" data-hero-item data-anim>${escapeHtml(eyebrow)}</p>` : ""}
    <h1 class="reveal" data-hero-item data-anim>${escapeHtml(section.headline)}</h1>
    <p class="hero-sub reveal" data-hero-item data-anim>${escapeHtml(section.subheadline)}</p>
    <ul class="chips reveal" data-hero-item data-anim>${section.chips.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>
    <div class="hero-actions reveal" data-hero-item data-anim>
      <a class="btn btn-accent" href="${escapeHtml(ctaHref(section.primaryCta.action, sheet2))}"${ctaExtra(section.primaryCta.action)}>${escapeHtml(section.primaryCta.label)}</a>
      ${sec ? `<a class="btn btn-glass" href="${secondaryHref}">${escapeHtml(sec.label)}</a>` : ""}
    </div>
    <a class="hero-scroll-cue reveal" href="#services" aria-label="${escapeHtml(labels(spec.lang).navServices)}" data-anim>
      <span aria-hidden="true">&#8595;</span>
    </a>
  </div>
</section>`;
}
var init_hero_immersive = __esm({
  "src/site-engine/components/hero/hero-immersive.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_ui();
    init_cta();
  }
});

// src/site-engine/components/common/icons.ts
function sectorKey(text) {
  return SECTOR_ICONS.find(([re]) => re.test(text))?.[1] ?? "sparkles";
}
function serviceIconFor(title, businessType) {
  const key = TITLE_ICONS.find(([re]) => re.test(String(title ?? "")))?.[1] ?? sectorKey(String(businessType ?? ""));
  return serviceIcon(key, title);
}
function serviceIcon(name, title) {
  const key = String(name ?? "").trim().toLowerCase();
  const svg = ICONS[key] ?? ICONS[sectorKey(String(title ?? ""))] ?? ICONS.sparkles;
  return `<span class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${svg}</svg></span>`;
}
var ICONS, SECTOR_ICONS, TITLE_ICONS;
var init_icons = __esm({
  "src/site-engine/components/common/icons.ts"() {
    "use strict";
    ICONS = Object.assign(/* @__PURE__ */ Object.create(null), {
      wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.4-2.4 2.7-2.9z"/>',
      droplet: '<path d="M12 3s6 6.2 6 10a6 6 0 0 1-12 0c0-3.8 6-10 6-10z"/>',
      flame: '<path d="M12 3c1.5 4 5 5.2 5 9a5 5 0 0 1-10 0c0-2.2 1.2-3.7 2.5-5.2.4 1.4 1.3 2.3 2.5 2.7C11.5 7.6 11 5.2 12 3z"/>',
      dumbbell: '<path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/>',
      user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-2a5.5 5.5 0 0 1 5.5-5.5h3A5.5 5.5 0 0 1 16 19v2"/><path d="M17 5.5a3 3 0 0 1 0 5.8M18 13.5a5 5 0 0 1 4 5v2.5"/>',
      scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8.5 20 20M8.5 15.5 20 4"/>',
      sparkles: '<path d="m12 3 1.7 4.6L18 9.3l-4.3 1.7L12 15.6l-1.7-4.6L6 9.3l4.3-1.7L12 3zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15zM5 3l.7 1.8L7.5 5.5 5.7 6.2 5 8l-.7-1.8L2.5 5.5l1.8-.7L5 3z"/>',
      shield: '<path d="M12 3 20 6v5c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-3z"/><path d="m9 12 2 2 4-4"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      "map-pin": '<path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
      phone: '<path d="M6.5 3h3l1.5 4-2 1.5a13 13 0 0 0 6.5 6.5l1.5-2 4 1.5v3A2.5 2.5 0 0 1 18.5 21C10.5 21 3 13.5 3 5.5A2.5 2.5 0 0 1 5.5 3h1z"/>',
      mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
      leaf: '<path d="M20 4C12 4 5 8 5 15c0 3 2 5 5 5 7 0 10-7 10-16z"/><path d="M4 21c3-6 7-9 12-11"/>',
      car: '<path d="m5 16-1-5 2-5h12l2 5-1 5M4 16h16v4h-3v-2H7v2H4v-4z"/><circle cx="7" cy="16" r="1"/><circle cx="17" cy="16" r="1"/>',
      home: '<path d="m3 11 9-8 9 8"/><path d="M5 10v11h14V10M9 21v-7h6v7"/>',
      heart: '<path d="M20.8 5.8a5.5 5.5 0 0 0-7.8 0L12 6.9l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 22l8.8-8.4a5.5 5.5 0 0 0 0-7.8z"/>',
      star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3z"/>',
      camera: '<path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11H3V8a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
      briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2"/>'
    });
    SECTOR_ICONS = [
      [/barber|hair|coiff|salon|beaut/i, "scissors"],
      [/plumb|plomb|chauff|water|fuite|canal/i, "droplet"],
      [/restaur|cafe|boulang|bakery|food/i, "star"],
      [/gym|fitness|sport|muscu/i, "dumbbell"],
      [/clean|nettoy/i, "sparkles"],
      [/garage|auto|car|moto/i, "car"],
      [/immobilier|real.?estate|house|rent/i, "home"],
      [/dent|dental|ortho/i, "shield"],
      [/medic|doctor|clinic|sante|health/i, "heart"],
      [/law|avocat|legal|notaire/i, "shield"],
      [/shop|retail|boutique|store/i, "briefcase"],
      [/ecole|school|education|formation/i, "star"]
    ];
    TITLE_ICONS = [
      [/fuite|dégât|eau/i, "droplet"],
      [/chauff|chaudi|ballon|eau chaude/i, "flame"],
      [/débouch|canal|égout/i, "wrench"],
      [/salle de bain|douche|robinet|rénov/i, "home"],
      [/électr|prise|lumière/i, "sparkles"],
      [/nettoy|désinfect/i, "sparkles"],
      [/barbe|rasage|coupe|cheveu|taille/i, "scissors"],
      [/dent|ortho/i, "shield"],
      [/sport|fitness|muscu/i, "dumbbell"],
      [/photo|vidéo|camera/i, "camera"],
      [/consult|avocat|conseil|jurid/i, "shield"]
    ];
  }
});

// src/site-engine/components/services/services-grid3.ts
function serviceCard(item, layout, businessType = "business") {
  return `<article class="service-card service-card-${layout} reveal">
        ${serviceIconFor(item.title, businessType)}
        <h3><a href="services/${escapeHtml(item.slug)}.html">${escapeHtml(item.title)}</a></h3>
        <p>${escapeHtml(item.shortDesc)}</p>
        <a class="service-arrow" href="services/${escapeHtml(item.slug)}.html" aria-label="${escapeHtml(item.title)}">&#8594;</a>
      </article>`;
}
function servicesHead(section) {
  return `<div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
    </div>`;
}
function servicesGrid3(section, sheet2, _spec) {
  return `${sectionOpen("section-services", "services")}
  <div class="container">
    ${servicesHead(section)}
    <div class="services-grid services-grid-3">
      ${section.items.map((i) => serviceCard(i, "grid", sheet2.BUSINESS_TYPE ?? "business")).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_services_grid3 = __esm({
  "src/site-engine/components/services/services-grid3.ts"() {
    "use strict";
    init_escape();
    init_icons();
    init_ui();
  }
});

// src/site-engine/components/services/services-grid2.ts
function servicesGrid2(section, _sheet, _spec) {
  return `${sectionOpen("section-services", "services")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
    </div>
    <div class="services-grid services-grid-2">
      ${section.items.map(
    (i) => `<article class="service-card service-card-wide reveal">
        ${iconBadge(i.title)}
        <div class="service-card-body">
          <h3><a href="services/${escapeHtml(i.slug)}.html">${escapeHtml(i.title)}</a></h3>
          <p>${escapeHtml(i.shortDesc)}</p>
        </div>
        <a class="service-arrow" href="services/${escapeHtml(i.slug)}.html" aria-label="${escapeHtml(i.title)}">&#8594;</a>
      </article>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_services_grid2 = __esm({
  "src/site-engine/components/services/services-grid2.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/services/services-list.ts
function servicesList(section, _sheet, _spec) {
  return `${sectionOpen("section-services", "services")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
    </div>
    <ul class="services-list">
      ${section.items.map(
    (i, n) => `<li class="services-list-item reveal">
        <span class="services-list-num" aria-hidden="true">${String(n + 1).padStart(2, "0")}</span>
        <div>
          <h3><a href="services/${escapeHtml(i.slug)}.html">${escapeHtml(i.title)}</a></h3>
          <p>${escapeHtml(i.shortDesc)}</p>
        </div>
      </li>`
  ).join("\n      ")}
    </ul>
  </div>
</section>`;
}
var init_services_list = __esm({
  "src/site-engine/components/services/services-list.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/services/services-cards-h.ts
function servicesCardsH(section, _sheet, _spec) {
  return `${sectionOpen("section-services", "services")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
    </div>
    <div class="services-h">
      ${section.items.map(
    (i) => `<article class="service-h-card reveal">
        ${iconBadge(i.title)}
        <div class="service-h-body">
          <h3><a href="services/${escapeHtml(i.slug)}.html">${escapeHtml(i.title)}</a></h3>
          <p>${escapeHtml(i.shortDesc)}</p>
        </div>
        <a class="service-arrow" href="services/${escapeHtml(i.slug)}.html" aria-label="${escapeHtml(i.title)}">&#8594;</a>
      </article>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_services_cards_h = __esm({
  "src/site-engine/components/services/services-cards-h.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/process/process-timeline.ts
function processTimeline(section, _sheet, _spec) {
  return `${sectionOpen("section-process", "process")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <ol class="timeline">
      ${section.steps.map(
    (s, n) => `<li class="timeline-step reveal">
        <span class="timeline-dot" aria-hidden="true">${n + 1}</span>
        <div class="timeline-body">
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </div>
      </li>`
  ).join("\n      ")}
    </ol>
  </div>
</section>`;
}
var init_process_timeline = __esm({
  "src/site-engine/components/process/process-timeline.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/process/process-numbered.ts
function processNumbered(section, _sheet, _spec) {
  return `${sectionOpen("section-process", "process")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="process-numbered">
      ${section.steps.map(
    (s, n) => `<article class="process-card reveal">
        <span class="process-num" aria-hidden="true">${String(n + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.desc)}</p>
      </article>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_process_numbered = __esm({
  "src/site-engine/components/process/process-numbered.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/process/process-icons.ts
function processIcons(section, _sheet, _spec) {
  return `${sectionOpen("section-process", "process")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="process-icons">
      ${section.steps.map(
    (s, n) => `<article class="process-icon-step reveal">
        <span class="process-icon" aria-hidden="true">${n + 1}</span>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.desc)}</p>
      </article>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_process_icons = __esm({
  "src/site-engine/components/process/process-icons.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/about/about-highlights.ts
function aboutHighlights(section, sheet2, _spec) {
  return `${sectionOpen("section-about", "about")}
  <div class="container about-grid">
    <div class="about-copy reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${paragraphs(section.paragraphs)}
      <div class="highlights">
        ${section.highlights.map(
    (h) => `<div class="highlight">
          <span class="highlight-value">${escapeHtml(h.value)}</span>
          <span class="highlight-label">${escapeHtml(h.label)}</span>
        </div>`
  ).join("\n        ")}
      </div>
    </div>
    <div class="about-media reveal">${imgTag(sheet2.ABOUT_IMAGE_URL, sheet2.BUSINESS_NAME ?? "")}</div>
  </div>
</section>`;
}
var init_about_highlights = __esm({
  "src/site-engine/components/about/about-highlights.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/faq/faq-accordion.ts
function faqAccordion(section, _sheet, _spec) {
  return `${sectionOpen("section-faq", "faq")}
  <div class="container container-narrow">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="faq-list">
      ${section.items.map(
    (i) => `<details class="faq-item reveal">
        <summary>${escapeHtml(i.question)}</summary>
        <p>${escapeHtml(i.answer)}</p>
      </details>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_faq_accordion = __esm({
  "src/site-engine/components/faq/faq-accordion.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/testimonials/testimonials-cards.ts
function testimonialsCards(section, sheet2, spec) {
  const L = labels(spec.lang);
  const mapsLink = sheet2.MAPS_LINK ?? "#";
  const allItems = section.items ?? [];
  const first3 = allItems.slice(0, 3);
  const rest = allItems.slice(3);
  const starHtml = (rating) => stars(rating, L.starsOutOf);
  const first3Html = first3.map(
    (i) => `<figure class="testimonial-card reveal">
        ${starHtml(i.rating)}
        <blockquote><p>\u201C${escapeHtml(i.text)}\u201D</p></blockquote>
        <figcaption>
          <span class="testimonial-name">${escapeHtml(i.name)}</span>
          ${i.role ? `<span class="testimonial-role">${escapeHtml(i.role)}</span>` : ""}
        </figcaption>
      </figure>`
  ).join("\n      ");
  const restHtml = rest.length ? `<div class="avis-additionnel" id="avis-additionnel" style="display:none;">
        ${rest.slice(0, 6).map(
    (i) => `<figure class="testimonial-card reveal">
          ${starHtml(i.rating)}
          <blockquote><p>\u201C${escapeHtml(i.text)}\u201D</p></blockquote>
          <figcaption>
            <span class="testimonial-name">${escapeHtml(i.name)}</span>
            ${i.role ? `<span class="testimonial-role">${escapeHtml(i.role)}</span>` : ""}
          </figcaption>
        </figure>`
  ).join("\n      ")}
      </div>
      <button class="btn-voir-plus" onclick="document.getElementById('avis-additionnel').style.display='block'">
        Voir plus d'avis
      </button>` : "";
  return `${styleBlock}
${sectionOpen("section-testimonials", "reviews")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="testimonials-grid">
      ${first3Html}
    </div>
    ${restHtml}
    <p class="avis-source">
      Ces avis proviennent de Google Maps. <a href="${mapsLink}" target="_blank">Voir tous les avis sur Google My Business</a>
    </p>
  </div>
</section>`;
}
var styleBlock;
var init_testimonials_cards = __esm({
  "src/site-engine/components/testimonials/testimonials-cards.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_ui();
    styleBlock = `
<style>
.avis-additionnel{
  margin-top:var(--space-md);
  border-top:1px solid color-mix(in srgb,var(--color-text) 10%,transparent);
  padding-top:var(--space-md);
}
.avis-additionnel figure.testimonial-card{
  margin-bottom:var(--space-sm);
}
.btn-voir-plus{
  margin-top:var(--space-sm);
  padding:.6rem 1.2rem;
  background:color-mix(in srgb,var(--color-primary) 7%,var(--color-bg));
  color:var(--color-text);
  border:none;
  border-radius:var(--radius-sm);
  font-weight:600;
  cursor:pointer;
  transition:background .2s;
}
.btn-voir-plus:hover{background:color-mix(in srgb,var(--color-primary) 12%,var(--color-bg));}
</style>
`;
  }
});

// src/site-engine/components/gallery/gallery-masonry.ts
function figure(caption, src, cls) {
  return `<figure class="gallery-item ${cls} reveal">
        ${imgTag(src, caption)}
        <figcaption>${escapeHtml(caption)}</figcaption>
      </figure>`;
}
function galleryMasonry(section, sheet2, _spec) {
  const imgs = galleryImages(sheet2);
  return `${sectionOpen("section-gallery", "gallery")}
  <div class="container">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="gallery-masonry">
      ${section.captions.map((c, i) => figure(c, imgs[i % Math.max(1, imgs.length)], "gallery-masonry-item")).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_gallery_masonry = __esm({
  "src/site-engine/components/gallery/gallery-masonry.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/gallery/gallery-grid.ts
function galleryGrid(section, sheet2, _spec) {
  const imgs = galleryImages(sheet2);
  const layoutClass = section.layout === "slider" ? "gallery-slider" : section.layout === "fullwidth" ? "gallery-full" : "gallery-grid-2x2";
  return `${sectionOpen("section-gallery", "gallery")}
  <div class="container${section.layout === "fullwidth" ? "" : ""}">
    <div class="section-head reveal">
      <h2>${escapeHtml(section.title)}</h2>
    </div>
    <div class="${layoutClass}">
      ${section.captions.map(
    (c, i) => `<figure class="gallery-item reveal">
        ${imgTag(imgs[i % Math.max(1, imgs.length)], c)}
        <figcaption>${escapeHtml(c)}</figcaption>
      </figure>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_gallery_grid = __esm({
  "src/site-engine/components/gallery/gallery-grid.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/utils/format-address.ts
function formatAddress(sheet2) {
  const parts = [sheet2.ADDRESS, sheet2.CITY, sheet2.ZIP, sheet2.COUNTRY].map(clean).filter(Boolean);
  const unique = [];
  for (const part of parts) {
    const key = part.toLowerCase();
    if (unique.some((u) => u.toLowerCase() === key)) continue;
    if (unique.some((u) => u.toLowerCase().includes(key))) continue;
    unique.push(part);
  }
  return unique.join(", ").replace(/\s{2,}/g, " ").replace(/,\s*,/g, ",").replace(/,\s*$/, "").trim();
}
var clean;
var init_format_address = __esm({
  "src/site-engine/utils/format-address.ts"() {
    "use strict";
    clean = (value) => (value ?? "").trim().replace(/\s{2,}/g, " ");
  }
});

// src/site-engine/utils/format-phone.ts
function kindOf(country) {
  const c = (country ?? "").toLowerCase();
  if (/united states|usa|canada|etats-unis|états-unis/.test(c)) return "us";
  if (/france/.test(c)) return "fr";
  if (/maroc|morocco/.test(c)) return "ma";
  return "generic";
}
function groups(digits, size) {
  const out = [];
  for (let i = 0; i < digits.length; i += size) out.push(digits.slice(i, i + size));
  return out.join(" ");
}
function formatPhone(value, country) {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 7) return raw;
  const international = raw.startsWith("+") || raw.startsWith("00");
  if (digits.startsWith("1") && digits.length === 11) {
    const d = digits.slice(1);
    return `+1 (${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  }
  if (digits.startsWith("33") && digits.length === 11) {
    const d = digits.slice(2);
    return `+33 ${d[0]} ${groups(d.slice(1), 2)}`;
  }
  if (digits.startsWith("212") && digits.length === 12) {
    const d = digits.slice(3);
    return `+212 ${d[0]} ${groups(d.slice(1), 2)}`;
  }
  const kind = kindOf(country);
  if (kind === "us" && digits.length === 10) {
    return international ? `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}` : `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if ((kind === "fr" || kind === "ma") && digits.length === 10 && digits.startsWith("0")) {
    return groups(digits, 2);
  }
  if (international) return `+${digits}`.replace(/\+(\d{1,3})(\d+)/, (_m, cc, rest) => `+${cc} ${groups(rest, 3)}`);
  return raw;
}
function formatPhoneFromSheet(sheet2) {
  return formatPhone(sheet2.PHONE, sheet2.COUNTRY);
}
var init_format_phone = __esm({
  "src/site-engine/utils/format-phone.ts"() {
    "use strict";
  }
});

// src/site-engine/components/contact/contact-form-map.ts
function field(f, L, services) {
  if (f === "service-select") {
    return `<label class="form-field">
        <span>${escapeHtml(L.formService)}</span>
        <select name="service">
          <option value="">${escapeHtml(L.formChoose)}</option>
          ${services.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("\n          ")}
        </select>
      </label>`;
  }
  if (f === "message") {
    return `<label class="form-field form-field-full">
        <span>${escapeHtml(L.formMessage)}</span>
        <textarea name="message" rows="4" required></textarea>
      </label>`;
  }
  const map = {
    name: { label: L.formName, type: "text", required: true },
    email: { label: L.formEmail, type: "email", required: true },
    phone: { label: L.formPhone, type: "tel", required: false }
  }[f];
  return `<label class="form-field">
        <span>${escapeHtml(map.label)}</span>
        <input type="${map.type}" name="${f}"${map.required ? " required" : ""} autocomplete="${f === "name" ? "name" : f === "email" ? "email" : "tel"}">
      </label>`;
}
function contactFormMap(section, sheet2, spec) {
  const L = labels(spec.lang);
  const action = /^https?:\/\//.test(sheet2.FORM_ACTION ?? "") ? safeUrl(sheet2.FORM_ACTION) : "#";
  let mapEmbed = "#";
  if (section.showMap) {
    if (sheet2.MAPS_EMBED && /^https?:\/\//.test(sheet2.MAPS_EMBED)) {
      mapEmbed = safeUrl(sheet2.MAPS_EMBED);
    } else if (sheet2.MAPS_LINK) {
      const address2 = formatAddress(sheet2);
      const query = encodeURIComponent(address2 ?? sheet2.CITY ?? sheet2.BUSINESS_NAME ?? " localisation ");
      mapEmbed = `https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d0!2d0!3d0!2m3!1m2!1s0x0%3A0x0!3e2!3m5!1s0x${Math.floor(Math.random() * 99999999).toString(16)}!2m2!1d0!3d0!1d0!2m1!1s0x${Math.floor(Math.random() * 99999999).toString(16)}!2m2!1d0!3d0!1s0x${Math.floor(Math.random() * 99999999).toString(16)}!2m2!1d0!3d0!2z0x${Math.floor(Math.random() * 99999999).toString(16)}!3e2!4b0!5e0!3m2!1sen!2s${query}!7i20`;
    }
  }
  const services = spec.servicePages.map((s) => s.title);
  const address = formatAddress(sheet2);
  const phoneText = formatPhone(sheet2.PHONE, sheet2.COUNTRY);
  return `${sectionOpen("section-contact", "contact")}
  <div class="container contact-grid">
    <div class="contact-copy reveal">
      <h2>${escapeHtml(section.title)}</h2>
      ${section.subtitle ? `<p class="section-sub">${escapeHtml(section.subtitle)}</p>` : ""}
      ${address ? `<p class="contact-line">${escapeHtml(address)}</p>` : ""}
      ${sheet2.PHONE ? `<p class="contact-line"><a href="tel:${escapeHtml((sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, ""))}">${escapeHtml(phoneText)}</a></p>` : ""}
      ${mapEmbed !== "#" ? `<div class="contact-map"><iframe src="${mapEmbed}" title="${escapeHtml(L.mapTitle)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>` : `<p class="contact-line">${L.mapTitle || "Nous contacter"} : <a href="${safeUrl(sheet2.MAPS_LINK ?? "#")}" target="_blank">${L.mapTitle || "Voir sur Google Maps"}</a></p>`}
    </div>
    <form class="contact-form reveal" method="post" action="${action}">
      <input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
      ${section.formFields.map((f) => field(f, L, services)).join("\n      ")}
      <button type="submit" class="btn btn-accent btn-block">${escapeHtml(L.formSend)}</button>
    </form>
  </div>
</section>`;
}
var init_contact_form_map = __esm({
  "src/site-engine/components/contact/contact-form-map.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_format_address();
    init_format_phone();
    init_ui();
  }
});

// src/site-engine/components/trust/trust-bar.ts
function trustBar(section, _sheet, _spec) {
  return `${sectionOpen("section-trust", "trust")}
  <div class="container">
    ${section.title ? `<p class="trust-title reveal">${escapeHtml(section.title)}</p>` : ""}
    <div class="trust-bar">
      ${section.items.map(
    (i) => `<div class="trust-item reveal">
        <span class="trust-value">${escapeHtml(i.value)}</span>
        <span class="trust-label">${escapeHtml(i.label)}</span>
      </div>`
  ).join("\n      ")}
    </div>
  </div>
</section>`;
}
var init_trust_bar = __esm({
  "src/site-engine/components/trust/trust-bar.ts"() {
    "use strict";
    init_escape();
    init_ui();
  }
});

// src/site-engine/components/registry.ts
var COMPONENT_REGISTRY;
var init_registry = __esm({
  "src/site-engine/components/registry.ts"() {
    "use strict";
    init_hero_split();
    init_hero_centered();
    init_hero_fullwidth();
    init_hero_minimal();
    init_hero_immersive();
    init_services_grid3();
    init_services_grid2();
    init_services_list();
    init_services_cards_h();
    init_process_timeline();
    init_process_numbered();
    init_process_icons();
    init_about_highlights();
    init_faq_accordion();
    init_testimonials_cards();
    init_gallery_masonry();
    init_gallery_grid();
    init_contact_form_map();
    init_trust_bar();
    COMPONENT_REGISTRY = {
      hero: {
        split: heroSplit,
        centered: heroCentered,
        "fullwidth-bg": heroFullwidth,
        minimal: heroMinimal,
        immersive: heroImmersive
      },
      services: {
        "grid-3": servicesGrid3,
        "grid-2": servicesGrid2,
        list: servicesList,
        "cards-horizontal": servicesCardsH
      },
      process: {
        timeline: processTimeline,
        numbered: processNumbered,
        "icons-row": processIcons
      },
      about: { default: aboutHighlights },
      faq: { default: faqAccordion },
      testimonials: { default: testimonialsCards },
      gallery: {
        masonry: galleryMasonry,
        "grid-2x2": galleryGrid,
        slider: galleryGrid,
        fullwidth: galleryGrid
      },
      contact: { default: contactFormMap },
      trust: { default: trustBar }
    };
  }
});

// src/site-engine/components/common/brand.ts
function renderBrand(name, businessType, variant = "dark") {
  const kind = String(businessType ?? "business");
  const mark = MARKS.find(([re]) => re.test(kind))?.[1] ?? DEFAULT_MARK;
  const cls = variant === "light" ? "brand-mark brand-light" : "brand-mark";
  return `<a class="brand" href="index.html"><span class="${cls}"><svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${mark}</svg></span><span class="brand-wordmark">${esc(name)}</span></a>`;
}
var MARKS, DEFAULT_MARK, esc;
var init_brand = __esm({
  "src/site-engine/components/common/brand.ts"() {
    "use strict";
    MARKS = [
      [/plumb|plomb|chauff|water|fuite/i, '<path d="M14.7 8.3a5 5 0 0 0-6.7 6.7L4 18.6V22h3.4l3.6-3.6a5 5 0 0 0 6.7-6.7l-3 3-3-3 3-3.4z"/><path d="M33 10c0 5-6 11-6 11s-6-6-6-11a6 6 0 0 1 12 0z"/>'],
      [/barber|hair|coiff|salon|beaut/i, '<circle cx="14" cy="13" r="4"/><circle cx="14" cy="31" r="4"/><path d="M17 16 38 37M17 28 38 7"/>'],
      [/restaur|cafe|boulang|bakery|food/i, '<path d="M12 8v14a4 4 0 0 0 8 0V8M16 8v32M32 8c-4 3-5 8-5 14h10c0-6-1-11-5-14zM32 22v18"/>'],
      [/gym|fitness|sport|muscu/i, '<path d="M10 18v12M16 14v20M32 14v20M38 18v12M10 24h28"/>'],
      [/dent|dental|ortho/i, '<path d="M24 8c-5 0-7 3-7 8 0 6 3 8 3 14 0 4 3 6 4 6s4-2 4-6c0-6 3-8 3-14 0-5-2-8-7-8z"/>'],
      [/medic|doctor|clinic|sante|health/i, '<path d="M20 8h8v12h12v8H28v12h-8V28H8v-8h12z"/>'],
      [/law|avocat|legal|notaire/i, '<path d="M24 8v32M10 14h28M14 14 7 30h14zM34 14 27 30h14zM14 36h20"/>'],
      [/immobilier|real.?estate|house|rent/i, '<path d="m7 22 17-14 17 14M12 20v20h24V20M20 40V28h8v12M34 12h7v7"/>'],
      [/clean|nettoy/i, '<path d="m24 5 4 11 11 4-11 4-4 11-4-11-11-4 11-4zM38 31l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>'],
      [/garage|auto|car|moto/i, '<circle cx="24" cy="24" r="7"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11 11l4 4M33 33l4 4M37 11l-4 4M15 33l-4 4"/>'],
      [/shop|retail|boutique|store/i, '<path d="M9 16h30l-3 24H12zM17 16a7 7 0 0 1 14 0"/>'],
      [/ecole|school|education|formation/i, '<path d="M7 12h14a4 4 0 0 1 4 4v24a4 4 0 0 0-4-4H7zM41 12H27a4 4 0 0 0-4 4v24a4 4 0 0 1 4-4h14z"/>']
    ];
    DEFAULT_MARK = '<circle cx="24" cy="24" r="15"/><path d="M24 9v30M9 24h30M13 13l22 22M35 13 13 35"/>';
    esc = (value) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
});

// src/site-engine/components/common/header.ts
function renderHeader(sheet2, spec) {
  const L = labels(spec.lang);
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  const phoneLink = phone ? `tel:${escapeHtml(phone)}` : "";
  const hasReviews = (Number(sheet2.GOOGLE_RATING ?? 0) || 0) > 0 && (Number(sheet2.REVIEW_COUNT ?? 0) || 0) > 0;
  return `<header class="site-header">
  <a class="skip-link" href="#main">${escapeHtml(L.skip)}</a>
  <div class="header-inner container">
    ${renderBrand(sheet2.BUSINESS_NAME ?? "", sheet2.BUSINESS_TYPE ?? "business")}
    <input type="checkbox" id="nav-toggle" class="nav-toggle" aria-label="${escapeHtml(L.menu)}">
    <label for="nav-toggle" class="nav-burger"><span class="sr-only">${escapeHtml(L.menu)}</span><span class="burger-line"></span><span class="burger-line"></span><span class="burger-line"></span></label>
    <nav class="site-nav" aria-label="Navigation">
      <a href="index.html">${escapeHtml(L.navHome)}</a>
      <a href="index.html#services">${escapeHtml(L.navServices)}</a>
      <a href="about.html">${escapeHtml(L.navAbout)}</a>
      ${hasReviews ? `<a href="index.html#reviews">${escapeHtml(L.navReviews)}</a>
      ` : ""}      <a href="index.html#contact">${escapeHtml(L.navContact)}</a>
    </nav>
    ${phoneLink ? `<a class="btn btn-accent header-cta" href="${phoneLink}">${PHONE_ICON}<span>${escapeHtml(L.call)}</span></a>` : ""}
  </div>
</header>`;
}
var PHONE_ICON;
var init_header = __esm({
  "src/site-engine/components/common/header.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_brand();
    PHONE_ICON = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  }
});

// src/site-engine/components/common/footer.ts
function renderFooter(sheet2, spec) {
  const L = labels(spec.lang);
  const name = escapeHtml(sheet2.BUSINESS_NAME ?? "");
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  const address = formatAddress(sheet2);
  const phoneText = formatPhoneFromSheet(sheet2) || sheet2.PHONE || phone;
  const email = /^[^@\s]+@[^@\s]+$/.test(sheet2.EMAIL ?? "") ? sheet2.EMAIL : "";
  const hours = [sheet2.HOURS_WEEKDAY, sheet2.HOURS_SAT, sheet2.HOURS_SUN].filter(Boolean);
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-col footer-brand-col">
      <div class="footer-brand">${renderBrand(sheet2.BUSINESS_NAME ?? "", sheet2.BUSINESS_TYPE ?? "business", "light")}</div>
      <p class="footer-tagline">${escapeHtml(sheet2.TAGLINE ?? "")}</p>
    </div>
    <div class="footer-col">
      <h4>${escapeHtml(L.contactTitle)}</h4>
      ${address ? `<p>${escapeHtml(address)}</p>` : ""}
      ${phone ? `<p><a href="tel:${escapeHtml(phone)}">${escapeHtml(phoneText)}</a></p>` : ""}
      ${email ? `<p><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>` : ""}
    </div>
    ${hours.length > 0 ? `<div class="footer-col">
      <h4>${escapeHtml(L.hours)}</h4>
      ${hours.map((h) => `<p class="footer-hours">${escapeHtml(h)}</p>`).join("\n      ")}
    </div>` : ""}
    <div class="footer-col">
      <h4>${escapeHtml(L.legalNav)}</h4>
      <p><a href="about.html">${escapeHtml(L.navAbout)}</a></p>
      <p><a href="privacy.html">${escapeHtml(L.privacy)}</a></p>
      <p><a href="terms.html">${escapeHtml(L.terms)}</a></p>
    </div>
  </div>
  <div class="footer-bottom container">
    <p>\xA9 ${year} ${name}. ${escapeHtml(L.footerRights)}</p>
    ${sheet2.FACEBOOK && sheet2.FACEBOOK !== "none" ? `<a href="${safeUrl(sheet2.FACEBOOK)}" rel="noopener" target="_blank">Facebook</a>` : ""}
    ${sheet2.INSTAGRAM && sheet2.INSTAGRAM !== "none" ? `<a href="${safeUrl(sheet2.INSTAGRAM)}" rel="noopener" target="_blank">Instagram</a>` : ""}
  </div>
</footer>`;
}
var init_footer = __esm({
  "src/site-engine/components/common/footer.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_format_address();
    init_format_phone();
    init_brand();
  }
});

// src/site-engine/components/common/mobile-bar.ts
function renderMobileBar(sheet2, spec) {
  const L = labels(spec.lang);
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  const phoneLink = phone ? `tel:${escapeHtml(phone)}` : "";
  const wa = safeUrl(sheet2.WHATSAPP_URL);
  const hasWa = wa !== "#";
  if (!phoneLink && !hasWa) return "";
  return `<nav class="mobile-bar" aria-label="${escapeHtml(L.contactTitle)}">
  ${phoneLink ? `<a class="mbar-btn mbar-call" href="${phoneLink}">${PHONE_ICON2}<span>${escapeHtml(L.call)}</span></a>` : ""}
  ${hasWa ? `<a class="mbar-btn mbar-wa" href="${wa}" rel="noopener" target="_blank">${WA_ICON}<span>${escapeHtml(L.whatsapp)}</span></a>` : `<a class="mbar-btn mbar-contact" href="#contact">${escapeHtml(L.navContact)}</a>`}
</nav>`;
}
var PHONE_ICON2, WA_ICON;
var init_mobile_bar = __esm({
  "src/site-engine/components/common/mobile-bar.ts"() {
    "use strict";
    init_escape();
    init_labels();
    PHONE_ICON2 = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
    WA_ICON = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-1.9-1.2 7.3 7.3 0 0 1-1.3-1.7c-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c2.3.9 2.3.6 2.7.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.1c-.1-.1-.2-.2-.4-.3z"/></svg>';
  }
});

// src/site-engine/seo/jsonld.ts
function localBusinessJsonLd(sheet2, spec, url) {
  const rating = Number.parseFloat(sheet2.GOOGLE_RATING ?? "0") || 0;
  const reviews = Number.parseInt(String(sheet2.REVIEW_COUNT ?? "0").replace(/[^\d]/g, ""), 10) || 0;
  const lat = Number.parseFloat(sheet2.LAT ?? "0") || 0;
  const lng = Number.parseFloat(sheet2.LNG ?? "0") || 0;
  const img = /^https?:\/\//.test(sheet2.HERO_IMAGE_URL ?? "") ? sheet2.HERO_IMAGE_URL : void 0;
  return {
    "@context": "https://schema.org",
    "@type": sheet2.SCHEMA_TYPE || "LocalBusiness",
    name: sheet2.BUSINESS_NAME || "",
    description: sheet2.DESCRIPTION || spec.metaDescription,
    url,
    telephone: sheet2.PHONE || void 0,
    email: /^[^@\s]+@[^@\s]+$/.test(sheet2.EMAIL ?? "") ? sheet2.EMAIL : void 0,
    image: img,
    address: {
      "@type": "PostalAddress",
      streetAddress: sheet2.ADDRESS || void 0,
      addressLocality: sheet2.CITY || void 0,
      postalCode: sheet2.ZIP || void 0,
      addressCountry: sheet2.COUNTRY || void 0
    },
    geo: lat !== 0 || lng !== 0 ? { "@type": "GeoCoordinates", latitude: lat, longitude: lng } : void 0,
    aggregateRating: rating > 0 && reviews > 0 ? { "@type": "AggregateRating", ratingValue: rating, reviewCount: reviews } : void 0
  };
}
function faqJsonLd(spec) {
  const faq = spec.homeSections.find((s) => s.type === "faq");
  if (!faq || faq.type !== "faq") return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer }
    }))
  };
}
var init_jsonld = __esm({
  "src/site-engine/seo/jsonld.ts"() {
    "use strict";
  }
});

// src/site-engine/components/common/seo-head.ts
function renderHead(opts) {
  const { sheet: sheet2, spec } = opts;
  const url = opts.url.replace(/\/+$/, "");
  const canonical = url.endsWith(".html") || url.endsWith("/") ? url : `${url}/`;
  const ogImage = /^https?:\/\//.test(sheet2.OG_IMAGE_URL ?? "") ? sheet2.OG_IMAGE_URL : /^https?:\/\//.test(sheet2.HERO_IMAGE_URL ?? "") ? sheet2.HERO_IMAGE_URL : "";
  const fonts = fontHrefs(spec.fontPairing).map((h) => `<link rel="stylesheet" href="${escapeHtml(h)}">`).join("\n");
  const motion = spec.design ? `<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>` : "";
  const faq = opts.jsonLd ? faqJsonLd(spec) : null;
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Marqueur moteur v7 : isStaleSiteBundle s'en sert pour ne PAS rejouer un
     bundle SiteSpec en boucle de rebuild (les marqueurs v6 n'y sont pas). -->
<meta name="generator" content="gosite-site-engine/v7">
<meta name="theme-color" content="${escapeHtml(spec.palette.primary)}">
<title>${escapeHtml(opts.title)}</title>
<meta name="description" content="${escapeHtml(opts.description)}">
${canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}">` : ""}
<meta property="og:type" content="website">
<meta property="og:title" content="${escapeHtml(opts.title)}">
<meta property="og:description" content="${escapeHtml(opts.ogDescription || opts.description)}">
<meta property="og:url" content="${escapeHtml(canonical)}">
<meta property="og:locale" content="${escapeHtml((sheet2.LOCALE || "en-US").replace("-", "_"))}">
${ogImage ? `<meta property="og:image" content="${escapeHtml(ogImage)}">` : ""}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapeHtml(opts.title)}">
<meta name="twitter:description" content="${escapeHtml(opts.ogDescription || opts.description)}">
${ogImage ? `<meta name="twitter:image" content="${escapeHtml(ogImage)}">` : ""}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://api.fontshare.com">
${fonts}
${motion}
<link rel="icon" href="favicon.svg" type="image/svg+xml">
${opts.jsonLd ? `<script type="application/ld+json">${jsonLdSafe(localBusinessJsonLd(sheet2, spec, canonical))}</script>` : ""}
${faq ? `<script type="application/ld+json">${jsonLdSafe(faq)}</script>` : ""}`;
}
var init_seo_head = __esm({
  "src/site-engine/components/common/seo-head.ts"() {
    "use strict";
    init_escape();
    init_generate_theme();
    init_jsonld();
  }
});

// src/site-engine/scripts/reveal.ts
var REVEAL_SCRIPT;
var init_reveal = __esm({
  "src/site-engine/scripts/reveal.ts"() {
    "use strict";
    REVEAL_SCRIPT = `(function(){var d=document;d.documentElement.classList.add("has-js");var els=d.querySelectorAll(".reveal");if(!els.length)return;if(!("IntersectionObserver"in window)){for(var i=0;i<els.length;i++)els[i].classList.add("is-visible");return;}var io=new IntersectionObserver(function(entries){for(var j=0;j<entries.length;j++){var e=entries[j];if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target);}}},{threshold:0.12,rootMargin:"0px 0px -40px 0px"});for(var k=0;k<els.length;k++)io.observe(els[k]);})();`;
  }
});

// src/site-engine/scripts/motion.ts
var MOTION_SCRIPT;
var init_motion = __esm({
  "src/site-engine/scripts/motion.ts"() {
    "use strict";
    MOTION_SCRIPT = `(function(){
var d=document,root=d.documentElement;
root.classList.add("has-js");
var all=d.querySelectorAll(".reveal,[data-anim]");
var revealed=false;
function revealAll(){for(var i=0;i<all.length;i++)all[i].classList.add("is-visible");revealed=true;}
var header=d.querySelector(".site-header");
function headerState(){if(!header)return;var y=window.scrollY||window.pageYOffset||0;if(y>24)header.classList.add("is-scrolled");else header.classList.remove("is-scrolled");}
headerState();
window.addEventListener("scroll",headerState,{passive:true});
var reduce=!!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);
if(reduce){revealAll();return;}
var fallback=setTimeout(revealAll,2500);
function start(){
clearTimeout(fallback);
if(revealed)return;
var gsap=window.gsap,ScrollTrigger=window.ScrollTrigger;
if(!gsap||!ScrollTrigger){revealAll();return;}
try{
gsap.registerPlugin(ScrollTrigger);
root.classList.add("gsap-ready");
var mode=root.getAttribute("data-motion")||"balanced";
var conf=mode==="expressive"?{y:52,dur:.95,stagger:.11}:mode==="subtle"?{y:18,dur:.65,stagger:.055}:{y:32,dur:.82,stagger:.08};
var hero=d.querySelector(".hero-immersive");
var heroItems=hero?hero.querySelectorAll("[data-anim]"):[];
if(heroItems.length){
for(var h=0;h<heroItems.length;h++)heroItems[h].classList.add("is-visible");
gsap.from(heroItems,{y:conf.y,opacity:0,duration:conf.dur,ease:"power3.out",stagger:conf.stagger,clearProps:"transform,opacity"});
}
var heroImg=hero?hero.querySelector(".hero-immersive-media img"):null;
if(heroImg&&window.innerWidth>767&&mode!=="subtle"){
gsap.to(heroImg,{yPercent:6,ease:"none",scrollTrigger:{trigger:hero,start:"top top",end:"bottom top",scrub:true}});
}
ScrollTrigger.batch(".reveal:not([data-anim])",{
start:"top 88%",
once:true,
onEnter:function(batch){
for(var i=0;i<batch.length;i++)batch[i].classList.add("is-visible");
gsap.from(batch,{y:conf.y,opacity:0,duration:conf.dur,ease:"power2.out",stagger:conf.stagger,clearProps:"transform,opacity",overwrite:true});
}
});
ScrollTrigger.batch(".service-card:not(.reveal),.process-card:not(.reveal),.testimonial-card:not(.reveal),.gallery-item:not(.reveal)",{
start:"top 90%",
once:true,
onEnter:function(batch){
gsap.from(batch,{y:conf.y*0.55,opacity:0,duration:conf.dur*0.8,ease:"power2.out",stagger:conf.stagger*0.6,clearProps:"transform,opacity",overwrite:true});
}
});
ScrollTrigger.refresh();
window.addEventListener("load",function(){ScrollTrigger.refresh();},{once:true});
}catch(e){revealAll();}
}
if(d.readyState==="loading")d.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();`;
  }
});

// src/site-engine/pages/wrap.ts
function wrapPage(opts) {
  const lang = escapeHtml(opts.lang || "en");
  const dir = opts.dir === "rtl" ? "rtl" : "ltr";
  const guideAttrs = opts.spec.design ? ` data-guide="${escapeHtml(opts.spec.design.styleGuide)}" data-motion="${escapeHtml(opts.spec.design.motion)}"` : "";
  return `<!DOCTYPE html>
<html lang="${lang}" dir="${dir}"${guideAttrs}>
<head>
${renderHead(opts)}
<style>${opts.css}</style>
</head>
<body>
${opts.body}
<script>${opts.spec.design ? MOTION_SCRIPT : REVEAL_SCRIPT}</script>
</body>
</html>`;
}
var init_wrap = __esm({
  "src/site-engine/pages/wrap.ts"() {
    "use strict";
    init_escape();
    init_seo_head();
    init_reveal();
    init_motion();
  }
});

// src/site-engine/pages/home.ts
function variantOf(section) {
  switch (section.type) {
    case "hero":
      return section.style;
    case "services":
    case "process":
    case "gallery":
      return section.layout;
    default:
      return "default";
  }
}
function renderSections(spec, sheet2) {
  return spec.homeSections.filter((section) => section.type !== "testimonials").map((section, index) => {
    const renderer = COMPONENT_REGISTRY[section.type]?.[variantOf(section)];
    if (!renderer) {
      console.warn(`[render] No renderer for ${section.type}/${variantOf(section)}, skipping`);
      return "";
    }
    const html = renderer(section, sheet2, spec);
    if (index % 2 === 1 && html.includes('class="section ')) {
      return html.replace('class="section ', 'class="section section-alt ');
    }
    return html;
  }).filter(Boolean).join("\n");
}
function renderReputation(spec, sheet2) {
  const rating = Number(sheet2.GOOGLE_RATING ?? 0) || 0;
  const reviews = Number(sheet2.REVIEW_COUNT ?? 0) || 0;
  if (rating <= 0 || reviews <= 0) return "";
  const L = labels(spec.lang);
  return `<section class="section section-reputation" id="reviews">
  <div class="container">
    <div class="section-head reveal"><h2>${escapeHtml(L.navReviews)}</h2></div>
    <div class="reputation-card reveal">
      <span class="reputation-score">${rating.toFixed(1).replace(".", ",")}/5</span>
      <span class="reputation-count">${reviews} ${escapeHtml(spec.lang === "en" ? "public reviews" : "avis publics v\xE9rifi\xE9s")}</span>
      <span class="reputation-note">${escapeHtml(spec.lang === "en" ? "Rated on Google" : "Note v\xE9rifi\xE9e sur Google")}</span>
    </div>
  </div>
</section>`;
}
function renderHomePage(spec, sheet2, css, baseUrl) {
  return wrapPage({
    title: spec.metaTitle,
    description: spec.metaDescription,
    ogDescription: spec.ogDescription,
    url: baseUrl,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body: `${renderHeader(sheet2, spec)}
<main id="main">
${renderSections(spec, sheet2)}
${renderReputation(spec, sheet2)}
</main>
${renderFooter(sheet2, spec)}
${renderMobileBar(sheet2, spec)}`,
    sheet: sheet2,
    spec,
    jsonLd: true
  });
}
var init_home = __esm({
  "src/site-engine/pages/home.ts"() {
    "use strict";
    init_registry();
    init_header();
    init_footer();
    init_mobile_bar();
    init_labels();
    init_escape();
    init_wrap();
  }
});

// src/site-engine/pages/service-detail.ts
function absoluteCta(href) {
  return href.startsWith("#") ? `index.html${href}` : href;
}
function renderServiceDetailPage(sp, spec, sheet2, css, baseUrl) {
  const L = labels(spec.lang);
  const business = escapeHtml(sheet2.BUSINESS_NAME ?? "");
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  const phoneText = formatPhone(sheet2.PHONE, sheet2.COUNTRY) || phone;
  const related = spec.servicePages.filter((s) => sp.relatedServices.includes(s.slug) && s.slug !== sp.slug);
  const body = `${renderHeader(sheet2, spec)}
<main id="main">
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="${escapeHtml(L.breadcrumb)}">
        <a href="index.html">${escapeHtml(L.navHome)}</a><span aria-hidden="true">/</span><a href="index.html#services">${escapeHtml(L.navServices)}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(sp.title)}</span>
      </nav>
      <h1>${escapeHtml(sp.title)}</h1>
      <p class="hero-sub">${escapeHtml(sp.heroSubtitle)}</p>
      <div class="hero-actions">
        <a class="btn btn-accent" href="${escapeHtml(absoluteCta(ctaHref(sp.cta.action, sheet2)))}"${ctaExtra(sp.cta.action)}>${escapeHtml(sp.cta.label)}</a>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="container container-narrow prose">
      ${sp.paragraphs.map((p) => `<p class="para">${escapeHtml(p)}</p>`).join("\n      ")}
      <ul class="check-list">
        ${sp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("\n        ")}
      </ul>
    </div>
  </section>
  ${related.length > 0 ? `<section class="section section-alt">
    <div class="container">
      <div class="section-head reveal">
        <h2>${escapeHtml(L.relatedTitle)}</h2>
      </div>
      <div class="services-grid services-grid-3">
        ${related.map(
    (r) => `<article class="service-card reveal">
          ${iconBadge(r.title)}
          <h3><a href="services/${escapeHtml(r.slug)}.html">${escapeHtml(r.title)}</a></h3>
          <p>${escapeHtml(r.metaDescription)}</p>
          <a class="service-arrow" href="services/${escapeHtml(r.slug)}.html" aria-label="${escapeHtml(r.title)}">&#8594;</a>
        </article>`
  ).join("\n        ")}
      </div>
    </div>
  </section>` : ""}
  <section class="section cta-band">
    <div class="container cta-band-inner">
      <div>
        <h2>${escapeHtml(L.ctaTitle)}</h2>
        <p>${escapeHtml(L.ctaText)}</p>
      </div>
      <div class="hero-actions">
        ${phone ? `<a class="btn btn-accent" href="tel:${escapeHtml(phone)}">${escapeHtml(L.call)} ${escapeHtml(phoneText)}</a>` : ""}
        <a class="btn btn-ghost" href="index.html#contact">${escapeHtml(L.navContact)}</a>
      </div>
    </div>
  </section>
</main>
${renderFooter(sheet2, spec)}
${renderMobileBar(sheet2, spec)}`;
  return wrapPage({
    title: `${sp.title} | ${business}`,
    description: sp.metaDescription,
    url: `${baseUrl}/services/${sp.slug}`,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body,
    sheet: sheet2,
    spec
  });
}
var init_service_detail = __esm({
  "src/site-engine/pages/service-detail.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_format_phone();
    init_ui();
    init_header();
    init_footer();
    init_mobile_bar();
    init_wrap();
  }
});

// src/site-engine/pages/about.ts
function renderAboutPage(page, spec, sheet2, css, baseUrl) {
  const L = labels(spec.lang);
  const phone = (sheet2.PHONE_LINK || sheet2.PHONE || "").replace(/[^\d+]/g, "");
  const phoneText = formatPhone(sheet2.PHONE, sheet2.COUNTRY) || phone;
  const business = escapeHtml(sheet2.BUSINESS_NAME ?? "");
  const body = `${renderHeader(sheet2, spec)}
<main id="main">
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="${escapeHtml(L.breadcrumb)}">
        <a href="index.html">${escapeHtml(L.navHome)}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(L.navAbout)}</span>
      </nav>
      <h1>${escapeHtml(page.metaTitle)}</h1>
    </div>
  </section>
  <section class="section">
    <div class="container about-grid">
      <div class="about-copy reveal">
        ${page.story.map((p) => `<p class="para">${escapeHtml(p)}</p>`).join("\n        ")}
        ${page.teamNote ? `<p class="para para-em">${escapeHtml(page.teamNote)}</p>` : ""}
      </div>
      <div class="about-media reveal">${imgTag(sheet2.ABOUT_IMAGE_URL, business)}</div>
    </div>
  </section>
  <section class="section section-alt">
    <div class="container container-narrow">
      <h2>${escapeHtml(L.missionTitle)}</h2>
      <p class="para">${escapeHtml(page.mission)}</p>
      <h2 class="mt-lg">${escapeHtml(L.valuesTitle)}</h2>
      <div class="values-grid">
        ${page.values.map(
    (v) => `<article class="value-card reveal">
          <h3>${escapeHtml(v.title)}</h3>
          <p>${escapeHtml(v.desc)}</p>
        </article>`
  ).join("\n        ")}
      </div>
    </div>
  </section>
  <section class="section cta-band">
    <div class="container cta-band-inner">
      <div>
        <h2>${escapeHtml(L.ctaTitle)}</h2>
        <p>${escapeHtml(L.ctaText)}</p>
      </div>
      <div class="hero-actions">
        ${phone ? `<a class="btn btn-accent" href="tel:${escapeHtml(phone)}">${escapeHtml(L.call)} ${escapeHtml(phoneText)}</a>` : ""}
        <a class="btn btn-ghost" href="index.html#contact">${escapeHtml(L.navContact)}</a>
      </div>
    </div>
  </section>
</main>
${renderFooter(sheet2, spec)}
${renderMobileBar(sheet2, spec)}`;
  return wrapPage({
    title: page.metaTitle,
    description: page.metaDescription,
    url: `${baseUrl}/about`,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body,
    sheet: sheet2,
    spec
  });
}
var init_about = __esm({
  "src/site-engine/pages/about.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_format_phone();
    init_ui();
    init_header();
    init_footer();
    init_mobile_bar();
    init_wrap();
  }
});

// src/site-engine/pages/legal.ts
function renderLegalPage(page, kind, spec, sheet2, css, baseUrl) {
  const L = labels(spec.lang);
  const breadcrumbLabel = kind === "privacy" ? L.privacy : L.terms;
  const body = `${renderHeader(sheet2, spec)}
<main id="main">
  <section class="page-hero">
    <div class="container">
      <nav class="breadcrumb" aria-label="${escapeHtml(L.breadcrumb)}">
        <a href="index.html">${escapeHtml(L.navHome)}</a><span aria-hidden="true">/</span><span aria-current="page">${escapeHtml(breadcrumbLabel)}</span>
      </nav>
      <h1>${escapeHtml(page.title)}</h1>
      ${page.lastUpdated ? `<p class="legal-updated">${escapeHtml(L.legalUpdated)} : ${escapeHtml(page.lastUpdated)}</p>` : ""}
    </div>
  </section>
  <section class="section">
    <article class="container container-narrow prose">
      ${page.sections.map(
    (s) => `<section class="legal-block">
        <h2>${escapeHtml(s.heading)}</h2>
        <p>${escapeHtml(s.content)}</p>
      </section>`
  ).join("\n      ")}
    </article>
  </section>
</main>
${renderFooter(sheet2, spec)}
${renderMobileBar(sheet2, spec)}`;
  return wrapPage({
    title: page.title,
    description: page.sections[0]?.content.slice(0, 150) ?? page.title,
    url: `${baseUrl}/${kind}`,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body,
    sheet: sheet2,
    spec
  });
}
var init_legal = __esm({
  "src/site-engine/pages/legal.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_header();
    init_footer();
    init_mobile_bar();
    init_wrap();
  }
});

// src/site-engine/pages/privacy.ts
function renderPrivacyPage(page, spec, sheet2, css, baseUrl) {
  return renderLegalPage(page, "privacy", spec, sheet2, css, baseUrl);
}
var init_privacy = __esm({
  "src/site-engine/pages/privacy.ts"() {
    "use strict";
    init_legal();
  }
});

// src/site-engine/pages/terms.ts
function renderTermsPage(page, spec, sheet2, css, baseUrl) {
  return renderLegalPage(page, "terms", spec, sheet2, css, baseUrl);
}
var init_terms = __esm({
  "src/site-engine/pages/terms.ts"() {
    "use strict";
    init_legal();
  }
});

// src/site-engine/pages/not-found.ts
function render404Page(spec, sheet2, css, baseUrl) {
  const L = labels(spec.lang);
  const body = `${renderHeader(sheet2, spec)}
<main id="main">
  <section class="section error-page">
    <div class="container container-narrow">
      <p class="error-code">404</p>
      <h1>${escapeHtml(L.notFoundTitle)}</h1>
      <p class="para">${escapeHtml(L.notFoundText)}</p>
      <a class="btn btn-accent" href="index.html">${escapeHtml(L.backHome)}</a>
    </div>
  </section>
</main>
${renderFooter(sheet2, spec)}
${renderMobileBar(sheet2, spec)}`;
  return wrapPage({
    title: `404 | ${escapeHtml(sheet2.BUSINESS_NAME ?? "")}`,
    description: L.notFoundText,
    url: `${baseUrl}/404`,
    lang: spec.lang,
    dir: spec.dir,
    css,
    body,
    sheet: sheet2,
    spec
  });
}
var init_not_found = __esm({
  "src/site-engine/pages/not-found.ts"() {
    "use strict";
    init_escape();
    init_labels();
    init_header();
    init_footer();
    init_mobile_bar();
    init_wrap();
  }
});

// src/site-engine/seo/sitemap.ts
function generateSitemap(baseUrl, pages) {
  const base = baseUrl.replace(/\/+$/, "");
  const seen = /* @__PURE__ */ new Set();
  const urls = [];
  for (const p of pages) {
    const path = p.replace(/^\/+|\/+$/g, "");
    if (seen.has(path)) continue;
    seen.add(path);
    urls.push(path ? `${base}/${path}` : `${base}/`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`).join("\n")}
</urlset>
`;
}
var init_sitemap = __esm({
  "src/site-engine/seo/sitemap.ts"() {
    "use strict";
    init_escape();
  }
});

// src/site-engine/seo/robots.ts
function generateRobots(baseUrl) {
  const base = baseUrl.replace(/\/+$/, "");
  return `User-agent: *
Allow: /

Sitemap: ${base}/sitemap.xml
`;
}
var init_robots = __esm({
  "src/site-engine/seo/robots.ts"() {
    "use strict";
  }
});

// src/site-engine/seo/manifest.ts
function generateManifest(sheet2, spec) {
  const name = sheet2.BUSINESS_NAME || "Site";
  return JSON.stringify(
    {
      name,
      short_name: name.slice(0, 12),
      description: sheet2.TAGLINE || spec.metaDescription,
      lang: spec.lang,
      dir: spec.dir,
      start_url: "/",
      display: "standalone",
      background_color: spec.palette.neutralBg,
      theme_color: spec.palette.primary,
      icons: [{ src: "favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }]
    },
    null,
    2
  );
}
var init_manifest = __esm({
  "src/site-engine/seo/manifest.ts"() {
    "use strict";
  }
});

// src/site-engine/images/favicon-gen.ts
function safeHex(color, fallback = "#111827") {
  const v = String(color ?? "").trim();
  return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
}
function brandInitials(name) {
  const cleaned = String(name ?? "").trim().split(/\s+/).map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);
  if (cleaned.length === 0) return "G";
  if (cleaned.length === 1) return (cleaned[0].slice(0, 2) || "G").toUpperCase();
  return (cleaned[0][0] + cleaned[1][0]).toUpperCase();
}
function generateFavicon(businessName, primary) {
  const initials2 = escapeHtml(brandInitials(businessName));
  const fill = safeHex(primary);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="${initials2}">
<rect width="64" height="64" rx="14" fill="${fill}"/>
<text x="32" y="41" text-anchor="middle" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="26" font-weight="700" fill="#ffffff">${initials2}</text>
</svg>
`;
}
var init_favicon_gen = __esm({
  "src/site-engine/images/favicon-gen.ts"() {
    "use strict";
    init_escape();
  }
});

// src/site-engine/images/og-image-gen.ts
function clip(value, max) {
  const v = String(value ?? "").trim();
  return v.length > max ? `${v.slice(0, max - 1).trimEnd()}\u2026` : v;
}
function generateOgImage(sheet2, spec) {
  const primary = safeHex(spec.palette.primary, "#111827");
  const accent = safeHex(spec.palette.accent, "#ff7a1a");
  const name = escapeHtml(clip(sheet2.BUSINESS_NAME, 34) || "Site");
  const tagline = escapeHtml(clip(sheet2.TAGLINE || sheet2.DESCRIPTION || spec.metaDescription, 68));
  const city = escapeHtml(clip(sheet2.CITY, 40));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${name}">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${primary}"/><stop offset="1" stop-color="${accent}"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<circle cx="1060" cy="90" r="240" fill="#ffffff" opacity="0.08"/>
<circle cx="1040" cy="560" r="180" fill="#ffffff" opacity="0.06"/>
<text x="80" y="250" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="62" font-weight="800" fill="#ffffff">${name}</text>
<text x="82" y="320" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="30" fill="#ffffff" opacity="0.86">${tagline}</text>
${city ? `<text x="82" y="540" font-family="system-ui,-apple-system,'Segoe UI',sans-serif" font-size="26" font-weight="600" fill="#ffffff" opacity="0.8">${city}</text>` : ""}
</svg>
`;
}
var init_og_image_gen = __esm({
  "src/site-engine/images/og-image-gen.ts"() {
    "use strict";
    init_escape();
    init_favicon_gen();
  }
});

// src/site-engine/render.ts
function resolveBaseUrl(sheet2) {
  for (const key of ["DOMAIN", "SITE_URL", "DEPLOY_URL"]) {
    const v = sheet2[key];
    if (v && /^https?:\/\//i.test(v)) return v.replace(/\/+$/, "");
  }
  const slug = (sheet2.SLUG ?? "").trim();
  return slug ? `https://${slug}.gosite.digital` : "";
}
function renderFullSite(spec, sheet2) {
  const themed = applyDesignToSpec(spec);
  const baseUrl = resolveBaseUrl(sheet2);
  const themeCSS = generateThemeCSS(themed.palette, themed.fontPairing, themed.borderRadius);
  const guideCSS = styleGuideCSS(themed);
  const allCSS = `${BASE_CSS}
${themeCSS}
${COMPONENTS_CSS}
${guideCSS}`;
  const bundle = {};
  bundle["index.html"] = renderHomePage(themed, sheet2, allCSS, baseUrl);
  for (const sp of themed.servicePages) {
    bundle[`services/${sp.slug}.html`] = renderServiceDetailPage(sp, themed, sheet2, allCSS, baseUrl);
  }
  bundle["about.html"] = renderAboutPage(themed.aboutPage, themed, sheet2, allCSS, baseUrl);
  bundle["privacy.html"] = renderPrivacyPage(themed.privacyPage, themed, sheet2, allCSS, baseUrl);
  bundle["terms.html"] = renderTermsPage(themed.termsPage, themed, sheet2, allCSS, baseUrl);
  bundle["404.html"] = render404Page(themed, sheet2, allCSS, baseUrl);
  const pages = ["", "about", "privacy", "terms", ...themed.servicePages.map((s) => `services/${s.slug}`)];
  bundle["sitemap.xml"] = generateSitemap(baseUrl, pages);
  bundle["robots.txt"] = generateRobots(baseUrl);
  bundle["site.webmanifest"] = generateManifest(sheet2, themed);
  bundle["favicon.svg"] = generateFavicon(sheet2.BUSINESS_NAME, themed.palette.primary);
  bundle["og-image.svg"] = generateOgImage(sheet2, themed);
  bundle["vercel.json"] = JSON.stringify({ cleanUrls: true }, null, 2);
  return bundle;
}
var init_render = __esm({
  "src/site-engine/render.ts"() {
    "use strict";
    init_generate_theme();
    init_base();
    init_components();
    init_style_guides();
    init_home();
    init_service_detail();
    init_about();
    init_privacy();
    init_terms();
    init_not_found();
    init_sitemap();
    init_robots();
    init_manifest();
    init_favicon_gen();
    init_og_image_gen();
  }
});

// src/lib/niches.ts
function findNiche(businessType) {
  const t = businessType.toLowerCase();
  for (const n of NICHES) {
    if (n.match.some((m) => t.includes(m))) return n;
  }
  return DEFAULT_NICHE;
}
var NICHES, DEFAULT_NICHE;
var init_niches = __esm({
  "src/lib/niches.ts"() {
    "use strict";
    NICHES = [
      {
        match: ["barber", "barbier", "coiffeur", "salon", "coiffure", "hair"],
        label: "Barbershop / Salon",
        labelEn: "Barbershop / Salon",
        schemaType: "HairSalon",
        primary: "#1C1C2E",
        accent: "#C9A96E",
        neutralBg: "#F8F5EF",
        style: "urban",
        displayFont: "Fraunces",
        heroImage: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1781455793310-8427c96454c7?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "scissors",
        taglineTemplates: ["L'art de la coupe, la pr\xE9cision en plus", "Votre style, notre signature", "La coupe parfaite, \xE0 chaque visite"],
        trustBadges: ["Barbiers certifi\xE9s", "Sans rendez-vous possible", "Produits premium"],
        services: [
          { icon: "scissors", title: "Coupe Signature", desc: "Coupe sur-mesure apr\xE8s diagnostic de votre morphologie et texture. Coiffage et conseils entretien inclus, 45 min chrono." },
          { icon: "sparkles", title: "D\xE9grad\xE9 Pr\xE9cision", desc: "Fondu am\xE9ricain ou d\xE9grad\xE9 progressif ex\xE9cut\xE9 \xE0 la tondeuse et aux ciseaux, contours nets garantis 3 semaines." },
          { icon: "feather", title: "Taille de Barbe", desc: "Sculptage de la barbe \xE0 la lame, serviette chaude et huile de soin pour une finition nette et une peau apais\xE9e." },
          { icon: "droplets", title: "Rasage Traditionnel", desc: "Rasage \xE0 l'ancienne au coupe-chou, double passage et baume r\xE9parateur. Le rituel complet en 30 minutes." },
          { icon: "palette", title: "Coloration Homme", desc: "Camouflage des cheveux blancs ou coloration franche avec produits sans ammoniaque, r\xE9sultat naturel imm\xE9diat." },
          { icon: "baby", title: "Coupe Enfant", desc: "Une approche patiente et ludique pour les moins de 12 ans, avec finition soign\xE9e et sans stress." }
        ],
        gallery: [
          { icon: "scissors", title: "Skin Fade Net", desc: "Fondu haute pr\xE9cision, contours parfaits", tag: "D\xE9grad\xE9" },
          { icon: "feather", title: "Barbe Sculpt\xE9e", desc: "Ligne de joues nette \xE0 la lame", tag: "Barbe" },
          { icon: "sparkles", title: "Coupe Textur\xE9e", desc: "Volume ma\xEEtris\xE9, coiffage mat", tag: "Coupe" },
          { icon: "droplets", title: "Rasage Royal", desc: "Serviette chaude + coupe-chou", tag: "Rasage" },
          { icon: "palette", title: "Camouflage Gris", desc: "Coloration discr\xE8te, rendu naturel", tag: "Couleur" },
          { icon: "baby", title: "Premi\xE8re Coupe", desc: "Enfants accueillis avec patience", tag: "Enfant" }
        ],
        process: [
          { title: "Accueil & diagnostic", desc: "On \xE9coute votre projet, on analyse votre chevelure et votre morphologie." },
          { title: "Coupe & finitions", desc: "Ex\xE9cution pr\xE9cise, contours \xE0 la lame, v\xE9rification sous tous les angles." },
          { title: "Coiffage & conseils", desc: "Produits adapt\xE9s pos\xE9s devant vous et gestes expliqu\xE9s pour reproduire le style chez vous." },
          { title: "Suivi fid\xE9lit\xE9", desc: "Retouche contours offerte sous 10 jours sur les coupes signature." }
        ],
        faq: [
          { q: "Faut-il prendre rendez-vous ?", a: "Le salon fonctionne avec et sans rendez-vous. Les cr\xE9neaux r\xE9serv\xE9s sont prioritaires, mais des places walk-in sont gard\xE9es chaque jour." },
          { q: "Combien de temps pour une coupe + barbe ?", a: "Comptez 60 \xE0 75 minutes pour le combo coupe signature et taille de barbe. La coupe seule prend environ 45 minutes." },
          { q: "Quels moyens de paiement acceptez-vous ?", a: "Esp\xE8ces et cartes bancaires sont accept\xE9es au comptoir. Le paiement mobile est \xE9galement possible." },
          { q: "Faites-vous les d\xE9grad\xE9s sur cheveux boucl\xE9s ?", a: "Oui, l'\xE9quipe ma\xEEtrise les techniques sp\xE9cifiques aux cheveux boucl\xE9s et cr\xE9pus, avec tondeuse \xE0 peigne adapt\xE9 et finition aux ciseaux." },
          { q: "Proposez-vous des produits \xE0 la vente ?", a: "Une s\xE9lection de cires, huiles \xE0 barbe et shampoings test\xE9s par nos barbiers est disponible en salon, avec conseils d'utilisation offerts." },
          { q: "\xC0 quelle fr\xE9quence entretenir un d\xE9grad\xE9 ?", a: "Un d\xE9grad\xE9 reste net environ 2 \xE0 3 semaines. Une retouche express des contours permet de prolonger la coupe sans tout refaire." }
        ],
        guarantees: [
          { icon: "shield-check", title: "Satisfait ou retouch\xE9", desc: "Un d\xE9tail ne vous pla\xEEt pas ? Retouche offerte sous 72h, sans discussion." },
          { icon: "timer", title: "Ponctualit\xE9", desc: "Votre rendez-vous commence \xE0 l'heure promise, sinon le caf\xE9 est offert." },
          { icon: "sparkles", title: "Hygi\xE8ne irr\xE9prochable", desc: "Lames et peignes d\xE9sinfect\xE9s devant vous, serviettes \xE0 usage unique." },
          { icon: "award", title: "Barbiers certifi\xE9s", desc: "Chaque membre de l'\xE9quipe a au minimum 5 ans de salon." }
        ],
        testimonialServices: ["d\xE9grad\xE9", "taille de barbe", "rasage traditionnel", "coupe signature"],
        servicesEn: [
          { icon: "scissors", title: "Signature Cut", desc: "Custom cut after a full head-shape and texture diagnosis. Styling and maintenance tips included \u2014 done in 45 minutes." },
          { icon: "sparkles", title: "Precision Fade", desc: "Skin fade or tapered blend executed with clippers and shears, with crisp edges that hold for 3 weeks." },
          { icon: "feather", title: "Beard Sculpting", desc: "Straight-razor beard shaping, hot towel finish and conditioning oil for a clean line and soothed skin." },
          { icon: "droplets", title: "Traditional Shave", desc: "Old-school straight-razor shave, double pass with a restorative balm. The full ritual in 30 minutes." },
          { icon: "palette", title: "Gray Blending", desc: "Discreet gray camouflage or full color with ammonia-free products for an instantly natural look." },
          { icon: "baby", title: "Kids Cuts", desc: "A patient, playful approach for kids under 12 \u2014 careful finish, zero stress." }
        ],
        faqEn: [
          { q: "Do I need an appointment?", a: "The shop works both ways. Booked slots get priority, but walk-in chairs are kept open every day." },
          { q: "How long does a cut + beard take?", a: "Plan 60 to 75 minutes for the signature cut and beard combo. A cut alone takes about 45 minutes." },
          { q: "What payment methods do you accept?", a: "Cash and all major cards are accepted at the counter, plus contactless and mobile payment." },
          { q: "Do you fade curly or coily hair?", a: "Yes \u2014 the barbers work with curly and coily textures every day, using clipper-over-comb techniques and scissor finishes." },
          { q: "Do you sell products?", a: "A curated line of clays, beard oils and shampoos \u2014 all tested by our barbers \u2014 is available at the front, with usage tips included." },
          { q: "How often should I refresh a fade?", a: "A fade stays sharp for about 2 to 3 weeks. A quick edge-up extends the cut without starting over." }
        ]
      },
      {
        match: ["restaurant", "resto", "pizzeria", "brasserie", "bistrot", "traiteur"],
        label: "Restaurant",
        labelEn: "Restaurant",
        schemaType: "Restaurant",
        primary: "#1E0E05",
        accent: "#D4622A",
        neutralBg: "#FDF4ED",
        style: "warm",
        displayFont: "DM Serif Display",
        heroImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "utensils",
        taglineTemplates: ["Une cuisine sinc\xE8re, des produits du march\xE9", "La table o\xF9 l'on revient", "Fait maison, du march\xE9 \xE0 l'assiette"],
        trustBadges: ["Fait maison", "Produits du march\xE9", "Terrasse en saison"],
        services: [
          { icon: "utensils", title: "Cuisine du March\xE9", desc: "Une carte courte qui suit l'arrivage du matin : chaque plat part d'un produit frais choisi le jour m\xEAme." },
          { icon: "flame", title: "Grillades au Feu de Bois", desc: "Viandes matur\xE9es cuites \xE0 la braise pour un go\xFBt fum\xE9 authentique, cuisson \xE0 la minute devant la salle." },
          { icon: "leaf", title: "Plats V\xE9g\xE9tariens", desc: "Des assiettes v\xE9g\xE9tales construites comme des plats \xE0 part enti\xE8re, pas des accompagnements d\xE9guis\xE9s." },
          { icon: "cake-slice", title: "Desserts Maison", desc: "P\xE2tisseries pr\xE9par\xE9es chaque matin par notre chef : tartes, cr\xE8mes et douceurs selon la saison." },
          { icon: "wine", title: "S\xE9lection du Caveau", desc: "Vins de vignerons ind\xE9pendants choisis en direct, avec accord conseill\xE9 pour chaque plat signature." },
          { icon: "users", title: "Privatisation & Groupes", desc: "Salon privatif jusqu'\xE0 20 personnes pour vos repas d'affaires et \xE9v\xE9nements de famille, menu sur-mesure." }
        ],
        gallery: [
          { icon: "flame", title: "C\xF4te de B\u0153uf Braise", desc: "Matur\xE9e 30 jours, cuisson feu de bois", tag: "Grill" },
          { icon: "utensils", title: "Plat du March\xE9", desc: "Selon l'arrivage du jour", tag: "Du jour" },
          { icon: "cake-slice", title: "Tarte Saison", desc: "P\xE2tisserie maison du matin", tag: "Dessert" },
          { icon: "leaf", title: "Assiette V\xE9g\xE9tale", desc: "Cr\xE9ation v\xE9g\xE9tarienne signature", tag: "Veggie" },
          { icon: "wine", title: "Accord Vigneron", desc: "S\xE9lection du caveau", tag: "Cave" },
          { icon: "users", title: "Table Priv\xE9e", desc: "Salon jusqu'\xE0 20 couverts", tag: "Groupe" }
        ],
        process: [
          { title: "March\xE9 du matin", desc: "Le chef choisit chaque jour les produits directement aupr\xE8s des producteurs locaux." },
          { title: "Mise en place", desc: "Tout est pr\xE9par\xE9 sur place : fonds, sauces et p\xE2tes sont faits maison." },
          { title: "Service \xE0 la minute", desc: "Les cuissons partent \xE0 la commande pour que chaque assiette arrive \xE0 la bonne temp\xE9rature." },
          { title: "Le dernier mot", desc: "L'\xE9quipe passe en salle : vos retours du jour \xE9crivent la carte de demain." }
        ],
        faq: [
          { q: "Faut-il r\xE9server ?", a: "La r\xE9servation est conseill\xE9e le week-end et recommand\xE9e pour les groupes. En semaine, des tables sans r\xE9servation sont toujours disponibles." },
          { q: "Proposez-vous des options v\xE9g\xE9tariennes ou sans gluten ?", a: "Oui, plusieurs plats v\xE9g\xE9tariens sont au menu en permanence et la cuisine adapte la plupart des assiettes sans gluten sur demande." },
          { q: "Peut-on privatiser le restaurant ?", a: "Un salon privatif accueille jusqu'\xE0 20 personnes. Contactez-nous pour un menu de groupe et une date." },
          { q: "Y a-t-il une terrasse ?", a: "La terrasse ouvre d\xE8s les beaux jours, \xE0 l'ombre l'\xE9t\xE9. Les tables en terrasse ne se r\xE9servent pas, premier arriv\xE9 premier servi." },
          { q: "Acceptez-vous les tickets restaurant ?", a: "Oui, les titres restaurant classiques et d\xE9mat\xE9rialis\xE9s sont accept\xE9s le midi, ainsi que les cartes bancaires." },
          { q: "Faites-vous la vente \xE0 emporter ?", a: "Toute la carte est disponible \xE0 emporter. Passez commande par t\xE9l\xE9phone et votre repas est pr\xEAt en 20 minutes." }
        ],
        guarantees: [
          { icon: "leaf", title: "March\xE9 du matin", desc: "Une cuisine qui privil\xE9gie les produits frais, au gr\xE9 des saisons et des arrivages." },
          { icon: "timer", title: "Service soign\xE9", desc: "Une \xE9quipe en salle, attentionn\xE9e du premier verre au dernier dessert." },
          { icon: "heart-handshake", title: "Fait maison", desc: "Sauces, fonds et desserts pr\xE9par\xE9s sur place, chaque jour." },
          { icon: "smile", title: "Flexibilit\xE9 carte", desc: "Allergies ou r\xE9gime particulier ? La cuisine s'adapte, signalez-le simplement." }
        ],
        testimonialServices: ["grillade au feu de bois", "plat du march\xE9", "dessert maison", "repas de groupe"],
        servicesEn: [
          { icon: "utensils", title: "Market-Driven Kitchen", desc: "A short menu that follows the morning's produce: every dish starts with something fresh picked that same day." },
          { icon: "flame", title: "Wood-Fired Grill", desc: "Aged meats cooked over live embers for a genuine smoky flavor, seared to the minute in front of the room." },
          { icon: "leaf", title: "Vegetarian Plates", desc: "Vegetable plates built as full dishes in their own right \u2014 not sides dressed up." },
          { icon: "cake-slice", title: "House-Made Desserts", desc: "Pastries prepared every morning by our chef: seasonal tarts, creams and treats." },
          { icon: "wine", title: "Cellar Selection", desc: "Wines from independent growers bought direct, with a pairing suggested for every signature plate." },
          { icon: "users", title: "Private Events & Groups", desc: "A private room for up to 20 guests \u2014 business dinners and family events with a custom menu." }
        ],
        faqEn: [
          { q: "Do I need a reservation?", a: "Reservations are recommended on weekends and required for groups. On weekdays, walk-in tables are always kept available." },
          { q: "Do you have vegetarian or gluten-free options?", a: "Yes \u2014 several vegetarian dishes are on the menu permanently, and most plates can be adapted gluten-free on request." },
          { q: "Can I book the restaurant for a private event?", a: "Our private room seats up to 20 guests. Call us to arrange a group menu and a date." },
          { q: "Is there outdoor seating?", a: "The patio opens on warm days, shaded in summer. Patio tables are first come, first served \u2014 no reservations." },
          { q: "What payment methods do you accept?", a: "All major cards and contactless payment are accepted at the table." },
          { q: "Do you offer takeout?", a: "The full menu is available to go. Call ahead and your order is ready in about 20 minutes." }
        ]
      },
      {
        match: ["plombier", "plumber", "plomberie", "chauffage", "hvac"],
        label: "Plombier / Chauffage",
        labelEn: "Plumbing / Heating",
        schemaType: "Plumber",
        primary: "#0B2545",
        accent: "#FF6B35",
        neutralBg: "#F0F4F8",
        style: "bold",
        displayFont: "Bebas Neue",
        heroImage: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "wrench",
        taglineTemplates: ["D\xE9pannage rapide, devis clair", "Votre urgence, notre m\xE9tier", "Des tuyaux d'acier, une parole d'homme"],
        trustBadges: ["Interventions rapides", "Devis gratuit", "Artisan certifi\xE9"],
        services: [
          { icon: "siren", title: "Urgence Fuite d'Eau", desc: "Localisation de fuite par cam\xE9ra thermique et r\xE9paration. Intervention en urgence, 7j/7." },
          { icon: "pipette", title: "D\xE9bouchage Canalisation", desc: "Furet \xE9lectrique et hydrocurage haute pression pour \xE9vacuer les bouchons tenaces sans casser vos canalisations." },
          { icon: "flame", title: "Chauffe-Eau & Ballon", desc: "Installation et d\xE9pannage de chauffe-eau \xE9lectriques et gaz. Remplacement le jour m\xEAme en cas de panne totale." },
          { icon: "bath", title: "R\xE9novation Salle de Bain", desc: "De la robinetterie \xE0 la douche italienne compl\xE8te : plomberie, carrelage et \xE9tanch\xE9it\xE9 par un artisan certifi\xE9." },
          { icon: "gauge", title: "Recherche de Fuite", desc: "D\xE9tection non destructive par gaz traceur et endoscopie : on trouve la fuite sans casser les murs." },
          { icon: "thermometer-sun", title: "Entretien Chaudi\xE8re", desc: "Visite annuelle compl\xE8te avec nettoyage, r\xE9glage combustion et attestation pour votre assurance habitation." }
        ],
        gallery: [
          { icon: "siren", title: "Fuite Colmat\xE9e", desc: "Urgence r\xE9solue en 1h20", tag: "Urgence" },
          { icon: "bath", title: "Douche Italienne", desc: "R\xE9novation compl\xE8te 5 jours", tag: "R\xE9no" },
          { icon: "flame", title: "Ballon Remplac\xE9", desc: "Pose le jour m\xEAme", tag: "Chauffe-eau" },
          { icon: "pipette", title: "Colonne D\xE9bouch\xE9e", desc: "Hydrocurage haute pression", tag: "D\xE9bouchage" },
          { icon: "gauge", title: "Fuite Introuvable", desc: "D\xE9tect\xE9e par cam\xE9ra thermique", tag: "Diagnostic" },
          { icon: "thermometer-sun", title: "Chaudi\xE8re R\xE9vis\xE9e", desc: "Attestation annuelle fournie", tag: "Entretien" }
        ],
        process: [
          { title: "Diagnostic au t\xE9l\xE9phone", desc: "D\xE9crivez la panne, on \xE9value l'urgence et on annonce une fourchette de prix avant de partir." },
          { title: "Intervention rapide", desc: "Camion \xE9quip\xE9 de plus de 300 r\xE9f\xE9rences : la plupart des r\xE9parations se terminent d\xE8s la premi\xE8re visite." },
          { title: "Devis avant travaux", desc: "Aucun travail ne d\xE9marre sans votre accord sur le montant annonc\xE9." },
          { title: "Suivi apr\xE8s travaux", desc: "Facture d\xE9taill\xE9e et suivi apr\xE8s chaque intervention, pour v\xE9rifier que tout tient." }
        ],
        faq: [
          { q: "Intervenez-vous vraiment en urgence ?", a: "Oui, 7j/7 et jours f\xE9ri\xE9s compris. Les urgences fuites et pannes de chauffe-eau sont prises en charge en priorit\xE9, dans les meilleurs d\xE9lais." },
          { q: "Combien co\xFBte un d\xE9placement ?", a: "Le d\xE9placement et le diagnostic sont factur\xE9s \xE0 prix fixe et annonc\xE9s au t\xE9l\xE9phone. Si vous acceptez le devis de r\xE9paration, ils sont souvent d\xE9duits." },
          { q: "Le devis est-il payant ?", a: "Non, le devis est gratuit et sans engagement. Il est \xE9tabli sur place ou par photo pour les petits travaux." },
          { q: "R\xE9parez-vous ou remplacez-vous le chauffe-eau ?", a: "On r\xE9pare tant que c'est viable. Si la cuve est perc\xE9e ou l'appareil a plus de 12 ans, le remplacement est conseill\xE9 et r\xE9alis\xE9 le jour m\xEAme." },
          { q: "Garantissez-vous vos r\xE9parations ?", a: "Les conditions applicables \xE0 chaque intervention sont d\xE9taill\xE9es sur le devis, en toute transparence, avant de d\xE9marrer." },
          { q: "Acceptez-vous les dossiers d'assurance ?", a: "Oui, nous fournissons le rapport d'intervention et les photos n\xE9cessaires pour votre d\xE9g\xE2t des eaux." }
        ],
        guarantees: [
          { icon: "timer", title: "R\xE9activit\xE9", desc: "Urgences trait\xE9es en priorit\xE9, prise en charge rapide au t\xE9l\xE9phone comme sur place." },
          { icon: "shield-check", title: "Travail soign\xE9", desc: "R\xE9parations durables, mat\xE9riel professionnel et finitions v\xE9rifi\xE9es." },
          { icon: "file-check", title: "Devis transparent", desc: "Prix annonc\xE9 avant travaux, aucun suppl\xE9ment surprise sur la facture." },
          { icon: "badge-check", title: "Artisan certifi\xE9", desc: "Assurance professionnelle et certifications \xE0 jour, justificatifs sur demande." }
        ],
        testimonialServices: ["fuite d'eau urgente", "remplacement de chauffe-eau", "d\xE9bouchage", "r\xE9novation de douche"],
        servicesEn: [
          { icon: "siren", title: "Emergency Leak Repair", desc: "Thermal-camera leak detection and same-day repair. Emergency service available 7 days a week." },
          { icon: "pipette", title: "Drain & Sewer Cleaning", desc: "Electric auger and high-pressure hydro jetting to clear stubborn clogs without damaging your pipes." },
          { icon: "flame", title: "Water Heater Service", desc: "Electric and gas water heater installation and repair. Full replacement the same day on total failure." },
          { icon: "bath", title: "Bathroom Remodeling", desc: "From fixtures to a complete walk-in shower: plumbing, tile and waterproofing by a licensed pro." },
          { icon: "gauge", title: "Leak Detection", desc: "Non-destructive detection with tracer gas and borescope: we find the leak without opening walls." },
          { icon: "thermometer-sun", title: "Annual Boiler Tune-Up", desc: "Complete yearly service with cleaning, combustion adjustment and the report your home insurance wants." }
        ],
        faqEn: [
          { q: "Do you really handle emergencies?", a: "Yes \u2014 7 days a week, holidays included. Active leaks and water heater failures are prioritized and handled as fast as we can arrive." },
          { q: "Is there a service call fee?", a: "The trip and diagnosis are charged at a flat rate announced on the phone. If you approve the repair quote, it's usually credited back." },
          { q: "Is the estimate free?", a: "Yes. Estimates are free with no obligation \u2014 given on site, or from photos for small jobs." },
          { q: "Repair or replace my water heater?", a: "We repair as long as it's viable. If the tank is leaking or the unit is 12+ years old, same-day replacement is usually the smart move." },
          { q: "Do you stand behind your work?", a: "Warranty terms for each job are written on your estimate in plain language before any work starts." },
          { q: "Do you handle insurance claims?", a: "Yes \u2014 we provide the work report and the photos your water-damage claim needs." }
        ]
      },
      {
        match: ["dentiste", "dentist", "dentaire", "dental"],
        label: "Dentiste / M\xE9dical",
        labelEn: "Dental / Medical",
        schemaType: "Dentist",
        primary: "#103A5E",
        accent: "#2DBE8F",
        neutralBg: "#F4FAFF",
        style: "minimal",
        displayFont: "Syne",
        heroImage: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "stethoscope",
        taglineTemplates: ["Un sourire sain commence ici", "La dentisterie douce et moderne", "Votre sourire m\xE9rite des experts"],
        trustBadges: ["Approche douce", "\xC9quipement derni\xE8re g\xE9n\xE9ration", "Urgences accept\xE9es"],
        services: [
          { icon: "scan-line", title: "Bilan & D\xE9tartrage", desc: "Examen complet avec radio panoramique, d\xE9tartrage ultrasonique doux et plan de traitement clair et chiffr\xE9." },
          { icon: "sparkles", title: "Blanchiment Dentaire", desc: "\xC9claircissement professionnel avec goutti\xE8res sur-mesure : jusqu'\xE0 6 teintes gagn\xE9es en deux s\xE9ances." },
          { icon: "circle-plus", title: "Implants Dentaires", desc: "Remplacement de dents manquantes par implants titane, guidage 3D pour une pose pr\xE9cise et une cicatrisation rapide." },
          { icon: "baby", title: "P\xE9dodontie", desc: "Suivi des enfants d\xE8s 3 ans : scellement des sillons, fluor et p\xE9dagogie pour des visites sans appr\xE9hension." },
          { icon: "align-center", title: "Orthodontie Invisible", desc: "Aligneurs transparents pour adultes et adolescents, avec simulation 3D du r\xE9sultat avant de commencer." },
          { icon: "siren", title: "Urgence Dentaire", desc: "Rage de dent, abc\xE8s, dent cass\xE9e : cr\xE9neaux d'urgence r\xE9serv\xE9s chaque jour, appelez d\xE8s l'ouverture." }
        ],
        gallery: [
          { icon: "sparkles", title: "Blanchiment +5 Teintes", desc: "Deux s\xE9ances, r\xE9sultat naturel", tag: "Esth\xE9tique" },
          { icon: "circle-plus", title: "Implant Guid\xE9 3D", desc: "Pose pr\xE9cise, cicatrisation rapide", tag: "Implant" },
          { icon: "align-center", title: "Aligneurs 8 Mois", desc: "Sourire r\xE9align\xE9 sans bagues", tag: "Orthodontie" },
          { icon: "scan-line", title: "Bilan Complet", desc: "Panoramique + plan chiffr\xE9", tag: "Pr\xE9vention" },
          { icon: "baby", title: "Premi\xE8re Visite", desc: "Enfants accueillis d\xE8s 3 ans", tag: "Enfant" },
          { icon: "siren", title: "Urgence Trait\xE9e", desc: "Rage de dent soulag\xE9e le jour m\xEAme", tag: "Urgence" }
        ],
        process: [
          { title: "Accueil & bilan", desc: "Premier rendez-vous consacr\xE9 \xE0 l'\xE9coute, \xE0 l'examen clinique et aux radios n\xE9cessaires." },
          { title: "Plan de traitement", desc: "Chaque option est expliqu\xE9e avec son devis : vous d\xE9cidez en connaissance de cause." },
          { title: "Soins sans douleur", desc: "Anesth\xE9sie adapt\xE9e et gestes doux, avec pauses \xE0 la demande pendant le soin." },
          { title: "Suivi personnalis\xE9", desc: "Rappels de contr\xF4le automatiques et consignes d'hygi\xE8ne adapt\xE9es \xE0 votre situation." }
        ],
        faq: [
          { q: "Comment obtenir un rendez-vous rapidement ?", a: "T\xE9l\xE9phonez d\xE8s l'ouverture pour un cr\xE9neau du jour. Les urgences (douleur, abc\xE8s) sont vues en priorit\xE9." },
          { q: "Le blanchiment ab\xEEme-t-il l'\xE9mail ?", a: "Non, le protocole professionnel utilise des concentrations ma\xEEtris\xE9es et un suivi. Une sensibilit\xE9 passag\xE8re de 24 \xE0 48h est possible." },
          { q: "Acceptez-vous les nouveaux patients ?", a: "Oui, le cabinet accueille de nouveaux patients adultes et enfants. Le premier bilan permet d'\xE9tablir votre dossier complet." },
          { q: "Proposez-vous des facilit\xE9s de paiement ?", a: "Pour les traitements importants (implants, orthodontie), un \xE9chelonnement sans frais est possible. Le devis d\xE9taille tout." },
          { q: "Que faire en cas de rage de dent le week-end ?", a: "Appelez le cabinet d\xE8s l'ouverture : des cr\xE9neaux d'urgence sont gard\xE9s chaque jour, y compris le samedi." },
          { q: "\xC0 quel \xE2ge emmener mon enfant la premi\xE8re fois ?", a: "D\xE8s 3 ans pour une visite ludique de d\xE9couverte. Les soins pr\xE9ventifs (scellement) commencent vers 6 ans." }
        ],
        guarantees: [
          { icon: "heart-pulse", title: "Approche douce", desc: "Protocoles d'anesth\xE9sie modernes et gestes doux, m\xEAme pour les plus anxieux." },
          { icon: "file-check", title: "Devis d\xE9taill\xE9", desc: "Chaque traitement est chiffr\xE9 avant de commencer, sans surprise." },
          { icon: "scan-line", title: "Imagerie 3D", desc: "Radiologie num\xE9rique basse dose et guidage 3D pour la pr\xE9cision des actes." },
          { icon: "siren", title: "Urgences quotidiennes", desc: "Des cr\xE9neaux r\xE9serv\xE9s chaque jour pour soulager la douleur sans attendre." }
        ],
        testimonialServices: ["blanchiment", "implant", "d\xE9tartrage", "urgence dentaire"],
        servicesEn: [
          { icon: "scan-line", title: "Exam & Cleaning", desc: "Full check-up with panoramic X-ray, gentle ultrasonic scaling and a clear, itemized treatment plan." },
          { icon: "sparkles", title: "Teeth Whitening", desc: "Professional brightening with custom trays: up to 6 shades lighter in two sessions." },
          { icon: "circle-plus", title: "Dental Implants", desc: "Titanium implants with 3D-guided placement for precise positioning and fast healing." },
          { icon: "baby", title: "Pediatric Dentistry", desc: "Care for kids from age 3: sealants, fluoride and a friendly approach that removes the fear." },
          { icon: "align-center", title: "Invisible Orthodontics", desc: "Clear aligners for teens and adults, with a 3D simulation of your result before you commit." },
          { icon: "siren", title: "Emergency Care", desc: "Toothache, abscess, broken tooth: emergency slots are held every day \u2014 call as soon as we open." }
        ],
        faqEn: [
          { q: "How do I get seen quickly?", a: "Call as soon as we open for a same-day slot. Emergencies (pain, abscess) are always seen first." },
          { q: "Does whitening damage enamel?", a: "No \u2014 the professional protocol uses controlled concentrations with follow-up. Mild sensitivity for 24-48 hours is possible." },
          { q: "Are you accepting new patients?", a: "Yes, the practice welcomes new adult and child patients. Your first exam sets up your complete record." },
          { q: "Do you offer payment plans?", a: "For major treatments (implants, orthodontics), interest-free installments are available. Your quote details everything." },
          { q: "What about a weekend toothache?", a: "Call the office as soon as it opens: emergency slots are held daily, Saturdays included." },
          { q: "When should my child first visit?", a: "At age 3 for a playful discovery visit. Preventive care like sealants starts around age 6." }
        ]
      },
      {
        match: ["gym", "fitness", "salle de sport", "musculation", "crossfit", "sport"],
        label: "Gym / Fitness",
        labelEn: "Gym / Fitness",
        schemaType: "ExerciseGym",
        primary: "#0A0A0A",
        accent: "#E53935",
        neutralBg: "#F2F2F2",
        style: "bold",
        displayFont: "Bebas Neue",
        heroImage: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "dumbbell",
        taglineTemplates: ["Forgez votre force, chaque jour", "Ici on ne parle pas, on s'entra\xEEne", "Votre objectif, notre programme"],
        trustBadges: ["Coachs dipl\xF4m\xE9s", "\xC9quipement complet", "Formules flexibles"],
        services: [
          { icon: "dumbbell", title: "Musculation Guid\xE9e", desc: "Plateaux libres, machines \xE0 convergences et racks complets. Programme de d\xE9marrage offert \xE0 l'inscription." },
          { icon: "zap", title: "Cours Collectifs", desc: "HIIT, spinning, boxe-fit et mobility : 30 cours par semaine encadr\xE9s par des coachs dipl\xF4m\xE9s d'\xC9tat." },
          { icon: "activity", title: "Coaching Personnel", desc: "Bilan initial, programme sur-mesure et suivi mensuel avec mensurations pour des progr\xE8s mesurables." },
          { icon: "salad", title: "Plan Nutrition", desc: "Plans alimentaires adapt\xE9s \xE0 l'objectif (masse, s\xE8che, sant\xE9) avec ajustements \xE0 chaque bilan." },
          { icon: "heart-pulse", title: "Remise en Forme", desc: "Reprise douce post-blessure ou apr\xE8s une longue pause : renforcement progressif et mobilit\xE9 d'abord." },
          { icon: "users", title: "Small Group Training", desc: "Mini-groupes de 6 personnes maximum : l'\xE9nergie du collectif avec l'attention d'un coaching priv\xE9." }
        ],
        gallery: [
          { icon: "dumbbell", title: "Plateau Libre", desc: "Racks, barres olympiques, disques", tag: "Muscu" },
          { icon: "zap", title: "HIIT 45 Min", desc: "Br\xFBle-graisse haute intensit\xE9", tag: "Cours" },
          { icon: "activity", title: "Bilan Complet", desc: "Mesures + programme offerts", tag: "Coaching" },
          { icon: "heart-pulse", title: "Zone Cardio", desc: "Tapis, rameurs, v\xE9los connect\xE9s", tag: "Cardio" },
          { icon: "salad", title: "Plan Nutrition", desc: "Adapt\xE9 \xE0 votre objectif", tag: "Nutrition" },
          { icon: "users", title: "Small Group", desc: "6 max, esprit d'\xE9quipe", tag: "Collectif" }
        ],
        process: [
          { title: "S\xE9ance d\xE9couverte", desc: "Venez visiter la salle : acc\xE8s guid\xE9 et pr\xE9sentation de chaque zone avec un coach." },
          { title: "Bilan de d\xE9part", desc: "Un coach \xE9value votre condition actuelle et d\xE9finit un objectif r\xE9aliste \xE0 12 semaines." },
          { title: "Programme sur-mesure", desc: "Plan d'entra\xEEnement et de nutrition adapt\xE9s \xE0 votre emploi du temps et votre niveau." },
          { title: "Bilans r\xE9guliers", desc: "Chaque mois on mesure, on ajuste et on relance : vos progr\xE8s se voient en chiffres." }
        ],
        faq: [
          { q: "Puis-je essayer avant de m'abonner ?", a: "Bien s\xFBr : passez voir la salle, l'\xE9quipe vous fait visiter chaque zone et r\xE9pond \xE0 vos questions. Pr\xE9venez simplement de votre venue." },
          { q: "D\xE9butant complet : par o\xF9 commencer ?", a: "Le programme de d\xE9marrage inclus \xE0 l'inscription vous fait d\xE9couvrir chaque zone avec un coach pendant votre premi\xE8re semaine." },
          { q: "Quels sont les horaires d'ouverture ?", a: "La salle ouvre 7j/7, de bonne heure le matin jusqu'en soir\xE9e. Les heures exactes sont affich\xE9es en ligne et \xE0 l'accueil." },
          { q: "Y a-t-il des coachs sur place ?", a: "Des coachs dipl\xF4m\xE9s sont pr\xE9sents aux heures de forte affluence. Le coaching personnel est disponible \xE0 la s\xE9ance ou en pack." },
          { q: "L'abonnement est-il sans engagement ?", a: "Plusieurs formules existent, \xE0 des rythmes diff\xE9rents. Les d\xE9tails et les tarifs sont donn\xE9s \xE0 l'accueil, en toute transparence." },
          { q: "La salle est-elle mixte et adapt\xE9e aux femmes ?", a: "Bien s\xFBr : la salle est mixte, avec des vestiaires s\xE9par\xE9s et des cr\xE9neaux calmes pour s'entra\xEEner sereinement." }
        ],
        guarantees: [
          { icon: "shield-check", title: "S\xE9ance d\xE9couverte", desc: "Visite guid\xE9e de la salle avec un coach, sans engagement." },
          { icon: "trophy", title: "Coachs dipl\xF4m\xE9s", desc: "Cartes professionnelles affich\xE9es \xE0 l'accueil, dipl\xF4mes d'\xC9tat." },
          { icon: "line-chart", title: "Progr\xE8s mesur\xE9s", desc: "Bilans mensuels avec mensurations : vous voyez vos progr\xE8s en noir et blanc." },
          { icon: "users", title: "Communaut\xE9 bienveillante", desc: "Ici on s'encourage, d\xE9butants et confirm\xE9s partagent les m\xEAmes racks." }
        ],
        testimonialServices: ["coaching personnel", "cours de HIIT", "programme de s\xE8che", "remise en forme"],
        servicesEn: [
          { icon: "dumbbell", title: "Guided Strength Training", desc: "Free weights, selectorized machines and full racks. A starter program is included with your membership." },
          { icon: "zap", title: "Group Classes", desc: "HIIT, spin, boxing-fit and mobility: 30 classes a week run by certified coaches." },
          { icon: "activity", title: "Personal Training", desc: "Initial assessment, custom programming and monthly check-ins with measurements for trackable progress." },
          { icon: "salad", title: "Nutrition Plans", desc: "Meal plans matched to your goal (bulk, cut, health) with adjustments at every check-in." },
          { icon: "heart-pulse", title: "Comeback Conditioning", desc: "A gentle return after injury or a long break: progressive strength and mobility first." },
          { icon: "users", title: "Small Group Training", desc: "Mini-groups of 6 max: team energy with the attention of private coaching." }
        ],
        faqEn: [
          { q: "Can I try before I join?", a: "Absolutely \u2014 stop by and a coach will walk you through every zone and answer your questions. Just let us know you're coming." },
          { q: "Complete beginner: where do I start?", a: "The starter program included with your membership walks you through every zone with a coach during your first week." },
          { q: "What are your opening hours?", a: "The gym is open 7 days a week, early morning through late evening. Exact hours are posted online and at the front desk." },
          { q: "Are coaches on the floor?", a: "Certified coaches are on the floor during peak hours. Personal training is available per session or in packages." },
          { q: "Is there a contract lock-in?", a: "Several membership options exist at different rhythms. Details and pricing are given at the front desk, fully transparent." },
          { q: "Is the gym mixed and welcoming for women?", a: "Yes \u2014 the floor is mixed, with separate locker rooms and calmer time slots if you prefer to train quietly." }
        ]
      },
      {
        match: ["spa", "beaut\xE9", "beauty", "esth\xE9tique", "institut", "hammam", "massage"],
        label: "Beauty / Spa",
        labelEn: "Beauty / Spa",
        schemaType: "DaySpa",
        primary: "#2D1B30",
        accent: "#E8A598",
        neutralBg: "#FDF7F4",
        style: "luxury",
        displayFont: "Cormorant Garamond",
        heroImage: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80",
        aboutImage: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920&q=80",
        imagePool: [
          "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1787651344170-c2f81514934d?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1920&q=80&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1920&q=80&auto=format&fit=crop"
        ],
        icon: "flower-2",
        taglineTemplates: ["Le bien-\xEAtre, \xE9lev\xE9 en art", "Un parenth\xE8se rien qu'\xE0 vous", "L'\xE9vasion commence \xE0 la porte"],
        trustBadges: ["Produits naturels", "Esth\xE9ticiennes dipl\xF4m\xE9es", "Cabine duo disponible"],
        services: [
          { icon: "hand", title: "Massage Signature", desc: "Modelage profond aux huiles chaudes, pression ajust\xE9e \xE0 votre tension. 60 ou 90 minutes de d\xE9connexion totale." },
          { icon: "flower-2", title: "Soin Visage Pr\xE9cieux", desc: "Nettoyage, gommage enzymatique, masque et modelage : la peau repart lumineuse, effet bonne mine imm\xE9diat." },
          { icon: "waves", title: "Rituel Hammam", desc: "Vapeur d'eucalyptus, gommage au savon noir et enveloppement : le rituel purifiant complet en 90 minutes." },
          { icon: "sparkles", title: "\xC9pilation Douce", desc: "Cire ti\xE8de hypoallerg\xE9nique et soin apaisant post-\xE9pilation pour une peau nette sans irritation." },
          { icon: "palette", title: "Manucure & Semi-Permanent", desc: "Soin des mains complet et pose longue tenue jusqu'\xE0 3 semaines, finition impeccable garantie." },
          { icon: "heart", title: "Rituel Future Maman", desc: "Massage pr\xE9natal adapt\xE9 et soin visage doux, pens\xE9 pour les femmes enceintes \xE0 partir du 4e mois." }
        ],
        gallery: [
          { icon: "hand", title: "Massage 90 Min", desc: "Huiles chaudes, d\xE9connexion totale", tag: "Massage" },
          { icon: "flower-2", title: "Glow Imm\xE9diat", desc: "Soin visage \xE9clat", tag: "Visage" },
          { icon: "waves", title: "Hammam Royal", desc: "Vapeur + gommage complet", tag: "Rituel" },
          { icon: "palette", title: "Manucure Signature", desc: "Tenue 3 semaines", tag: "Mains" },
          { icon: "sparkles", title: "\xC9pilation Douce", desc: "Cire ti\xE8de hypoallerg\xE9nique", tag: "\xC9pilation" },
          { icon: "heart", title: "Cabine Duo", desc: "Rituel \xE0 deux en parall\xE8le", tag: "Duo" }
        ],
        process: [
          { title: "Accueil & tisane", desc: "On vous installe, on note vos tensions et vos pr\xE9f\xE9rences autour d'une tisane de bienvenue." },
          { title: "Rituel sur-mesure", desc: "Pression, huiles et ambiance ajust\xE9es : chaque soin est calibr\xE9 pour vous, pas pour la moyenne." },
          { title: "Temps de repos", desc: "Apr\xE8s le soin, le salon de repos prolonge la d\xE9tente avant de retourner \xE0 la vraie vie." },
          { title: "Conseil peau", desc: "Vous repartez avec un diagnostic peau et les gestes pour prolonger l'effet du soin \xE0 la maison." }
        ],
        faq: [
          { q: "Faut-il r\xE9server \xE0 l'avance ?", a: "Oui, les soins se font uniquement sur rendez-vous pour garantir une cabine rien qu'\xE0 vous. Le samedi part vite, r\xE9servez en d\xE9but de semaine." },
          { q: "Proposez-vous des soins pour les hommes ?", a: "Bien s\xFBr : massages, soins visage et rituels hammam sont mixtes et adapt\xE9s \xE0 toutes les peaux." },
          { q: "Puis-je offrir un soin ?", a: "Des cartes cadeaux sont disponibles pour tous les soins, valables 12 mois. Elles sont pr\xE9par\xE9es joliment emball\xE9es sur simple appel." },
          { q: "Quels produits utilisez-vous ?", a: "Une gamme naturelle et hypoallerg\xE9nique, choisie pour son efficacit\xE9 et sa tol\xE9rance. Les r\xE9f\xE9rences exactes sont communiqu\xE9es en cabine." },
          { q: "Y a-t-il une cabine pour deux personnes ?", a: "Oui, la cabine duo permet de faire un massage ou un rituel en parall\xE8le avec la personne de votre choix." },
          { q: "Le hammam est-il privatif ?", a: "Le hammam se privatise par cr\xE9neau de 45 minutes : vous n'\xEAtes jamais m\xE9lang\xE9s avec d'autres clients." }
        ],
        guarantees: [
          { icon: "leaf", title: "Produits naturels", desc: "Formules naturelles et hypoallerg\xE9niques uniquement, listes INCI consultables." },
          { icon: "flower-2", title: "Intimit\xE9 totale", desc: "Cabines privatives et hammam privatif : votre soin vous appartient." },
          { icon: "badge-check", title: "\xC9quipe dipl\xF4m\xE9e", desc: "Esth\xE9ticiennes dipl\xF4m\xE9es d'\xC9tat, formations continues affich\xE9es au salon." },
          { icon: "heart", title: "\xC9coute r\xE9elle", desc: "Chaque soin commence par vos besoins du jour, pas par un protocole fig\xE9." }
        ],
        testimonialServices: ["massage signature", "rituel hammam", "soin visage", "manucure"],
        servicesEn: [
          { icon: "hand", title: "Signature Massage", desc: "Deep oil massage with warm oils, pressure adjusted to your tension. 60 or 90 minutes of total disconnection." },
          { icon: "flower-2", title: "Precious Facial", desc: "Cleansing, enzymatic exfoliation, mask and sculpting massage: your skin leaves luminous with an instant glow." },
          { icon: "waves", title: "Hammam Ritual", desc: "Eucalyptus steam, black-soap exfoliation and body wrap: the full purifying ritual in 90 minutes." },
          { icon: "sparkles", title: "Gentle Waxing", desc: "Hypoallergenic warm wax with a soothing post-wax treatment for smooth skin without irritation." },
          { icon: "palette", title: "Manicure & Gel Polish", desc: "Complete hand care and a long-wear polish that lasts up to 3 weeks, flawless finish guaranteed." },
          { icon: "heart", title: "Mom-to-Be Ritual", desc: "Adapted prenatal massage and a gentle facial, designed for pregnancy from the 4th month." }
        ],
        faqEn: [
          { q: "Do I need to book ahead?", a: "Yes \u2014 treatments are by appointment only so a room is yours alone. Saturdays fill fast; book early in the week." },
          { q: "Do you offer treatments for men?", a: "Of course: massages, facials and hammam rituals are mixed and adapted to every skin type." },
          { q: "Can I gift a treatment?", a: "Gift cards are available for every treatment, valid for 12 months. We wrap them nicely \u2014 just call ahead." },
          { q: "What products do you use?", a: "A natural, hypoallergenic line chosen for efficacy and tolerance. Exact references are shared in the treatment room." },
          { q: "Is there a room for two people?", a: "Yes \u2014 our duo room lets you share a massage or ritual side by side with the person you choose." },
          { q: "Is the hammam private?", a: "The hammam is booked in 45-minute private slots: you are never mixed with other guests." }
        ]
      }
    ];
    DEFAULT_NICHE = {
      match: [],
      label: "Service Local",
      labelEn: "Local Service",
      schemaType: "LocalBusiness",
      primary: "#1B3A4B",
      accent: "#27A69A",
      neutralBg: "#F5F9FA",
      style: "minimal",
      displayFont: "Syne",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
      aboutImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80",
      imagePool: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&q=80&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&q=80&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1920&q=80&auto=format&fit=crop"
      ],
      icon: "store",
      taglineTemplates: ["Un service de qualit\xE9, pr\xE8s de chez vous", "L'expertise locale \xE0 votre service"],
      trustBadges: ["Devis gratuit", "\xC9quipe exp\xE9riment\xE9e", "Satisfaction client"],
      services: [
        { icon: "star", title: "Prestation Signature", desc: "Notre service phare, r\xE9alis\xE9 par des professionnels exp\xE9riment\xE9s avec des \xE9quipements de qualit\xE9 professionnelle." },
        { icon: "zap", title: "Intervention Express", desc: "Une prise en charge rapide pour vos demandes urgentes, avec un point r\xE9gulier sur l'avancement." },
        { icon: "shield-check", title: "Forfait S\xE9r\xE9nit\xE9", desc: "Une offre compl\xE8te qui couvre l'ensemble de vos besoins, avec suivi inclus." },
        { icon: "users", title: "Conseil Personnalis\xE9", desc: "Un expert analyse votre situation et vous propose la solution la plus adapt\xE9e \xE0 votre budget." },
        { icon: "wrench", title: "Maintenance & Suivi", desc: "Entretien r\xE9gulier et v\xE9rifications pour garder des installations fiables dans la dur\xE9e." },
        { icon: "sparkles", title: "Finitions Premium", desc: "Le souci du d\xE9tail jusqu'au bout : chaque intervention se termine par un contr\xF4le qualit\xE9 complet." }
      ],
      gallery: [
        { icon: "star", title: "Travail Soign\xE9", desc: "Le souci du d\xE9tail", tag: "Qualit\xE9" },
        { icon: "zap", title: "R\xE9activit\xE9", desc: "Intervention rapide", tag: "Express" },
        { icon: "shield-check", title: "Confiance", desc: "Engagements clairs", tag: "Confiance" },
        { icon: "users", title: "\xC9coute Client", desc: "Conseil sur-mesure", tag: "Conseil" },
        { icon: "wrench", title: "Suivi R\xE9gulier", desc: "Maintenance assur\xE9e", tag: "Suivi" },
        { icon: "sparkles", title: "Finitions", desc: "Net et impeccable", tag: "Premium" }
      ],
      process: [
        { title: "Prise de contact", desc: "D\xE9crivez votre besoin, on vous r\xE9pond rapidement avec un premier avis." },
        { title: "Devis clair", desc: "Un devis d\xE9taill\xE9 et sans engagement vous est remis avant tout d\xE9marrage." },
        { title: "R\xE9alisation", desc: "Le travail est ex\xE9cut\xE9 dans les r\xE8gles de l'art par notre \xE9quipe exp\xE9riment\xE9e." },
        { title: "Contr\xF4le & suivi", desc: "V\xE9rification finale ensemble et suivi apr\xE8s la prestation r\xE9alis\xE9e." }
      ],
      faq: [
        { q: "Comment obtenir un devis ?", a: "Appelez-nous ou envoyez un message : le devis est gratuit, d\xE9taill\xE9 et sans engagement." },
        { q: "Quels sont vos d\xE9lais d'intervention ?", a: "Selon l'urgence et la charge, l'intervention est planifi\xE9e rapidement. Les urgences sont prioritaires." },
        { q: "Vos prestations sont-elles garanties ?", a: "Les conditions applicables \xE0 chaque prestation sont d\xE9taill\xE9es sur le devis, en toute transparence, avant de d\xE9marrer." },
        { q: "Intervenez-vous dans toute la ville ?", a: "Oui, nous couvrons toute la commune et les alentours imm\xE9diats, sans frais cach\xE9s de d\xE9placement." },
        { q: "Quels moyens de paiement acceptez-vous ?", a: "Esp\xE8ces et cartes bancaires sont accept\xE9es. Les d\xE9tails figurent sur le devis remis avant travaux." },
        { q: "Puis-je modifier mon rendez-vous ?", a: "Bien s\xFBr : un simple appel suffit pour d\xE9placer votre cr\xE9neau sans frais jusqu'\xE0 la veille." }
      ],
      guarantees: [
        { icon: "file-check", title: "Devis gratuit", desc: "Clair, d\xE9taill\xE9 et sans engagement, remis avant tout travail." },
        { icon: "shield-check", title: "Travail soign\xE9", desc: "Chaque prestation se termine par un contr\xF4le qualit\xE9 complet." },
        { icon: "timer", title: "Ponctualit\xE9", desc: "Rendez-vous respect\xE9s, pr\xE9venus \xE0 l'avance en cas d'impr\xE9vu." },
        { icon: "heart-handshake", title: "Proximit\xE9", desc: "Une \xE9quipe locale qui conna\xEEt le quartier et ses clients." }
      ],
      testimonialServices: ["prestation", "intervention", "devis", "suivi"],
      servicesEn: [
        { icon: "star", title: "Signature Service", desc: "Our flagship service, delivered by experienced professionals with pro-grade equipment." },
        { icon: "zap", title: "Express Response", desc: "Fast handling for urgent requests, with regular updates on progress until the job is done." },
        { icon: "shield-check", title: "Complete Care Plan", desc: "An all-in offer covering your full need, with follow-up included at no extra cost." },
        { icon: "users", title: "Personal Consultation", desc: "An expert reviews your situation and recommends the solution that best fits your budget." },
        { icon: "wrench", title: "Maintenance & Follow-Up", desc: "Regular servicing and check-ups to keep your installations reliable for the long run." },
        { icon: "sparkles", title: "Premium Finishing", desc: "Obsession with detail to the very end: every job closes with a full quality check." }
      ],
      faqEn: [
        { q: "How do I get a quote?", a: "Call or send a message: the quote is free, detailed and comes with no obligation." },
        { q: "How fast can you come?", a: "Depending on urgency and workload, we schedule quickly. Emergencies go first." },
        { q: "Is your work guaranteed?", a: "Warranty terms for each job are written on your quote in plain language before anything starts." },
        { q: "Do you cover the whole area?", a: "Yes \u2014 the entire city and its immediate surroundings, with no hidden travel fees." },
        { q: "What payment methods do you accept?", a: "Cash and all major cards are accepted. Details are listed on the quote handed over before work." },
        { q: "Can I reschedule my appointment?", a: "Of course \u2014 one quick call moves your slot at no charge, up until the day before." }
      ]
    };
  }
});

// src/lib/images.ts
var init_images = __esm({
  "src/lib/images.ts"() {
    "use strict";
  }
});

// src/lib/mapper.ts
function nicheServicesJson(niche, isEn) {
  const list = isEn ? niche.servicesEn ?? [] : niche.services;
  return JSON.stringify(list.map(({ title, desc }) => ({ title, desc })));
}
var init_mapper = __esm({
  "src/lib/mapper.ts"() {
    "use strict";
    init_niches();
    init_images();
  }
});

// src/lib/site-config.ts
function slugify(s) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
}
function resolveServices(sheet2) {
  let list = [];
  try {
    list = JSON.parse(sheet2.SERVICES || "[]");
  } catch {
    list = [];
  }
  let services = (Array.isArray(list) ? list : []).map((s) => ({ title: str(String(s.title ?? ""), 60), short: str(String(s.short ?? s.desc ?? ""), 200) })).filter((s) => s.title).map((s) => ({ slug: "", title: s.title, short: s.short, paras: [], bullets: [] }));
  try {
    const full = JSON.parse(sheet2.SERVICES_FULL || "[]");
    if (Array.isArray(full)) {
      for (const f of full) {
        const title = str(String(f.title ?? ""), 60);
        const target = services.find((s) => s.title.toLowerCase() === title.toLowerCase());
        if (!target) continue;
        target.slug = slugify(str(String(f.slug ?? ""), 48)) || slugify(target.title);
        target.paras = (Array.isArray(f.paras) ? f.paras : []).map((p) => str(String(p), 400)).filter(Boolean).slice(0, 3);
        target.bullets = (Array.isArray(f.bullets) ? f.bullets : []).map((b) => str(String(b), 120)).filter(Boolean).slice(0, 4);
      }
    }
  } catch {
  }
  const isEn = (sheet2.LANG || "fr").startsWith("en");
  for (const s of services) {
    if (!s.slug) s.slug = slugify(s.title);
    if (s.paras.length === 0) {
      const city = str(sheet2.CITY, 60) || "our area";
      s.paras = isEn ? [`${s.short} In ${city}, our team handles it with upfront pricing and clear timelines.`, `Every ${s.title.toLowerCase()} job starts with an honest assessment \u2014 you approve the plan before we touch a wrench. Call us and we will walk you through what happens next.`] : [`${s.short} \xC0 ${city}, notre \xE9quipe intervient avec un devis clair et des d\xE9lais annonc\xE9s.`, `Chaque intervention ${s.title.toLowerCase()} commence par une \xE9valuation honn\xEAte \u2014 vous validez le plan avant le moindre outil. Appelez-nous, nous vous expliquons la suite.`];
    }
  }
  if (services.length < 5) {
    const niche = findNiche(sheet2.BUSINESS_TYPE || "");
    services = JSON.parse(nicheServicesJson(niche, isEn)).map((s) => ({
      slug: slugify(s.title),
      title: s.title,
      short: str(s.desc, 200),
      paras: [],
      bullets: []
    }));
    for (const s of services) {
      const city = str(sheet2.CITY, 60) || "our area";
      s.paras = isEn ? [`${s.short} Serving ${city} with upfront pricing.`, `We arrive on time, assess honestly, and quote before we start. Ask us anything by phone \u2014 no obligation.`] : [`${s.short} Au service de ${city}, devis clair et transparent.`, `Nous arrivons \xE0 l'heure, \xE9valuons honn\xEAtement et chiffrons avant de commencer. Appelez-nous, sans engagement.`];
      s.bullets = [];
    }
  }
  return services.slice(0, 6);
}
function buildSiteConfig(sheet2, prospectId) {
  const slug = str(sheet2.SLUG, 60).replace(/^https?:\/\//, "").replace(/\.vercel\.app$/, "").replace(/\/$/, "");
  const domain = str(sheet2.DOMAIN, 120) || `https://${slug}.vercel.app`;
  const query = encodeURIComponent([str(sheet2.BUSINESS_NAME, 80), str(sheet2.ADDRESS, 120), str(sheet2.CITY, 60), str(sheet2.ZIP, 12)].filter(Boolean).join(" "));
  const rating = num(sheet2.GOOGLE_RATING);
  const reviewCount = num(sheet2.REVIEW_COUNT);
  const weekday = str(sheet2.HOURS_WEEKDAY, 60);
  const sat = str(sheet2.HOURS_SAT, 60);
  const sun = str(sheet2.HOURS_SUN, 60);
  const hours = weekday ? { weekday, sat, sun } : null;
  const email = str(sheet2.EMAIL, 120);
  const lat = num(sheet2.LAT);
  const lng = num(sheet2.LNG);
  const mapEmbed = str(sheet2.MAPS_EMBED, 500) || null;
  const ig = str(sheet2.INSTAGRAM, 200);
  const fb = str(sheet2.FACEBOOK, 200);
  const areas = (str(sheet2.AREAS, 300) || str(sheet2.CITY, 60)).split(",").map((c) => c.trim()).filter(Boolean);
  const niche = findNiche(sheet2.BUSINESS_TYPE || "");
  const pickQa = (xs) => xs.map(({ q, a }) => ({ q, a }));
  return {
    name: str(sheet2.BUSINESS_NAME, 80),
    tagline: str(sheet2.TAGLINE, 120),
    phone: str(sheet2.PHONE, 30),
    phoneLink: str(sheet2.PHONE_LINK, 30) || str(sheet2.PHONE, 30).replace(/[^\d+]/g, ""),
    email: email && email.toLowerCase() !== "none" ? email : null,
    address: str(sheet2.ADDRESS, 160),
    city: str(sheet2.CITY, 60),
    zip: str(sheet2.ZIP, 12),
    country: str(sheet2.COUNTRY, 60) || "France",
    currency: str(sheet2.CURRENCY, 8) || "USD",
    domain,
    mapUrl: `https://www.google.com/maps/search/?api=1&query=${query}`,
    mapEmbed,
    lat,
    lng,
    rating,
    reviewCount,
    hours,
    emergency247: /24\s*\/\s*7|24h/i.test(weekday),
    services: resolveServices(sheet2),
    areas,
    socials: { ...ig && ig.toLowerCase() !== "none" ? { instagram: ig } : {}, ...fb && fb.toLowerCase() !== "none" ? { facebook: fb } : {} },
    formAction: `https://gosite.digital/api/site-form/${prospectId}`,
    images: { hero: "images/hero.jpg", about: "images/about.jpg", gallery: [1, 2, 3, 4, 5, 6].map((i) => `images/work-${i}.jpg`) },
    year: (/* @__PURE__ */ new Date()).getFullYear(),
    lang: (sheet2.LANG || "fr").startsWith("en") ? "en" : "fr",
    locale: str(sheet2.LOCALE, 12) || "en-US",
    dir: (sheet2.LANG_DIR || "ltr") === "rtl" ? "rtl" : "ltr",
    nicheLabel: niche.label,
    schemaType: str(sheet2.SCHEMA_TYPE, 40) || "LocalBusiness",
    primaryColor: str(sheet2.PRIMARY_COLOR, 20) || "#12294b",
    accentColor: str(sheet2.ACCENT_COLOR, 20) || "#ff7a1a",
    neutralBg: str(sheet2.NEUTRAL_BG, 20) || "#f6f8fc",
    prospectId,
    niche: {
      guarantees: niche.guarantees.map(({ title, desc }) => ({ title, desc })),
      process: niche.process.map(({ title, desc }) => ({ title, desc })),
      faq: pickQa(niche.faq),
      faqEn: niche.faqEn ? pickQa(niche.faqEn) : [],
      gallery: niche.gallery.map(({ title, desc, tag }) => ({ title, desc, tag })),
      trustBadges: [...niche.trustBadges]
    }
  };
}
var str, num;
var init_site_config = __esm({
  "src/lib/site-config.ts"() {
    "use strict";
    init_niches();
    init_mapper();
    str = (v, max = 300) => typeof v === "string" ? v.trim().slice(0, max) : "";
    num = (v) => {
      const n = Number(String(str(v)).replace(/[+~\s]/g, "").replace(",", "."));
      return Number.isFinite(n) && n > 0 ? n : null;
    };
  }
});

// src/lib/bundle.ts
function ldBusiness(config) {
  const ld = {
    "@context": "https://schema.org",
    "@type": config.schemaType,
    name: config.name,
    telephone: config.phone,
    email: config.email ?? void 0,
    url: `${config.domain}/`,
    address: { "@type": "PostalAddress", streetAddress: config.address, addressLocality: config.city, postalCode: config.zip, addressCountry: localeCountry(config.country) },
    areaServed: config.areas,
    openingHoursSpecification: config.hours ? hoursSpec(config) : void 0,
    sameAs: [config.socials.instagram, config.socials.facebook].filter(Boolean),
    ...config.lat !== null && config.lng !== null ? { geo: { "@type": "GeoCoordinates", latitude: config.lat, longitude: config.lng } } : {},
    ...config.rating !== null && config.reviewCount !== null ? { aggregateRating: { "@type": "AggregateRating", ratingValue: config.rating, reviewCount: config.reviewCount } } : {}
  };
  Object.keys(ld).forEach((k) => ld[k] === void 0 && delete ld[k]);
  return JSON.stringify(ld).replace(/</g, "\\u003c");
}
function localeCountry(country) {
  const c = country.toLowerCase();
  if (c.includes("united states") || c.includes("usa")) return "US";
  if (c.includes("canada")) return "CA";
  if (c.includes("united kingdom") || c.includes("uk")) return "GB";
  return "FR";
}
function hoursSpec(config) {
  const spec = (days, t) => {
    const m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(?:am|pm|a\.m|A\.M|AM|PM)?\s*[-–]\s*(\d{1,2})(?::(\d{2}))?\s*(am|pm|AM|PM)?/);
    if (!m) return null;
    return { "@type": "OpeningHoursSpecification", dayOfWeek: days, opens: m[1].padStart(2, "0") + ":" + (m[2] ?? "00"), closes: m[3].padStart(2, "0") + ":" + (m[4] ?? "00") };
  };
  const weekday = spec(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], config.hours?.weekday ?? "");
  const sat = spec(["Saturday"], config.hours?.sat ?? "");
  return [weekday, sat].filter(Boolean);
}
function initials(name) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "GO";
}
function renderFallbackIndex(config) {
  const en = config.lang === "en";
  const n = config.niche;
  const heroImg = config.images.hero ? `<div class="hero-img" style="background-image:url('${config.images.hero}')"></div>` : `<div class="hero-img hero-plain"></div>`;
  const caps = en ? [] : n?.gallery ?? [];
  const gallery = config.images.gallery.map((p, i) => `
      <div class="g-item" data-reveal><div class="g-photo${p ? "" : " g-plain"}" style="${p ? `background-image:url('${p}')` : ""}">${p ? `<img src="${p}" alt="${attr(config.name)} \u2014 ${esc3(caps[i]?.title ?? `${en ? "work" : "r\xE9alisation"} ${i + 1}`)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${config.images.about}'">` : ""}${caps[i] ? `<div class="g-cap"><span class="g-tag">${esc3(caps[i].tag)}</span><strong>${esc3(caps[i].title)}</strong><span>${esc3(caps[i].desc)}</span></div>` : ""}</div></div>`).join("");
  const services = config.services.map((s) => `
      <a class="s-card" href="/services/${s.slug}" data-reveal>
        <div class="s-icon"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17v3h3l5.3-5.3a4 4 0 0 0 5.4-5.4l-2.1 2.1-2-2 2.1-2.1z"/></svg></div>
        <h3>${esc3(s.title)}</h3><p>${esc3(s.short)}</p><span class="s-more">${en ? "Learn more" : "En savoir plus"} \u2192</span>
      </a>`).join("");
  const faq = en ? (n?.faqEn.length ?? 0) >= 4 ? n.faqEn.map(({ q, a }) => [q, a]) : [["How much does it cost?", "Every service is quoted upfront after an honest assessment \u2014 you approve the price before we start."], ["Do you offer emergency service?", config.emergency247 ? "Yes \u2014 call anytime, we answer 24/7." : "Call us and we will fit you in as fast as possible, often the same day."], ["Do you warranty your work?", "Yes, workmanship is covered \u2014 the exact terms are on your invoice."], ["What payment methods do you take?", "Cards, checks and common digital payments \u2014 whatever is easiest for you."], ["Which areas do you serve?", config.areas.join(", ") + "."]].map((x) => [x[0], x[1]]) : (n?.faq.length ?? 0) >= 4 ? n.faq.map(({ q, a }) => [q, a]) : [["Combien \xE7a co\xFBte ?", "Chaque prestation est chiffr\xE9e \xE0 l'avance apr\xE8s un \xE9change honn\xEAte \u2014 vous validez le prix avant le d\xE9but."], ["Intervenez-vous en urgence ?", config.emergency247 ? "Oui \u2014 appelez \xE0 tout moment, nous r\xE9pondons 24h/24." : "Appelez-nous, nous intervenons au plus vite, souvent le jour m\xEAme."], ["Quels moyens de paiement acceptez-vous ?", "Cartes, ch\xE8ques et paiements num\xE9riques courants."], ["Quelles zones desservez-vous ?", config.areas.join(", ") + "."]].map((x) => [x[0], x[1]]);
  const faqHtml = faq.map(([q, a], i) => `
      <div class="faq-item" data-reveal><button type="button" class="faq-q" aria-expanded="${i === 0}"><span>${esc3(q)}</span><span class="faq-x">+</span></button><div class="faq-a" ${i === 0 ? "" : "hidden"}><p>${esc3(a)}</p></div></div>`).join("");
  const faqLd = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }).replace(/</g, "\\u003c");
  const starFull = `<svg class="t-star" viewBox="0 0 24 24" width="22" height="22" fill="#FBBC04" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>`;
  const starLine = `<svg class="t-star" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FBBC04" stroke-width="1.6" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>`;
  const starRow = [1, 2, 3, 4, 5].map((i) => i <= Math.round(Number(config.rating) || 0) ? starFull : starLine).join("");
  const googleBlock = `
    <section id="testimonials" class="sec sec-light"><div class="wrap"><div class="t-card${config.rating === null || config.reviewCount === null ? " t-invite" : ""}" data-reveal>
    ${config.rating !== null && config.reviewCount !== null ? `
      <div class="t-head"><div class="t-gbadge" aria-hidden="true">G</div>
      <div class="t-score"><div class="t-note">${config.rating}<span>/5</span></div><div class="t-stars" aria-label="${config.rating} / 5">${starRow}</div><div class="t-count">${config.reviewCount} ${en ? "verified public reviews on Google" : "avis publics v\xE9rifi\xE9s sur Google"}</div></div></div>
      <p class="t-copy">${en ? `${attr(config.name)}'s reputation is written on its Google profile: an average rating of ${config.rating}/5 built from ${config.reviewCount} public reviews left by real customers.` : `La r\xE9putation de ${attr(config.name)} se lit sur sa fiche Google : une note moyenne de ${config.rating}/5 construite sur ${config.reviewCount} avis publics laiss\xE9s par ses clients.`}</p>
      <div class="t-actions"><a class="btn btn-primary" href="${attr(config.mapUrl)}" target="_blank" rel="noopener">${en ? "See reviews on Google" : "Lire les avis sur Google"}</a><a class="btn btn-ghost" href="${attr(config.mapUrl)}" target="_blank" rel="noopener">${en ? "Write a review" : "\xC9crire un avis"}</a></div>
      <div class="t-chips"><span class="t-chip">${en ? "Reviews verifiable in one click" : "Avis v\xE9rifiables en un clic"}</span><span class="t-chip">${en ? "Rated by real customers" : "Not\xE9 par des clients r\xE9els"}</span><span class="t-chip">${en ? "Every client answered" : "R\xE9ponse \xE0 chaque client"}</span></div>` : `
      <div class="t-gbadge t-gbadge-line" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>
      <div class="kicker">${en ? "Your review matters" : "Votre avis compte"}</div>
      <h3 class="t-invite-title">${en ? `${attr(config.name)} is growing \u2014 and your feedback is part of it` : `${attr(config.name)} grandit \u2014 et votre avis en fait partie`}</h3>
      <p class="t-copy">${en ? "We are a young business: no numbers to show off, a service to prove. Your honest review on Google is the best way to help us get better." : "Nous sommes une jeune enseigne : pas de chiffres \xE0 brandir, un service \xE0 prouver. Votre avis honn\xEAte sur Google est la meilleure fa\xE7on de nous aider \xE0 progresser."}</p>
      <div class="t-actions"><a class="btn btn-primary" href="${attr(config.mapUrl)}" target="_blank" rel="noopener">${en ? "Write a review on Google" : "\xC9crire un avis sur Google"}</a></div>`}
    </div></div></section>`;
  const why = en ? [["Clear pricing", "You approve the quote before we start \u2014 no surprise line items."], ["On-time arrival", "We respect your schedule and call ahead if anything shifts."], ["Clean, professional work", "We leave your home as clean as we found it \u2014 drop cloths and cleanup included."], ["Local and responsive", `Based in ${config.city}, we answer the phone and follow up after the job.`]] : n && n.guarantees.length >= 4 ? n.guarantees.slice(0, 4).map((g) => [g.title, g.desc]) : [["Tarifs annonc\xE9s", "Vous validez le prix avant le d\xE9but \u2014 aucune ligne surprise."], ["Ponctualit\xE9", "Nous respectons votre agenda et pr\xE9venons si quoi que ce soit bouge."], ["Prestation soign\xE9e", "Nous repartons chez vous aussi propre qu'en arrivant."], ["Local et joignable", `Bas\xE9s \xE0 ${config.city}, nous r\xE9pondons au t\xE9l\xE9phone et faisons le suivi apr\xE8s la prestation.`]];
  const whyHtml = why.map(([t, d]) => `<div class="w-card" data-reveal><h3>${esc3(t)}</h3><p>${esc3(d)}</p></div>`).join("");
  const steps = en ? [["Call or send the form", "Honest assessment and an upfront quote"], ["Plan approved", "You know the price and the timeline before we start"], ["Work done right", "Clean, professional, exactly as agreed"], ["Follow-up", "A call to confirm everything is to your liking"]] : n && n.process.length >= 4 ? n.process.slice(0, 4).map((p) => [p.title, p.desc]) : [["Appel ou formulaire", "\xC9change honn\xEAte + devis annonc\xE9"], ["Prestation planifi\xE9e", "Prix et d\xE9lais connus avant le d\xE9but"], ["Travail bien fait", "Soign\xE9, professionnel, conforme \xE0 ce qui est convenu"], ["Suivi", "Un appel pour confirmer que tout vous convient"]];
  const stepsHtml = steps.map(([t, d], i) => `<div class="p-step" data-reveal><div class="p-num">${i + 1}</div><p><strong>${esc3(t)}</strong><br>${esc3(d)}</p></div>`).join("<div class='p-line' aria-hidden='true'></div>");
  const topbar = config.emergency247 ? `<div class="topbar">${en ? "24/7 Emergency Service \xB7 Call" : "Urgences 24h/24 \xB7 Appelez le"} <a href="tel:${attr(config.phoneLink)}">${esc3(config.phone)}</a></div>` : config.hours ? `<div class="topbar">${esc3(config.hours.weekday)}${config.hours.sat ? ` \xB7 ${esc3(config.hours.sat)}` : ""} \xB7 ${en ? "Call" : "Appelez le"} <a href="tel:${attr(config.phoneLink)}">${esc3(config.phone)}</a></div>` : `<div class="topbar">${en ? `Based in ${esc3(config.city)} \u2014 Call` : `Bas\xE9s \xE0 ${esc3(config.city)} \u2014 Appelez le`} <a href="tel:${attr(config.phoneLink)}">${esc3(config.phone)}</a></div>`;
  const trust = `<section class="trustbar"><div class="wrap trust-in">${config.rating !== null && config.reviewCount !== null ? `<span><strong>${config.rating} \u2605</strong> \xB7 ${config.reviewCount} ${en ? "Google reviews" : "avis Google"}</span>` : ""}${!en && n?.trustBadges.length ? n.trustBadges.slice(0, 2).map((b) => `<span>${esc3(b)}</span>`).join("") : `<span>${en ? "Residential & Commercial" : "R\xE9sidentiel & Commercial"}</span>`}${config.hours ? `<span>${esc3(config.hours.weekday)}</span>` : ""}<span>${esc3(config.city)}${config.areas.length > 1 ? ` + ${config.areas.length - 1} ${en ? "nearby cities" : "villes voisines"}` : ""}</span></div></section>`;
  const serviceOptions = config.services.map((s) => `<option>${esc3(s.title)}</option>`).join("");
  const title = en ? `${config.name} | ${config.nicheLabel} in ${config.city}` : `${config.name} | ${config.nicheLabel} \xE0 ${config.city}`;
  const desc = en ? `${config.tagline} ${config.name} serves ${config.city} and nearby. Call ${config.phone}.` : `${config.tagline} ${config.name} intervient \xE0 ${config.city} et alentours. Appelez le ${config.phone}.`;
  const nav = [["services", en ? "Services" : "Services"], ["projects", en ? "Projects" : "R\xE9alisations"], ["about", en ? "About" : "\xC0 propos"], ["faq", "FAQ"], ["contact", en ? "Contact" : "Contact"]];
  const navHtml = nav.map(([id, label]) => `<a href="#${id}">${label}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="${config.lang}" dir="${config.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc3(title)}</title>
<meta name="description" content="${esc3(desc)}">
<link rel="canonical" href="${attr(config.domain)}/">
<meta property="og:type" content="website"><meta property="og:title" content="${esc3(title)}"><meta property="og:description" content="${esc3(desc)}"><meta property="og:url" content="${attr(config.domain)}/">${config.images.hero ? `<meta property="og:image" content="${attr(config.domain)}/images/hero.jpg">` : ""}
<meta name="twitter:card" content="summary_large_image">${config.images.hero ? `<meta name="twitter:image" content="${attr(config.domain)}/images/hero.jpg">` : ""}
<link rel="icon" type="image/svg+xml" href="/favicon.svg"><link rel="manifest" href="/site.webmanifest">
<style>:root{--c-primary:${config.primaryColor};--c-accent:${config.accentColor};--c-neutral:${config.neutralBg};--radius-sm:6px;--radius-md:14px;--radius-lg:24px;--radius-pill:999px;--shadow-1:0 2px 8px rgba(10,20,40,.06);--shadow-2:0 8px 24px rgba(10,20,40,.12);--shadow-3:0 16px 48px rgba(10,20,40,.18)}
${SHARED_CSS}
.topbar{background:var(--c-primary);color:#fff;text-align:center;padding:8px 16px;font-size:.85rem}
.topbar a{color:var(--c-accent);font-weight:700}
#navbar{position:sticky;top:0;z-index:60;background:rgba(255,255,255,.95);backdrop-filter:blur(12px);border-bottom:1px solid rgba(18,41,75,.08)}
.nav-in{max-width:1120px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.nav-links{display:flex;gap:22px;font-weight:600;font-size:.95rem}
.nav-links a:hover{color:var(--c-accent)}
.hero{position:relative;color:#fff;overflow:hidden}
.hero-img{position:absolute;inset:0;background-size:cover;background-position:center}
.hero-plain{background:linear-gradient(135deg,var(--c-primary),#1c3a6b)}
.hero-img::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,rgba(10,18,32,.82) 0%,rgba(10,18,32,.55) 55%,rgba(10,18,32,.25))}
.hero-in{position:relative;z-index:2;max-width:1120px;margin:0 auto;padding:96px 24px 110px}
.hero-tag{display:inline-block;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(8px);border-radius:var(--radius-pill);padding:6px 16px;font-size:.8rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-bottom:18px}
.hero h1{font-size:clamp(2.6rem,5.2vw,4.4rem);line-height:1.06;letter-spacing:-.02em;text-wrap:balance;max-width:14ch}
.hero h1 em{font-style:normal;color:var(--c-accent)}
.hero p{max-width:52ch;margin:18px 0 26px;font-size:clamp(1.05rem,1.4vw,1.2rem);color:rgba(255,255,255,.92)}
.hero-cta{display:flex;gap:14px;flex-wrap:wrap}
.hero-chips{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}
.chip{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.22);backdrop-filter:blur(8px);border-radius:var(--radius-pill);padding:8px 16px;font-size:.8rem;font-weight:600}
.sec{padding:clamp(64px,9vw,100px) 0}
.wrap{max-width:1120px;margin:0 auto;padding:0 24px}
.sec h2{font-size:clamp(1.9rem,3.4vw,3rem);color:var(--c-primary);text-wrap:balance;margin-bottom:8px}
.sec .kicker{color:var(--c-accent);font-weight:700;font-size:.8rem;letter-spacing:.08em;text-transform:uppercase}
.s-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:36px}
.s-card{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-md);padding:26px;box-shadow:var(--shadow-1);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
.s-card:hover{transform:translateY(-4px);box-shadow:var(--shadow-2);border-color:var(--c-accent)}
.s-icon{width:52px;height:52px;border-radius:var(--radius-md);background:var(--c-neutral);color:var(--c-accent);display:flex;align-items:center;justify-content:center;margin-bottom:14px}
.s-card h3{font-size:1.15rem;color:var(--c-primary)}
.s-card p{color:#5a6b7d;font-size:.95rem;margin:8px 0 12px}
.s-more{color:var(--c-accent);font-weight:700;font-size:.9rem}
.trustbar{background:var(--c-primary);color:#fff;padding:18px 0}
.trust-in{display:flex;gap:28px;flex-wrap:wrap;justify-content:center;font-size:.92rem}
.trust-in strong{color:var(--c-accent)}
.w-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:36px}
.w-card{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-md);padding:24px;box-shadow:var(--shadow-1)}
.w-card h3{font-size:1.05rem;color:var(--c-primary);margin-bottom:6px}
.w-card p{color:#5a6b7d;font-size:.92rem}
.p-flow{display:grid;grid-template-columns:repeat(4,1fr) auto;align-items:center;gap:10px;margin-top:36px}
.p-step{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-md);padding:20px;box-shadow:var(--shadow-1);text-align:center;font-size:.92rem;font-weight:600;color:var(--c-primary)}
.p-num{width:34px;height:34px;border-radius:var(--radius-pill);background:var(--c-accent);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;margin:0 auto 10px}
.p-line{width:100%;height:2px;background:linear-gradient(90deg,var(--c-accent),rgba(255,122,26,.15))}
.g-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:36px}
.g-item{border-radius:var(--radius-md);overflow:hidden;box-shadow:var(--shadow-1)}
.g-photo{aspect-ratio:4/3;background-size:cover;background-position:center;position:relative}
.g-photo img{width:100%;height:100%;object-fit:cover}
.g-cap{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;gap:2px;padding:26px 14px 12px;background:linear-gradient(transparent,rgba(8,12,20,.78));color:#fff;font-size:.78rem;line-height:1.35}
.g-cap strong{font-size:.88rem;letter-spacing:.2px}
.g-cap span{opacity:.85}
.g-tag{align-self:flex-start;background:var(--c-accent);color:#fff;border-radius:var(--radius-pill);padding:2px 9px;font-size:.66rem;font-weight:700;text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px}
.g-plain,.hero-plain{background:linear-gradient(135deg,var(--c-primary),var(--c-accent));opacity:.92}
/* R\xE9putation anim\xE9e (\xE9toiles en cascade CSS pur) */
.t-card{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-lg);padding:38px 34px;box-shadow:var(--shadow-2);max-width:680px;margin:0 auto;text-align:center;transition:transform .25s ease,box-shadow .25s ease}
.t-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-3)}
.t-head{display:flex;align-items:center;justify-content:center;gap:20px;margin-bottom:16px}
.t-gbadge{width:52px;height:52px;border-radius:50%;background:#4285F4;color:#fff;font-weight:800;font-size:1.5rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 6px 16px rgba(66,133,244,.32)}
.t-gbadge-line{background:none;border:1.5px solid var(--c-accent);color:var(--c-accent);box-shadow:none}
.t-score{text-align:left}
.t-note{font-size:2.6rem;font-weight:800;color:var(--c-primary);line-height:1}
.t-note span{font-size:1.2rem;font-weight:600;color:#8494a8}
.t-stars{display:flex;gap:4px;margin:10px 0 6px}
.t-star{opacity:0;transform:scale(.5);animation:starPop .45s cubic-bezier(.16,1,.3,1) forwards}
.t-stars .t-star:nth-child(1){animation-delay:.15s}.t-stars .t-star:nth-child(2){animation-delay:.27s}.t-stars .t-star:nth-child(3){animation-delay:.39s}.t-stars .t-star:nth-child(4){animation-delay:.51s}.t-stars .t-star:nth-child(5){animation-delay:.63s}
@keyframes starPop{to{opacity:1;transform:scale(1)}}
.t-count{font-size:.9rem;color:#5a6b7d}
.t-copy{color:#5a6b7d;line-height:1.75;max-width:56ch;margin:0 auto 22px}
.t-invite-title{color:var(--c-primary);font-size:1.4rem;margin:8px 0 10px}
.t-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:20px}
.t-chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.t-chip{font-size:12px;font-weight:600;color:#5a6b7d;background:var(--c-neutral);border:1px solid rgba(18,41,75,.1);border-radius:var(--radius-pill);padding:7px 14px}
@media(prefers-reduced-motion:reduce){.t-star{animation:none;opacity:1;transform:scale(1)}}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center;margin-top:36px}
.about-photo{aspect-ratio:4/5;border-radius:var(--radius-lg);background-size:cover;background-position:center;box-shadow:var(--shadow-2);background-image:url('${config.images.about}')}
.about-photo img{width:100%;height:100%;object-fit:cover;border-radius:var(--radius-lg)}
.faq-item{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-md);margin-bottom:10px;overflow:hidden}
.faq-q{width:100%;background:none;border:0;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:18px 22px;font:inherit;font-weight:700;color:var(--c-primary);text-align:left;min-height:44px}
.faq-a{padding:0 22px 18px;color:#5a6b7d}
.contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-top:36px;align-items:stretch}
.c-form{background:#fff;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-lg);padding:30px;box-shadow:var(--shadow-2);display:flex;flex-direction:column;gap:14px}
.c-form label{font-size:.85rem;font-weight:700;color:var(--c-primary)}
.c-form input,.c-form select,.c-form textarea{width:100%;padding:12px 14px;border:1.5px solid rgba(18,41,75,.16);border-radius:var(--radius-sm);font:inherit;font-size:16px;background:#fff}
.c-form input:focus,.c-form select:focus,.c-form textarea:focus{outline:3px solid var(--c-accent);outline-offset:1px;border-color:var(--c-accent)}
.c-form input:-webkit-autofill{box-shadow:0 0 0 40px #fff inset}
.c-info{background:var(--c-primary);color:#fff;border-radius:var(--radius-lg);padding:30px;display:flex;flex-direction:column;gap:14px}
.c-info a{color:var(--c-accent);font-weight:700}
.c-map{border-radius:var(--radius-md);overflow:hidden;min-height:200px}
.c-map iframe{width:100%;height:100%;min-height:200px;border:0}
.hp{position:absolute;left:-9999px;opacity:0}
.consent{display:flex;gap:10px;align-items:flex-start;font-size:.85rem;color:#5a6b7d}
.f-msg{display:none;border-radius:var(--radius-sm);padding:12px 14px;font-size:.9rem}
.f-ok{display:none;background:#e7f6ec;color:#136c34;border-radius:var(--radius-sm);padding:12px 14px;font-size:.9rem}
.footer{background:var(--c-primary);color:#fff;padding:52px 0 90px;margin-top:0}
.footer a{color:rgba(255,255,255,.85)}
.footer a:hover{color:var(--c-accent)}
.foot-grid{display:grid;grid-template-columns:1.4fr 1fr 1.2fr;gap:32px}
.foot-bar2{margin-top:32px;padding-top:16px;border-top:1px solid rgba(255,255,255,.14);font-size:.85rem;color:rgba(255,255,255,.65)}
.section-divider{display:block;width:100%;height:clamp(48px,7vw,90px);margin-top:-1px;pointer-events:none}
.mobile-bar{position:fixed;left:0;right:0;bottom:0;z-index:90;display:none;grid-template-columns:1fr 1fr;gap:1px;background:var(--c-accent);padding-bottom:env(safe-area-inset-bottom)}
.mobile-bar a{display:flex;align-items:center;justify-content:center;min-height:56px;font-weight:800;color:#fff;text-decoration:none}
.mobile-bar .mb-quote{background:var(--c-primary)}
[data-reveal]{opacity:0;transform:translateY(24px);transition:opacity .7s cubic-bezier(.16,1,.3,1),transform .7s cubic-bezier(.16,1,.3,1)}
[data-reveal].in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){[data-reveal]{opacity:1;transform:none;transition:none}}
@media(max-width:900px){.w-grid{grid-template-columns:repeat(2,1fr)}.about-grid,.contact-grid{grid-template-columns:1fr}.foot-grid{grid-template-columns:1fr}}
@media(max-width:768px){
  .s-grid{grid-template-columns:repeat(2,1fr)}
  .g-grid{grid-template-columns:repeat(2,1fr)}
  .p-flow{grid-template-columns:1fr}
  .p-line{display:none}
  .nav-links{display:none}
  .mobile-bar{display:grid}
  .sec{padding:56px 0}
  .wrap{padding:0 16px}
  .hero-in{padding:72px 16px 80px;text-align:center}
  .hero h1{font-size:clamp(2rem,8vw,2.6rem)}
  .hero-cta{flex-direction:column;align-items:stretch}
  .hero-cta .btn{width:100%;height:50px;justify-content:center}
  .btn{min-height:48px;padding:12px 20px;font-size:.95rem}
  .c-form,.c-info{padding:24px 18px}
  .c-form input,.c-form select,.c-form textarea{height:48px;font-size:16px}
  .t-card{padding:28px 18px}
  .t-head{flex-direction:column;gap:12px}
  .t-score{text-align:center}
  .t-stars{justify-content:center}
  .t-actions .btn{width:100%;justify-content:center}
  .trust-in{gap:14px;font-size:.82rem}
  .topbar{font-size:.8rem;padding:7px 12px}
}
@media(max-width:480px){.s-grid,.g-grid{grid-template-columns:1fr}.t-chip{font-size:11px;padding:6px 10px}}
</style>
<script type="application/ld+json">${ldBusiness(config)}</script>
<script type="application/ld+json">${faqLd}</script>
</head>
<body>
${topbar}
<nav id="navbar" aria-label="Main"><div class="nav-in">
<a class="logo" href="${attr(config.domain)}/"><span class="logo-dot">${esc3(initials(config.name))}</span>${esc3(config.name)}</a>
<div class="nav-links">${navHtml}</div>
<a class="btn btn-accent" href="tel:${attr(config.phoneLink)}">${en ? "Call Now" : "Appeler"}</a>
</div></nav>
<header class="hero">
${heroImg}
<div class="hero-in">
<span class="hero-tag">${config.rating !== null ? en ? "Top Rated Local Service" : "Service local bien not\xE9" : en ? `Serving ${config.city} & Nearby` : `Au service de ${config.city} et alentours`}</span>
<h1>${esc3(config.tagline.split(" ").length > 2 ? config.tagline.split(" ").slice(0, -2).join(" ") : config.tagline)} <em>${esc3(config.tagline.split(" ").length > 2 ? config.tagline.split(" ").slice(-2).join(" ") : "")}</em></h1>
<p>${esc3(en ? `${config.name} is a ${config.nicheLabel.toLowerCase()} in ${config.city} \u2014 clear services, honest pricing, no drama.` : `${config.name}, ${config.nicheLabel.toLowerCase()} \xE0 ${config.city} \u2014 des prestations claires, des tarifs annonc\xE9s, sans stress.`)}</p>
<div class="hero-cta"><a class="btn btn-accent" href="tel:${attr(config.phoneLink)}">${en ? "Call Now" : "Appeler"} \u2014 ${esc3(config.phone)}</a><a class="btn btn-ghost" href="#contact" style="border-color:rgba(255,255,255,.4);color:#fff">${en ? "Get in touch" : "Prendre contact"}</a></div>
<div class="hero-chips">${en ? `<span class="chip">Upfront Pricing</span><span class="chip">${config.hours ? esc3(config.hours.weekday) : "Fast Service"}</span><span class="chip">Residential &amp; Commercial</span>` : n?.trustBadges.length ? n.trustBadges.slice(0, 3).map((b) => `<span class="chip">${esc3(b)}</span>`).join("") : `<span class="chip">Tarifs annonc\xE9s</span><span class="chip">Service rapide</span><span class="chip">Accueil local</span>`}</div>
</div>
</header>
${trust}
<section id="services" class="sec"><div class="wrap"><span class="kicker">${en ? "Services" : "Services"}</span><h2>${en ? "Our services" : "Nos services"}</h2><div class="s-grid">${services}</div></div></section>
<svg class="section-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0,64 C360,10 1080,10 1440,64 L1440,90 L0,90 Z" fill="#12294b"/></svg>
<section class="sec" style="background:var(--c-primary);color:#fff"><div class="wrap"><span class="kicker" style="color:var(--c-accent)">${en ? "Why choose us" : "Pourquoi nous choisir"}</span><h2 style="color:#fff">${en ? "Our commitments" : "Nos engagements"}</h2><div class="w-grid">${whyHtml}</div><div class="p-flow">${stepsHtml}</div></div></section>
<svg class="section-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0,0 L1440,0 L1440,26 C1080,80 360,80 0,26 Z" fill="#12294b"/></svg>
<section id="projects" class="sec sec-light"><div class="wrap"><span class="kicker">${en ? "Projects" : "R\xE9alisations"}</span><h2>${en ? "Recent work around " : "R\xE9alisations r\xE9centes autour de "}${esc3(config.city)}</h2><div class="g-grid">${gallery}</div></div></section>
${googleBlock ? `<svg class="section-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0,64 C360,10 1080,10 1440,64 L1440,90 L0,90 Z" fill="${config.neutralBg}"/></svg>${googleBlock}` : ""}
<section id="area" class="sec"><div class="wrap"><span class="kicker">${en ? "Service area" : "Zone desservie"}</span><h2>${en ? "Proudly serving" : "Fi\xE8rement au service de"}</h2><p class="muted" style="font-size:1.1rem">${esc3(config.areas.join(" \xB7 "))}</p></div></section>
<section id="about" class="sec sec-light"><div class="wrap"><div class="about-grid"><div><span class="kicker">${en ? "About" : "\xC0 propos"}</span><h2>${esc3(config.name)}</h2><p>${esc3(en ? `${config.name} is a ${config.nicheLabel.toLowerCase()} in ${config.city} and the surrounding area. Every visit starts with an honest conversation about your needs \u2014 you decide afterwards, with no pressure.` : `${config.name} est un ${config.nicheLabel.toLowerCase()} au service de ${config.city} et des environs. Chaque visite commence par un \xE9change honn\xEAte sur vos besoins \u2014 vous d\xE9cidez ensuite en connaissance de cause, sans pression.`)}</p><p>${esc3(en ? "We answer the phone, we welcome you on time, and everything is explained before anything begins. That is the whole secret." : "Nous r\xE9pondons au t\xE9l\xE9phone, nous vous accueillons \xE0 l'heure et tout est expliqu\xE9 avant de commencer. Tout le secret est l\xE0.")}</p></div><div class="about-photo">${config.images.about ? `<img src="${config.images.about}" alt="${attr(config.name)} team at work in ${attr(config.city)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='images/about.jpg'">` : ""}</div></div></div></section>
<section id="faq" class="sec"><div class="wrap"><span class="kicker">FAQ</span><h2>${en ? "Common questions" : "Questions fr\xE9quentes"}</h2><div style="margin-top:28px">${faqHtml}</div></div></section>
<svg class="section-divider" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0,64 C360,10 1080,10 1440,64 L1440,90 L0,90 Z" fill="var(--c-primary)"/></svg>
<section id="contact" class="sec" style="background:var(--c-primary);color:#fff"><div class="wrap"><span class="kicker" style="color:var(--c-accent)">${en ? "Contact" : "Contact"}</span><h2 style="color:#fff">${en ? "Tell us what you need" : "Dites-nous ce qu'il vous faut"}</h2>
<div class="contact-grid">
<form class="c-form" action="${attr(config.formAction)}" method="POST" id="quote-form" style="color:var(--c-primary)">
<input type="text" name="website" class="hp" aria-hidden="true" autocomplete="off">
<label for="f-name">${en ? "Name *" : "Nom *"}</label><input id="f-name" name="name" required minlength="2" autocomplete="name">
<label for="f-phone">${en ? "Phone *" : "T\xE9l\xE9phone *"}</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel">
<label for="f-email">${en ? "Email" : "Email"}</label><input id="f-email" name="email" type="email" autocomplete="email">
<label for="f-zip">${en ? "ZIP code *" : "Code postal *"}</label><input id="f-zip" name="zip" required autocomplete="postal-code">
<label for="f-service">${en ? "Service needed *" : "Service demand\xE9 *"}</label><select id="f-service" name="service" required>${serviceOptions}</select>
<label for="f-msg">${en ? "Message *" : "Message *"}</label><textarea id="f-msg" name="message" rows="4" required minlength="10" autocomplete="off"></textarea>
<label class="consent"><input type="checkbox" name="consent" required> ${en ? "I agree to be contacted about my request." : "J'accepte d'\xEAtre contact\xE9 au sujet de ma demande."}</label>
<p class="f-msg" id="f-err" style="background:#fdecea;color:#a33"></p>
<p class="f-ok" id="f-ok">${en ? "Thanks! We'll call you back during business hours." : "Merci ! Nous vous rappelons pendant les horaires d'ouverture."}</p>
<button class="btn btn-accent" type="submit" id="f-send" style="justify-content:center">${en ? "Send Request" : "Envoyer la demande"}</button>
</form>
<div class="c-info">
<h3 style="font-size:1.2rem">${esc3(config.name)}</h3>
<p>${esc3(config.address)}<br>${esc3(config.city)} ${esc3(config.zip)}</p>
<p><a href="tel:${attr(config.phoneLink)}">${esc3(config.phone)}</a>${config.email ? `<br><a href="mailto:${attr(config.email)}">${esc3(config.email)}</a>` : ""}</p>
${config.hours ? `<p>${esc3(config.hours.weekday)}${config.hours.sat ? `<br>${esc3(config.hours.sat)}` : ""}<br>${esc3(config.hours.sun)}</p>` : ""}
<div class="c-map">${config.mapEmbed ? `<iframe src="${attr(config.mapEmbed)}" loading="lazy" title="${attr(config.name)} location" referrerpolicy="no-referrer-when-downgrade"></iframe>` : ""}<a href="${attr(config.mapUrl)}" target="_blank" rel="noopener" class="btn btn-ghost" style="margin-top:10px;border-color:rgba(255,255,255,.4);color:#fff">${en ? "Open in Google Maps" : "Ouvrir dans Google Maps"}</a></div>
</div>
</div></div></section>
<footer class="footer"><div class="wrap"><div class="foot-grid">
<div><span class="logo" style="color:#fff"><span class="logo-dot" style="background:var(--c-accent)">${esc3(initials(config.name))}</span>${esc3(config.name)}</span><p style="color:rgba(255,255,255,.8);margin-top:10px;max-width:40ch">${esc3(desc)}</p></div>
<div><strong>${en ? "Explore" : "Explorer"}</strong><br><a href="#services">${en ? "Services" : "Services"}</a><br><a href="#projects">${en ? "Projects" : "R\xE9alisations"}</a><br><a href="#faq">FAQ</a><br><a href="/privacy">${en ? "Privacy Policy" : "Politique de confidentialit\xE9"}</a><br><a href="/terms">${en ? "Terms of Service" : "Conditions d'utilisation"}</a></div>
<div><strong>${en ? "Contact" : "Contact"}</strong><br><a href="tel:${attr(config.phoneLink)}">${esc3(config.phone)}</a>${config.email ? `<br><a href="mailto:${attr(config.email)}">${esc3(config.email)}</a>` : ""}<br>${esc3(config.city)} ${esc3(config.zip)}${config.hours ? `<br>${esc3(config.hours.weekday)}` : ""}</div>
</div><div class="foot-bar2">\xA9 ${config.year} ${esc3(config.name)}. ${en ? "All rights reserved." : "Tous droits r\xE9serv\xE9s."}</div></div></footer>
<div class="mobile-bar"><a href="tel:${attr(config.phoneLink)}">${en ? "Call Now" : "Appeler"}</a><a class="mb-quote" href="#contact">${en ? "Get Quote" : "Contact"}</a></div>
<script>
(function(){
"use strict";
var reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var io="IntersectionObserver" in window&&!reduce?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}})},{threshold:.12}):null;
document.querySelectorAll("[data-reveal]").forEach(function(el){io?io.observe(el):el.classList.add("in")});
var nb=document.getElementById("navbar"),last=0;
window.addEventListener("scroll",function(){var y=window.scrollY;if(y>80)nb.style.boxShadow="var(--shadow-2)";else nb.style.boxShadow="none";last=y;},{passive:true});
document.querySelectorAll(".faq-q").forEach(function(btn){btn.addEventListener("click",function(){var open=btn.getAttribute("aria-expanded")==="true";document.querySelectorAll(".faq-q").forEach(function(b){b.setAttribute("aria-expanded","false");b.nextElementSibling.hidden=true;});if(!open){btn.setAttribute("aria-expanded","true");btn.nextElementSibling.hidden=false;}});});
var form=document.getElementById("quote-form");
if(form){form.addEventListener("submit",function(ev){ev.preventDefault();
var err=document.getElementById("f-err"),ok=document.getElementById("f-ok");err.style.display="none";ok.style.display="none";
var d=new FormData(form);
if(String(d.get("website")||"")){ok.style.display="block";form.reset();return;}
if(String(d.get("name")||"").trim().length<2||String(d.get("message")||"").trim().length<10||!d.get("consent")){err.textContent="${en ? "Please fill in the required fields." : "Merci de remplir les champs requis."}";err.style.display="block";return;}
var send=document.getElementById("f-send");send.disabled=true;send.textContent="${en ? "Sending\u2026" : "Envoi\u2026"}";
fetch(form.action,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:d.get("name"),phone:d.get("phone"),email:d.get("email"),zip:d.get("zip"),service:d.get("service"),message:d.get("message"),consent:true,website:d.get("website")})}).then(function(r){return r.json()}).then(function(j){if(j.ok){ok.style.display="block";form.reset();}else{err.textContent=(j.errors&&j.errors[0])||"${en ? "Something went wrong \u2014 call us instead." : "Une erreur est survenue \u2014 appelez-nous."}";err.style.display="block";}}).catch(function(){err.textContent="${en ? "Network error \u2014 please call us." : "Erreur r\xE9seau \u2014 appelez-nous."}";err.style.display="block";}).finally(function(){send.disabled=false;send.textContent="${en ? "Send Request" : "Envoyer la demande"}";});
});}
})();
</script>
</body>
</html>`;
}
var esc3, attr, SHARED_CSS, VERCEL_JSON;
var init_bundle = __esm({
  "src/lib/bundle.ts"() {
    "use strict";
    esc3 = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    attr = (s) => esc3(s).replace(/&#39;/g, "%27");
    SHARED_CSS = `
:root{--primary:${"var(--c-primary)"};--accent:${"var(--c-accent)"};--radius-sm:6px;--radius-md:14px;--radius-lg:24px;--radius-pill:999px;--shadow-1:0 2px 8px rgba(10,20,40,.06);--shadow-2:0 8px 24px rgba(10,20,40,.12);--shadow-3:0 16px 48px rgba(10,20,40,.18)}
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:Inter,system-ui,sans-serif;font-size:1.05rem;line-height:1.7;color:#1c2733;background:#fff;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%;height:auto;display:block}
.page{max-width:860px;margin:0 auto;padding:48px 24px 80px}
.page h1{font-size:clamp(1.9rem,3.4vw,3rem);line-height:1.15;letter-spacing:-.02em;color:#12294b;text-wrap:balance}
.page h2{font-size:clamp(1.25rem,2vw,1.6rem);color:#12294b;margin:32px 0 10px}
.page p,.page li{max-width:68ch}
.page ul{padding-left:22px;margin:12px 0}
.page p{margin:12px 0}
.muted{color:#5a6b7d}
.top{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.92);backdrop-filter:blur(12px);border-bottom:1px solid rgba(18,41,75,.08)}
.top-in{max-width:1120px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:16px}
.logo{display:flex;align-items:center;gap:10px;font-weight:800;color:#12294b;letter-spacing:-.01em}
.logo-dot{width:30px;height:30px;border-radius:8px;background:var(--c-primary);color:#fff;display:flex;align-items:center;justify-content:center;font-size:.8rem;font-weight:800}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:var(--radius-pill);font-weight:700;font-size:.95rem;transition:transform .2s ease,box-shadow .2s ease;min-height:44px}
.btn-accent{background:var(--c-accent);color:#fff;box-shadow:var(--shadow-1)}
.btn-accent:hover{transform:translateY(-2px);box-shadow:var(--shadow-2)}
.btn-ghost{border:1.5px solid rgba(18,41,75,.25);color:#12294b}
.btn-ghost:hover{border-color:var(--c-accent);color:var(--c-accent)}
.foot{background:var(--c-primary);color:#fff;margin-top:64px;padding:48px 24px 32px}
.foot-in{max-width:1120px;margin:0 auto;display:grid;gap:24px}
.foot a{color:rgba(255,255,255,.85)}
.foot a:hover{color:var(--c-accent)}
.foot-bar{max-width:1120px;margin:32px auto 0;padding-top:16px;border-top:1px solid rgba(255,255,255,.14);font-size:.85rem;color:rgba(255,255,255,.65)}
.legal-toc{background:#f6f8fc;border:1px solid rgba(18,41,75,.08);border-radius:var(--radius-md);padding:18px 22px;margin:20px 0}
.legal-toc a{color:#1553b8}
:focus-visible{outline:3px solid var(--c-accent);outline-offset:2px;border-radius:4px}
@media(max-width:640px){.page{padding:32px 18px 64px}.foot{padding:36px 18px 24px}}
`;
    VERCEL_JSON = JSON.stringify({ cleanUrls: true }, null, 2) + "\n";
  }
});

// examples/versions-comparison/generate.ts
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");

// tests/spec-fixture.ts
var specFixture = {
  lang: "fr",
  dir: "ltr",
  businessModel: "contractor",
  palette: {
    primary: "#112233",
    accent: "#ff7a1a",
    neutralBg: "#f6f8fc",
    textDark: "#101828",
    textLight: "#ffffff"
  },
  fontPairing: "inter+cabinet",
  borderRadius: "soft",
  homeSections: [
    {
      type: "hero",
      headline: "Plomberie fiable \xE0 Dallas, jour et nuit",
      subheadline: "Interventions rapides, devis clair et travail garanti par des plombiers licenci\xE9s.",
      primaryCta: { label: "Appeler maintenant", action: "call" },
      secondaryCta: { label: "Voir nos services", action: "scroll" },
      chips: ["Devis gratuit", "24/7", "Garantie 2 ans"],
      style: "split"
    },
    {
      type: "services",
      title: "Nos services",
      layout: "grid-3",
      items: [
        { title: "R\xE9paration de fuites", slug: "reparation-fuites", shortDesc: "D\xE9tection et r\xE9paration rapide de fuites.", icon: "wrench" },
        { title: "D\xE9bouchage", slug: "debouchage", shortDesc: "Canalisations d\xE9bouch\xE9es le jour m\xEAme.", icon: "droplet" },
        { title: "Chauffe-eau", slug: "chauffe-eau", shortDesc: "Installation et r\xE9paration de chauffe-eau.", icon: "flame" }
      ]
    },
    {
      type: "faq",
      title: "Questions fr\xE9quentes",
      items: [
        { question: "Intervenez-vous le week-end ?", answer: "Oui, nous sommes disponibles 7 jours sur 7, y compris les jours f\xE9ri\xE9s." },
        { question: "Le devis est-il gratuit ?", answer: "Oui, le d\xE9placement et le devis sont gratuits et sans engagement." },
        { question: "Combien de temps pour une intervention ?", answer: "La plupart des interventions sont r\xE9alis\xE9es le jour m\xEAme de votre appel." },
        { question: "Travaillez-vous avec des assurances ?", answer: "Oui, nous fournissons toutes les factures n\xE9cessaires \xE0 votre remboursement." }
      ]
    },
    {
      type: "about",
      title: "\xC0 propos",
      paragraphs: ["Notre \xE9quipe intervient \xE0 Dallas depuis plus de quinze ans avec des plombiers licenci\xE9s et assur\xE9s."],
      highlights: [
        { value: "15+", label: "ann\xE9es d'exp\xE9rience" },
        { value: "4.8", label: "note Google" }
      ]
    },
    {
      type: "contact",
      title: "Contactez-nous",
      formFields: ["name", "phone", "message"],
      showMap: true
    }
  ],
  servicePages: [
    {
      slug: "reparation-fuites",
      title: "R\xE9paration de fuites",
      metaDescription: "R\xE9paration de fuites \xE0 Dallas avec devis clair et garantie.",
      heroSubtitle: "Une fuite ? Nous la localisons et la r\xE9parons le jour m\xEAme.",
      paragraphs: ["Les fuites non trait\xE9es causent des d\xE9g\xE2ts co\xFBteux.", "Notre \xE9quipe intervient rapidement avec un devis transparent."],
      bullets: ["Intervention rapide", "Devis gratuit", "Travail garanti"],
      cta: { label: "Appeler maintenant", action: "call" },
      relatedServices: ["debouchage"]
    },
    {
      slug: "debouchage",
      title: "D\xE9bouchage de canalisations",
      metaDescription: "D\xE9bouchage de canalisations \xE0 Dallas, sans d\xE9g\xE2t, le jour m\xEAme.",
      heroSubtitle: "Canalisation bouch\xE9e ? Nous la d\xE9bouchons proprement.",
      paragraphs: ["Un \xE9vier qui refoule ou des toilettes bouch\xE9es g\xE2chent la journ\xE9e.", "Nous utilisons le bon outil sans ab\xEEmer vos installations."],
      bullets: ["Sans d\xE9g\xE2t", "Le jour m\xEAme", "Prix transparent"],
      cta: { label: "Demander un devis", action: "form" },
      relatedServices: ["reparation-fuites"]
    },
    {
      slug: "chauffe-eau",
      title: "Chauffe-eau",
      metaDescription: "R\xE9paration et installation de chauffe-eau \xE0 Dallas, toutes marques.",
      heroSubtitle: "Plus d'eau chaude ? Nous r\xE9parons ou rempla\xE7ons votre chauffe-eau.",
      paragraphs: ["Un chauffe-eau en panne laisse tout le foyer sans eau chaude.", "Nous diagnostiquons vite et proposons la solution la plus \xE9conomique."],
      bullets: ["Toutes marques", "Installation incluse", "Garantie constructeur"],
      cta: { label: "Appeler un technicien", action: "call" },
      relatedServices: ["reparation-fuites", "debouchage"]
    }
  ],
  aboutPage: {
    metaTitle: "\xC0 propos \u2014 Plomberie Dallas",
    metaDescription: "D\xE9couvrez notre \xE9quipe de plombiers licenci\xE9s \xE0 Dallas.",
    story: ["Fond\xE9e \xE0 Dallas, notre entreprise met l'artisanat et la transparence au c\u0153ur de chaque intervention.", "Nos plombiers sont form\xE9s en continu aux nouvelles normes."],
    mission: "Offrir une plomberie honn\xEAte et durable \xE0 chaque foyer de Dallas.",
    values: [
      { title: "Honn\xEAtet\xE9", desc: "Un devis clair avant chaque intervention." },
      { title: "R\xE9activit\xE9", desc: "Une r\xE9ponse rapide, sept jours sur sept." },
      { title: "Qualit\xE9", desc: "Un travail garanti et durable." }
    ],
    teamNote: "Une \xE9quipe locale, joignable et \xE0 votre \xE9coute."
  },
  privacyPage: {
    title: "Politique de confidentialit\xE9",
    lastUpdated: "2026-11-18",
    sections: [
      { heading: "Donn\xE9es collect\xE9es", content: "Nous collectons uniquement les donn\xE9es n\xE9cessaires \xE0 la r\xE9ponse \xE0 votre demande." },
      { heading: "Utilisation", content: "Vos donn\xE9es servent exclusivement \xE0 traiter votre demande de devis ou d'intervention." },
      { heading: "Conservation", content: "Vos donn\xE9es sont conserv\xE9es pendant la dur\xE9e strictement n\xE9cessaire \xE0 la relation commerciale." }
    ]
  },
  termsPage: {
    title: "Conditions g\xE9n\xE9rales",
    lastUpdated: "2026-11-18",
    sections: [
      { heading: "Prestations", content: "Les prestations sont r\xE9alis\xE9es selon le devis accept\xE9 par le client." },
      { heading: "Devis", content: "Tout devis est gratuit et sans engagement avant la r\xE9alisation des travaux." },
      { heading: "Garantie", content: "Nos interventions sont garanties deux ans pi\xE8ces et main-d'\u0153uvre." }
    ]
  },
  metaTitle: "Plomberie Dallas \u2014 D\xE9pannage 24/7",
  metaDescription: "Plomberie fiable \xE0 Dallas : d\xE9pannage, d\xE9bouchage et chauffe-eau avec devis gratuit.",
  ogDescription: "Une \xE9quipe de plombiers licenci\xE9s \xE0 Dallas, disponible sept jours sur sept."
};
var premiumSpecFixture = {
  ...specFixture,
  design: { styleGuide: "calendly-navy", hero: "immersive-full", motion: "balanced", paletteMode: "guide" },
  homeSections: specFixture.homeSections.map((s) => s.type === "hero" ? { ...s, style: "immersive", eyebrow: "Plomberie premium" } : s)
};
var specSheet = {
  BUSINESS_NAME: "Test Co",
  BUSINESS_TYPE: "plumbing",
  SCHEMA_TYPE: "Plumber",
  TAGLINE: "Dallas Plumbing Done Right",
  DESCRIPTION: "Residential plumbing in Dallas.",
  CITY: "Dallas",
  COUNTRY: "United States",
  ADDRESS: "1 Main St",
  ZIP: "75201",
  PHONE: "+1 469-555-3810",
  EMAIL: "contact@test.co",
  LANG: "fr",
  LANG_DIR: "ltr",
  CURRENCY: "USD",
  HOURS_WEEKDAY: "Mon-Fri 8-6",
  HOURS_SAT: "Sat 9-2",
  HOURS_SUN: "Closed",
  GOOGLE_RATING: "4.8",
  REVIEW_COUNT: "64",
  SERVICES: "[]",
  PRIMARY_COLOR: "#112233",
  ACCENT_COLOR: "#ff7a1a",
  STYLE: "bold"
};

// examples/versions-comparison/generate.ts
init_render();

// src/lib/site-template.ts
init_niches();
function hexToRgb2(hex) {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
}
function shade(hex, pct) {
  const [r, g, b] = hexToRgb2(hex);
  const t = pct < 0 ? 0 : 255;
  const p = Math.abs(pct) / 100;
  const f = (c) => Math.round((t - c) * p + c);
  return `#${[f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}
function alpha(hex, a) {
  const [r, g, b] = hexToRgb2(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function esc2(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function reviewCountInt(v) {
  return parseInt((v || "").replace(/[^\d]/g, "")) || 0;
}
function generateSiteHtml(d) {
  const niche = findNiche(d.BUSINESS_TYPE ?? "");
  const rtl = d.LANG_DIR === "rtl";
  const primaryBase = d.PRIMARY_COLOR || niche.primary;
  const accentBase = d.ACCENT_COLOR || niche.accent;
  const neutral = d.NEUTRAL_BG || niche.neutralBg;
  const seedStr = `${d.BUSINESS_NAME ?? ""}|${d.CITY ?? ""}|${d.SECTOR ?? d.BUSINESS_TYPE ?? ""}`;
  let seedNum = 0;
  for (let i = 0; i < seedStr.length; i++) seedNum = seedNum * 31 + seedStr.charCodeAt(i) >>> 0;
  const tint = seedNum % 21 - 10;
  const primary = shade(primaryBase, tint);
  const accent = shade(accentBase, -tint * 0.8);
  const font = d.DISPLAY_FONT || niche.displayFont;
  const tel = d.PHONE_LINK || "";
  const name = esc2(d.BUSINESS_NAME);
  const city = esc2(d.CITY || "");
  const rating = parseFloat(d.GOOGLE_RATING || "0") || 0;
  const reviews = reviewCountInt(d.REVIEW_COUNT);
  const hasReviews = rating > 0 && reviews > 0;
  const hours = d.HOURS_WEEKDAY || "";
  const title = `${d.BUSINESS_NAME} \u2014 ${niche.label} \xE0 ${d.CITY}`.slice(0, 58);
  const metaDesc = `${d.BUSINESS_NAME}, ${niche.label.toLowerCase()} \xE0 ${d.CITY}.${hasReviews ? ` ${d.GOOGLE_RATING}/5 \xB7 ${d.REVIEW_COUNT} avis publics.` : ""} ${d.TAGLINE}. Appel : ${d.PHONE}.`.slice(0, 158);
  const servicesHtml = niche.services.map((s, i) => `
      <div class="service-card" data-aos="fade-up" data-aos-delay="${i % 3 * 100}">
        <div class="service-icon-wrap"><i data-lucide="${s.icon}"></i></div>
        <h3>${esc2(s.title)}</h3>
        <p>${esc2(s.desc)}</p>
        <a href="#contact" class="service-link">Demander ce service <i data-lucide="arrow-right"></i></a>
      </div>`).join("");
  const galleryUrls = (d.GALLERY_IMAGE_URLS || "").split("|").map((s) => s.trim()).filter(Boolean);
  const heroImg = d.HERO_IMAGE_URL || d.IMAGE_FALLBACK_URL || galleryUrls[0] || d.ABOUT_IMAGE_URL || "";
  const aboutImg = d.ABOUT_IMAGE_URL || heroImg;
  const fallbackImg = esc2(d.IMAGE_FALLBACK_URL || heroImg || aboutImg || "");
  const mapsLink = d.MAPS_LINK || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([d.BUSINESS_NAME, d.ADDRESS, d.CITY, d.ZIP].filter(Boolean).join(" "))}`;
  const mapSrc = d.MAPS_EMBED || `https://www.google.com/maps?q=${encodeURIComponent([d.ADDRESS, d.CITY, d.ZIP].filter(Boolean).join(" "))}&output=embed`;
  const galleryHtml = niche.gallery.map((g, i) => {
    const c = i % 3 === 0 ? primary : i % 3 === 1 ? accent : shade(primary, 25);
    const photo = galleryUrls[i] || aboutImg || heroImg;
    const img = photo ? `<img class="gallery-photo" src="${esc2(photo)}" alt="${esc2(name)} \u2014 ${esc2(g.title)}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${fallbackImg}'">` : "";
    return `
      <div class="gallery-item" data-aos="fade-up" data-aos-delay="${i % 3 * 80}">
        <div class="gallery-placeholder has-photo" style="--card-accent:${c}">
          ${img}
          <div class="gallery-icon"><i data-lucide="${g.icon}"></i></div>
          <div class="gallery-info"><h4>${esc2(g.title)}</h4><p>${esc2(g.desc)}</p></div>
          <div class="gallery-tag">${esc2(g.tag)}</div>
        </div>
      </div>`;
  }).join("");
  const isEn = (d.LANG || "fr").startsWith("en");
  const publicReviewsLabel = isEn ? "public reviews on Google" : "avis publics sur Google";
  const starFull = `<svg class="t-star" viewBox="0 0 24 24" width="22" height="22" fill="#FBBC04" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>`;
  const starLine = `<svg class="t-star" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#FBBC04" stroke-width="1.6" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>`;
  const ratingVal = Number(d.GOOGLE_RATING) || 0;
  const starRow = [1, 2, 3, 4, 5].map((i) => i <= Math.round(ratingVal) ? starFull : starLine).join("");
  const gScore = hasReviews ? `<div class="t-note">${d.GOOGLE_RATING}<span>/5</span></div>
       <div class="t-stars" aria-label="${d.GOOGLE_RATING} sur 5 \xE9toiles">${starRow}</div>
       <div class="t-count">${d.REVIEW_COUNT} ${publicReviewsLabel}</div>` : `<div class="t-kicker">${isEn ? "Your review matters" : "Votre avis compte"}</div>`;
  const reputationHtml = `
    <div class="reviews-grid">
      <div class="t-card" data-aos="zoom-in">
        <div class="t-head">
          ${hasReviews ? `<div class="t-gbadge" aria-hidden="true">G</div>` : `<div class="t-gbadge t-gbadge-line" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg></div>`}
          <div class="t-score">${gScore}</div>
        </div>
        <p class="t-copy">${hasReviews ? isEn ? `The reputation of ${name} is public on Google: ${d.GOOGLE_RATING}/5 from ${d.REVIEW_COUNT} reviews.` : `La r\xE9putation de ${name} se lit sur sa fiche Google : ${d.GOOGLE_RATING}/5 sur ${d.REVIEW_COUNT} avis publics.` : isEn ? "We are a young business: no numbers to show off, just a service to prove." : "Jeune enseigne : pas de chiffres \xE0 brandir, un service \xE0 prouver."}</p>
        <div class="t-actions">
          <a href="${mapsLink}" target="_blank" rel="noopener" class="btn btn-primary"><i data-lucide="star"></i> ${isEn ? "See on Google" : "Voir sur Google"}</a>
        </div>
      </div>
      <div class="t-card" data-aos="zoom-in" data-aos-delay="120">
        <div class="t-head">
          <div class="t-gbadge t-gbadge-line" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
          <div class="t-score"><div class="t-note" style="font-size:1.4rem">100%</div><div class="t-count">${isEn ? "verifiable reviews" : "avis v\xE9rifiables"}</div></div>
        </div>
        <p class="t-copy">${isEn ? "Every review is public and readable in one click on our Google listing. No screenshot, no invented testimonial." : "Chaque avis est public et lisible en un clic sur notre fiche Google. Aucune capture d'\xE9cran, aucun t\xE9moignage invent\xE9."}</p>
        <div class="t-actions">
          <a href="${mapsLink}" target="_blank" rel="noopener" class="btn btn-outline"><i data-lucide="pen-line"></i> ${isEn ? "Write a review" : "\xC9crire un avis"}</a>
        </div>
      </div>
      <div class="t-card" data-aos="zoom-in" data-aos-delay="240">
        <div class="t-head">
          <div class="t-gbadge t-gbadge-line" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
          <div class="t-score"><div class="t-note" style="font-size:1.4rem">24h</div><div class="t-count">${isEn ? "response time" : "d\xE9lai de r\xE9ponse"}</div></div>
        </div>
        <p class="t-copy">${isEn ? "Each request gets a personal answer within 24 business hours. For emergencies, call us directly." : "Chaque demande re\xE7oit une r\xE9ponse personnelle sous 24h ouvr\xE9es. Pour les urgences, appelez-nous directement."}</p>
        <div class="t-actions">
          <a href="tel:${tel}" class="btn btn-dark"><i data-lucide="phone"></i> ${esc2(d.PHONE)}</a>
        </div>
      </div>
    </div>
    <div class="reviews-more-wrap" data-aos="fade-up">
      <a href="${mapsLink}" target="_blank" rel="noopener" class="reviews-more">${isEn ? "See more reviews on Google Maps" : "Voir plus d'avis sur Google Maps"} <i data-lucide="arrow-up-right"></i></a>
    </div>`;
  const faqItems = niche.faq.slice(0, 8);
  const faqCol = (items) => items.map((f) => `
        <div class="faq-item">
          <button type="button" class="faq-question"><span>${esc2(f.q)}</span><i data-lucide="chevron-down"></i></button>
          <div class="faq-answer"><p>${esc2(f.a)}</p></div>
        </div>`).join("");
  const half = Math.ceil(faqItems.length / 2);
  const guaranteesHtml = niche.guarantees.map((g, i) => `
      <div class="guarantee-card" data-aos="fade-up" data-aos-delay="${i * 80}">
        <div class="guarantee-icon"><i data-lucide="${g.icon}"></i></div>
        <h3>${esc2(g.title)}</h3><p>${esc2(g.desc)}</p>
      </div>`).join("");
  const processHtml = niche.process.map((p, i) => `
      <div class="process-step" data-aos="fade-up" data-aos-delay="${i * 100}">
        <div class="process-num">${String(i + 1).padStart(2, "0")}</div>
        <h3>${esc2(p.title)}</h3><p>${esc2(p.desc)}</p>
      </div>`).join("");
  const marqueeParts = [
    `\u260E ${esc2(d.PHONE)}`,
    `&ensp;\xB7&ensp;${esc2(d.ADDRESS)}, ${city}`,
    hours ? `&ensp;\xB7&ensp;${esc2(hours)}` : "",
    hasReviews ? `&ensp;\xB7&ensp;\u2605 ${d.GOOGLE_RATING}/5 \u2014 ${d.REVIEW_COUNT} ${publicReviewsLabel}` : "",
    d.TAGLINE ? `&ensp;\xB7&ensp;${d.TAGLINE ? esc2(d.TAGLINE) : ""}` : ""
  ].filter(Boolean);
  const marquee = marqueeParts.join("") + "&ensp;\xB7&ensp;";
  const marqueeTrack = marquee.repeat(4);
  const COUNTRY_CODES = { France: "FR", Maroc: "MA", "United States": "US", USA: "US", "United Kingdom": "GB" };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": d.SCHEMA_TYPE || "LocalBusiness",
    name: d.BUSINESS_NAME,
    description: (d.DESCRIPTION || "").slice(0, 200),
    image: d.HERO_IMAGE_URL,
    telephone: d.PHONE,
    address: { "@type": "PostalAddress", streetAddress: d.ADDRESS, addressLocality: d.CITY, postalCode: d.ZIP, addressCountry: COUNTRY_CODES[d.COUNTRY] ?? "FR" },
    geo: { "@type": "GeoCoordinates", latitude: d.LAT, longitude: d.LNG }
  };
  if (hasReviews) jsonLd.aggregateRating = { "@type": "AggregateRating", ratingValue: d.GOOGLE_RATING, reviewCount: String(reviews), bestRating: "5" };
  if (d.PAYMENT) jsonLd.paymentAccepted = d.PAYMENT;
  jsonLd.priceRange = "$$";
  jsonLd.currenciesAccepted = d.CURRENCY;
  if (d.EMAIL && d.EMAIL !== "none") jsonLd.email = d.EMAIL;
  const lang = (d.LANG || "fr").startsWith("en") ? "en" : "fr";
  const nicheLabel = lang === "en" ? niche.labelEn : niche.label;
  const T = lang === "en" ? {
    menu: "Menu",
    services: "Services",
    about: "About",
    work: "Our work",
    faq: "FAQ",
    contact: "Contact",
    publicReviews: "public reviews on Google",
    callNow: "Call now",
    directions: "Directions",
    ourServices: "Our services",
    servicesH2: "Everything you need, done right",
    servicesSub: "A complete offering built to last: proven techniques, professional equipment and finishes checked one by one.",
    teamAtWork: (n) => `The ${n} team at work`,
    googleRating: "Google rating",
    acrossReviews: (n) => `across ${n} reviews`,
    aboutLabel: "About",
    aboutH2: "Craftsmanship first, customers at the center",
    aboutBody: (c) => `Based in ${c}, we built our reputation client by client: word of mouth, Google reviews and loyal regulars. No empty talk \u2014 clean work, prices quoted up front and a team that knows every regular by name.`,
    talkToTeam: "Talk to the team",
    findUs: "Find us",
    statGoogleRating: "Google rating",
    statPublicReviews: "Public reviews",
    statServiceArea: "Service area",
    statDirect: "Direct",
    statHours: "Hours",
    statLocalBusiness: "Local business",
    processLabel: "How it works",
    processH2: "Your journey, step by step",
    processSub: "A simple, transparent process from the first call to after-service follow-up.",
    galleryLabel: "Our work",
    galleryH2: "The work speaks for itself",
    reputationLabel: "Reputation",
    reputationH2: "What their clients say, on Google",
    guaranteesLabel: "Our commitments",
    guaranteesH2: "Written guarantees, not promises",
    faqLabel: "Common questions",
    faqH2: "What everyone asks us",
    ctaH2: "Have a project? Let's talk now.",
    ctaSub: "A clear answer, a free quote and a team ready to serve you.",
    contactLabel: "Contact",
    contactH2: "Drop by or give us a call",
    contactDetails: "Contact details",
    directCall: "Direct call, quick answer",
    reply24: "Reply within 24 business hours",
    seeGoogle: "See our Google listing",
    formH3: "Send a message",
    formSub: "A personal reply within 24 business hours. For emergencies, call directly.",
    fullName: "Full name *",
    yourName: "Your name",
    phone: "Phone",
    phonePlaceholder: "+1 (555) 000-0000",
    yourRequest: "Your request *",
    requestPlaceholder: "Describe what you need in a few words...",
    consent: "I agree that my data may be used to process my request. *",
    submit: "Send my request",
    errName: "Please enter your name",
    errPhone: "Invalid number",
    errMsg: "Tell us what you need in a few words",
    errConsent: "Your consent is required to continue",
    sending: "Sending...",
    sent: "Message sent!",
    sentSub: "We'll reply within 24 business hours.",
    sendErr: "Something went wrong. Please call us directly at ",
    navigation: "Navigation",
    information: "Information",
    legal: "Legal notice",
    privacy: "Privacy policy",
    allRights: "All rights reserved.",
    crafted: "Website crafted with care.",
    legalBody: (n, a) => `<p><strong>${n}</strong> \u2014 ${nicheLabel}<br>${a}</p><p>This website is published by ${n} as part of its commercial activity. All content (text, visuals, logo) is the exclusive property of the business and may not be reproduced without written permission.</p><p>Publication director: the business owner. Hosting: professional cloud hosting platform.</p>`,
    privacyBody: `<p>Data submitted through the contact form (name, phone, message) is used solely to answer your request. It is never sold or shared with third parties.</p><p>Retention: your data is kept for the time needed to process your request, then deleted. Under applicable regulations, you have the right to access, rectify and delete it: a simple call or message is enough.</p><p>This website uses no advertising tracking cookies. The embedded Google Maps map is subject to Google's terms.</p>`,
    certifiedQuality: "Certified quality",
    quickReply: "Quick response",
    andAround: (c) => `${c} and surrounding areas`,
    onGoogle: (r) => `${r}/5 on Google`,
    proudlyServing: (c, l) => `Trusted ${l} in ${c} \u2014 quality work, fair prices, a team that shows up on time.`,
    inCity: (c, l) => `${l} in ${c}`,
    footerLine: (c, l, r) => `Trusted ${l} in ${c}. Google rating ${r}/5.`,
    call: (n) => `Call ${n}`
  } : {
    menu: "Menu",
    services: "Services",
    about: "\xC0 propos",
    work: "R\xE9alisations",
    faq: "FAQ",
    contact: "Contact",
    publicReviews: "avis publics sur Google",
    callNow: "Appeler maintenant",
    directions: "Itin\xE9raire",
    ourServices: "Nos services",
    servicesH2: "Tout ce qu'il faut, fait comme il faut",
    servicesSub: "Une offre compl\xE8te pens\xE9e pour durer : techniques \xE9prouv\xE9es, mat\xE9riel professionnel et finitions contr\xF4l\xE9es une \xE0 une.",
    teamAtWork: (n) => `L'\xE9quipe ${n} au travail`,
    googleRating: "note Google",
    acrossReviews: (n) => `sur ${n} avis`,
    aboutLabel: "\xC0 propos",
    aboutH2: "Le m\xE9tier avant tout, le client au centre",
    aboutBody: (c) => `Install\xE9s \xE0 ${c}, nous avons construit notre r\xE9putation client apr\xE8s client : bouche-\xE0-oreille, avis Google et fid\xE9lit\xE9. Pas de discours creux \u2014 un travail propre, des prix annonc\xE9s \xE0 l'avance et une \xE9quipe qui conna\xEEt chacun de ses habitu\xE9s.`,
    talkToTeam: "Parler \xE0 l'\xE9quipe",
    findUs: "Nous trouver",
    statGoogleRating: "Note Google",
    statPublicReviews: "Avis publics",
    statServiceArea: "Zone desservie",
    statDirect: "Direct",
    statHours: "Horaires",
    statLocalBusiness: "Entreprise locale",
    processLabel: "Comment \xE7a se passe",
    processH2: "Votre parcours, \xE9tape par \xE9tape",
    processSub: "Un d\xE9roul\xE9 simple et transparent, du premier appel au suivi apr\xE8s prestation.",
    galleryLabel: "R\xE9alisations",
    galleryH2: "Le travail parle de lui-m\xEAme",
    reputationLabel: "R\xE9putation",
    reputationH2: "Ce que disent ses clients, sur Google",
    guaranteesLabel: "Nos engagements",
    guaranteesH2: "Des garanties \xE9crites, pas des promesses",
    faqLabel: "Questions fr\xE9quentes",
    faqH2: "Ce que tout le monde nous demande",
    ctaH2: "Un projet ? Parlons-en maintenant.",
    ctaSub: "Un r\xE9ponse claire, un devis gratuit et une \xE9quipe disponible pour vous servir.",
    contactLabel: "Contact",
    contactH2: "Passez nous voir ou appelez-nous",
    contactDetails: "Coordonn\xE9es",
    directCall: "Appel direct, r\xE9ponse rapide",
    reply24: "R\xE9ponse sous 24h ouvr\xE9es",
    seeGoogle: "Consultables sur notre fiche Google",
    formH3: "Envoyer un message",
    formSub: "R\xE9ponse personnalis\xE9e sous 24h ouvr\xE9es. Pour les urgences, appelez directement.",
    fullName: "Nom complet *",
    yourName: "Votre nom",
    phone: "T\xE9l\xE9phone",
    phonePlaceholder: "+33 6 00 00 00 00",
    yourRequest: "Votre demande *",
    requestPlaceholder: "D\xE9crivez votre besoin en quelques mots...",
    consent: "J'accepte que mes donn\xE9es soient utilis\xE9es pour traiter ma demande. *",
    submit: "Envoyer ma demande",
    errName: "Merci d'indiquer votre nom",
    errPhone: "Num\xE9ro invalide",
    errMsg: "D\xE9crivez votre demande en quelques mots",
    errConsent: "Votre accord est n\xE9cessaire pour continuer",
    sending: "Envoi en cours...",
    sent: "Message envoy\xE9 !",
    sentSub: "Nous vous r\xE9pondons sous 24h ouvr\xE9es.",
    sendErr: "Une erreur est survenue. Appelez-nous directement au ",
    navigation: "Navigation",
    information: "Informations",
    legal: "Mentions l\xE9gales",
    privacy: "Politique de confidentialit\xE9",
    allRights: "Tous droits r\xE9serv\xE9s.",
    crafted: "Site r\xE9alis\xE9 avec soin.",
    legalBody: (n, a) => `<p><strong>${n}</strong> \u2014 ${nicheLabel}<br>${a}</p><p>Ce site est \xE9dit\xE9 par ${n} dans le cadre de son activit\xE9 commerciale. L'ensemble des contenus (textes, visuels, logo) est la propri\xE9t\xE9 exclusive de l'\xE9tablissement et ne peut \xEAtre reproduit sans autorisation \xE9crite.</p><p>Directeur de la publication : le g\xE9rant de l'\xE9tablissement. H\xE9bergement : plateforme d'h\xE9bergement cloud professionnelle.</p>`,
    privacyBody: `<p>Les donn\xE9es transmises via le formulaire de contact (nom, t\xE9l\xE9phone, message) sont utilis\xE9es exclusivement pour r\xE9pondre \xE0 votre demande. Elles ne sont ni c\xE9d\xE9es, ni vendues \xE0 des tiers.</p><p>Conservation : vos donn\xE9es sont conserv\xE9es le temps du traitement de la demande, puis supprim\xE9es. Conform\xE9ment \xE0 la r\xE9glementation en vigueur, vous disposez d'un droit d'acc\xE8s, de rectification et de suppression : un simple appel ou message suffit.</p><p>Ce site n'utilise pas de cookies de suivi publicitaire. La carte Google Maps int\xE9gr\xE9e est soumise aux conditions de Google.</p>`,
    certifiedQuality: "Qualit\xE9 certifi\xE9e",
    quickReply: "R\xE9ponse rapide",
    andAround: (c) => `${c} et alentours`,
    onGoogle: (r) => `${r}/5 sur Google`,
    proudlyServing: (c, l) => `${l} \xE0 ${c} \u2014 ${niche.trustBadges.join(", ").toLowerCase()}.`,
    inCity: (c, l) => `${l} \xE0 ${c}`,
    footerLine: (c, l, r) => `${l} de confiance \xE0 ${c}. ${niche.trustBadges.join(" \xB7 ")}. Note Google ${r}/5.`,
    call: (n) => `Appeler ${n}`
  };
  const trustHtml = niche.trustBadges.map((t) => `<span><i data-lucide="shield-check"></i> ${esc2(t)}</span>`).join("");
  const trustBar2 = [
    ["shield-check", niche.trustBadges[0] ?? T.certifiedQuality],
    ["timer", T.quickReply],
    ["star", T.onGoogle(d.GOOGLE_RATING)],
    ["map-pin", T.andAround(city)]
  ].map(([i, t]) => `<div class="trust-item"><i data-lucide="${i}"></i><span>${esc2(t)}</span></div>`).join("");
  return `<!DOCTYPE html>
<html lang="${d.LANG || "fr"}"${rtl ? ' dir="rtl"' : ""}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc2(title)}</title>
<meta name="description" content="${esc2(metaDesc)}">
<meta name="robots" content="index,follow">
<meta property="og:title" content="${esc2(title)}">
<meta property="og:description" content="${esc2(metaDesc)}">
<meta property="og:image" content="${d.HERO_IMAGE_URL}">
<meta property="og:type" content="website">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<style>
:root{
  --primary:${primary}; --primary-dark:${shade(primary, -15)}; --primary-light:${shade(primary, 20)};
  --accent:${accent}; --accent-dark:${shade(accent, -15)}; --neutral:${neutral};
  --text-dark:#111; --text-mid:#444; --text-light:#888; --white:#fff; --card-bg:#fff;
  --section-alt:${shade(neutral, -3)}; --border:rgba(0,0,0,.08);
  --shadow-sm:0 2px 8px rgba(0,0,0,.07),0 1px 3px rgba(0,0,0,.05);
  --shadow-md:0 8px 32px rgba(0,0,0,.10),0 2px 8px rgba(0,0,0,.06);
  --shadow-lg:0 24px 64px rgba(0,0,0,.13),0 8px 24px rgba(0,0,0,.08);
  --shadow-accent:0 8px 32px ${alpha(accent, 0.35)};
  --radius-sm:8px; --radius-md:14px; --radius-lg:22px; --radius-xl:32px;
  --font-display:'${font}',serif; --font-body:'Inter',sans-serif;
  --transition:all .35s cubic-bezier(.16,1,.3,1);
  --container:min(1200px,92vw); --section-pad:clamp(60px,8vw,120px);
  --ease-out:cubic-bezier(.16,1,.3,1);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{font-family:var(--font-body);color:var(--text-dark);background:var(--white);line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%}
.container{width:var(--container);margin:0 auto}
.section{padding:var(--section-pad) 0;position:relative}
.section-alt{background:var(--section-alt)}
h2{font-family:var(--font-display);font-size:clamp(2rem,4.5vw,3rem);line-height:1.15;margin-bottom:14px;color:var(--text-dark)}
.section-sub{color:var(--text-mid);max-width:640px;font-size:1.05rem}
.section-label{display:inline-flex;align-items:center;gap:8px;color:var(--accent);font-weight:700;font-size:.8rem;letter-spacing:.14em;text-transform:uppercase;margin-bottom:16px}
.section-label::before{content:'';width:28px;height:2px;background:var(--accent);border-radius:2px}
[data-aos]{opacity:0;transition:opacity .7s var(--ease-out),transform .7s var(--ease-out)}
[data-aos="fade-up"]{transform:translateY(40px)}[data-aos="fade-down"]{transform:translateY(-40px)}
[data-aos="fade-right"]{transform:translateX(-40px)}[data-aos="fade-left"]{transform:translateX(40px)}
[data-aos="zoom-in"]{transform:scale(.9)}
[data-aos].aos-animate{opacity:1;transform:translate(0) scale(1)}
/* TOPBAR */
#topbar{background:var(--primary);color:rgba(255,255,255,.85);font-size:12.5px;overflow:hidden;position:relative;z-index:60}
.marquee{display:flex;white-space:nowrap;animation:marquee 30s linear infinite;padding:8px 0;width:max-content}
@keyframes marquee{to{transform:translateX(-50%)}}
/* NAVBAR */
#navbar{position:fixed;top:32px;left:0;right:0;z-index:50;padding:18px 0;transition:var(--transition)}
#navbar.transparent-only{top:32px}
#navbar.scrolled{background:rgba(255,255,255,.92);backdrop-filter:blur(14px);box-shadow:var(--shadow-sm);top:0;padding:12px 0}
#navbar.scrolled .nav-link,#navbar.scrolled .logo{color:var(--text-dark)}
#navbar.nav-hidden{transform:translateY(-120%)}
.nav-inner{display:flex;align-items:center;justify-content:space-between;gap:24px}
.logo{font-family:var(--font-display);font-weight:700;font-size:1.3rem;color:#fff;text-decoration:none;transition:var(--transition)}
.logo span{color:var(--accent)}
.nav-links{display:flex;align-items:center;gap:28px}
.nav-link{color:rgba(255,255,255,.88);text-decoration:none;font-size:.92rem;font-weight:600;transition:var(--transition)}
.nav-link:hover{color:var(--accent)}
.nav-cta{display:inline-flex;align-items:center;gap:8px;background:var(--accent);color:#fff;padding:10px 20px;border-radius:40px;font-size:.88rem;font-weight:700;text-decoration:none;box-shadow:var(--shadow-accent);transition:var(--transition)}
.nav-cta:hover{transform:translateY(-2px)}
.burger{display:none;flex-direction:column;gap:5px;background:none;border:0;cursor:pointer;z-index:70;padding:6px}
.burger span{width:26px;height:2px;background:#fff;border-radius:2px;transition:var(--transition)}
#navbar.scrolled .burger span{background:var(--text-dark)}
.burger.active span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.burger.active span:nth-child(2){opacity:0}
.burger.active span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.mobile-menu{position:fixed;inset:0;background:var(--primary);z-index:65;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;opacity:0;pointer-events:none;transition:var(--transition)}
.mobile-menu.open{opacity:1;pointer-events:auto}
.mobile-menu a{color:#fff;text-decoration:none;font-family:var(--font-display);font-size:1.6rem}
/* HERO */
#hero{position:relative;min-height:100vh;display:flex;align-items:center;overflow:hidden;color:#fff}
.hero-bg{position:absolute;inset:0;z-index:0}
.hero-bg img{width:100%;height:100%;object-fit:cover;transform:scale(1.05);animation:heroZoom 12s ease-out forwards}
@keyframes heroZoom{to{transform:scale(1)}}
.hero-overlay{position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,0,0,.62) 0%,rgba(0,0,0,.40) 50%,rgba(0,0,0,.25) 100%)}
.hero-pattern{position:absolute;inset:0;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E")}
.hero-content{position:relative;z-index:2;padding:140px 0 80px;max-width:780px}
.hero-badge{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.2);border-radius:40px;padding:8px 18px;font-size:13px;margin-bottom:28px}
.stars{color:#FFD700;letter-spacing:2px}
#hero h1{font-family:var(--font-display);font-size:clamp(2.6rem,6vw,4.6rem);font-weight:700;line-height:1.08;margin-bottom:20px;text-shadow:0 2px 20px rgba(0,0,0,.3)}
.hero-sub{font-size:clamp(1.02rem,2.2vw,1.25rem);opacity:.92;margin-bottom:36px;max-width:560px}
.hero-ctas{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:40px}
.hero-trust{display:flex;gap:24px;flex-wrap:wrap;font-size:13px;opacity:.85}
.hero-trust span{display:flex;align-items:center;gap:6px}
.hero-trust svg,.trust-item svg,.service-link svg{width:15px;height:15px}
.hero-scroll{position:absolute;bottom:32px;left:50%;transform:translateX(-50%);z-index:2}
.scroll-line{width:1px;height:60px;background:linear-gradient(to bottom,rgba(255,255,255,.8),transparent);margin:0 auto;animation:scrollPulse 2s ease-in-out infinite}
@keyframes scrollPulse{0%,100%{opacity:.4;transform:scaleY(1)}50%{opacity:1;transform:scaleY(.7)}}
/* BUTTONS */
.btn{display:inline-flex;align-items:center;gap:8px;padding:14px 28px;border-radius:50px;font-size:15px;font-weight:600;text-decoration:none;transition:var(--transition);cursor:pointer;border:2px solid transparent;position:relative;overflow:hidden;font-family:var(--font-body)}
.btn::after{content:'';position:absolute;inset:0;background:rgba(255,255,255,.1);opacity:0;transition:opacity .3s}
.btn:hover::after{opacity:1}
.btn:hover{transform:translateY(-2px)}
.btn svg{width:17px;height:17px}
.btn-primary{background:var(--accent);color:#fff;box-shadow:var(--shadow-accent)}
.btn-pulse{animation:btnPulse 3s ease-in-out infinite}
@keyframes btnPulse{0%,100%{box-shadow:var(--shadow-accent)}50%{box-shadow:0 0 0 12px ${alpha(accent, 0.15)},var(--shadow-accent)}}
.btn-outline-white{background:transparent;color:#fff;border-color:rgba(255,255,255,.5);backdrop-filter:blur(8px)}
.btn-outline-white:hover{background:rgba(255,255,255,.15);border-color:#fff}
.btn-dark{background:var(--primary);color:#fff;box-shadow:var(--shadow-md)}
.btn-outline{background:transparent;color:var(--text-dark);border-color:var(--border)}
.btn-outline:hover{border-color:var(--accent);color:var(--accent)}
/* TRUST BAR */
#trust-bar{background:var(--white);border-bottom:1px solid var(--border);padding:22px 0;position:relative;z-index:3;box-shadow:var(--shadow-sm)}
.trust-grid{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}
.trust-item{display:flex;align-items:center;gap:10px;font-weight:600;font-size:.95rem;color:var(--text-dark)}
.trust-item svg{width:20px;height:20px;color:var(--accent)}
/* SERVICES */
.section-pattern{position:absolute;inset:0;opacity:.5;pointer-events:none;background-image:radial-gradient(${alpha(primary, 0.05)} 1px,transparent 1px);background-size:26px 26px}
.services-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:24px;margin-top:56px;position:relative}
.service-card{background:var(--card-bg);border-radius:var(--radius-lg);padding:36px 32px;box-shadow:var(--shadow-sm);border:1px solid var(--border);transition:var(--transition);position:relative;overflow:hidden}
.service-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--accent),var(--primary));transform:scaleX(0);transform-origin:left;transition:transform .4s var(--ease-out)}
.service-card:hover{transform:translateY(-8px);box-shadow:var(--shadow-lg);border-color:transparent}
.service-card:hover::before{transform:scaleX(1)}
.service-icon-wrap{width:64px;height:64px;border-radius:var(--radius-md);background:linear-gradient(135deg,${alpha(accent, 0.12)},${alpha(primary, 0.06)});display:flex;align-items:center;justify-content:center;margin-bottom:22px;transition:var(--transition)}
.service-card:hover .service-icon-wrap{background:linear-gradient(135deg,var(--accent),var(--primary))}
.service-icon-wrap svg{width:28px;height:28px;color:var(--accent);transition:var(--transition)}
.service-card:hover .service-icon-wrap svg{color:#fff}
.service-card h3{font-size:1.2rem;font-weight:700;margin-bottom:12px}
.service-card p{color:var(--text-mid);line-height:1.7;font-size:.95rem;margin-bottom:20px}
.service-link{display:inline-flex;align-items:center;gap:6px;color:var(--accent);font-weight:700;font-size:.9rem;text-decoration:none;transition:gap .3s}
.service-link:hover{gap:10px}
/* ABOUT */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:80px;align-items:center}
.about-visual{position:relative}
.about-image-frame{position:relative;border-radius:var(--radius-xl);overflow:hidden;aspect-ratio:4/5;box-shadow:var(--shadow-lg)}
.about-image-frame img{width:100%;height:100%;object-fit:cover;transition:transform .8s ease}
.about-image-frame:hover img{transform:scale(1.04)}
.about-badge-float{position:absolute;bottom:28px;${rtl ? "left" : "right"}:-24px;background:var(--accent);color:#fff;border-radius:var(--radius-md);padding:16px 20px;text-align:center;box-shadow:var(--shadow-accent)}
.badge-number{font-family:var(--font-display);font-size:2.4rem;font-weight:700;line-height:1}
.badge-text{font-size:12px;opacity:.9;margin-top:4px}
.about-accent-block{position:absolute;top:-20px;${rtl ? "right" : "left"}:-20px;background:var(--primary);color:#fff;border-radius:var(--radius-md);padding:18px 22px;display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;box-shadow:var(--shadow-md)}
.about-accent-block svg{width:18px;height:18px;color:var(--accent)}
.about-lead{font-size:1.1rem;color:var(--text-mid);line-height:1.8;margin-bottom:16px;font-style:italic}
.about-text p{color:var(--text-mid);line-height:1.8;margin-bottom:12px}
.about-checklist{list-style:none;display:flex;flex-direction:column;gap:12px;margin:28px 0}
.about-checklist li{display:flex;align-items:flex-start;gap:10px;font-size:.95rem;color:var(--text-mid)}
.about-checklist svg{color:var(--accent);flex-shrink:0;margin-top:3px;width:18px;height:18px}
.about-cta{display:flex;gap:14px;flex-wrap:wrap;margin-top:36px}
/* STATS */
.section-stats{background:linear-gradient(135deg,var(--primary) 0%,var(--primary-dark) 100%);padding:var(--section-pad) 0;position:relative;overflow:hidden}
.stats-bg-pattern{position:absolute;inset:0;opacity:.05;background-image:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3C/svg%3E")}
.stats-grid{display:grid;grid-template-columns:repeat(4,1fr);position:relative;z-index:1}
.stat-item{text-align:center;padding:40px 24px;color:#fff;position:relative}
.stat-item:not(:last-child)::after{content:'';position:absolute;${rtl ? "left" : "right"}:0;top:20%;bottom:20%;width:1px;background:rgba(255,255,255,.15)}
.stat-icon{width:52px;height:52px;border-radius:var(--radius-md);background:rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.stat-icon svg{width:24px;height:24px;color:var(--accent)}
.stat-number{font-family:var(--font-display);font-size:clamp(2.4rem,5vw,3.6rem);font-weight:700;line-height:1;margin-bottom:8px}
.stat-label{font-size:.875rem;opacity:.75;text-transform:uppercase;letter-spacing:.08em}
/* PROCESS */
.process-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;margin-top:56px;counter-reset:step}
.process-step{background:var(--card-bg);border:1px solid var(--border);border-radius:var(--radius-lg);padding:32px 28px;position:relative;transition:var(--transition);box-shadow:var(--shadow-sm)}
.process-step:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}
.process-num{font-family:var(--font-display);font-size:2.8rem;font-weight:700;color:${alpha(accent, 0.28)};line-height:1;margin-bottom:14px}
.process-step h3{font-size:1.1rem;font-weight:700;margin-bottom:10px}
.process-step p{color:var(--text-mid);font-size:.92rem;line-height:1.7}
/* GALLERY */
.gallery-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:48px}
.gallery-item{border-radius:var(--radius-lg);overflow:hidden}
.gallery-placeholder{aspect-ratio:4/3;background:linear-gradient(135deg,var(--card-accent),color-mix(in srgb,var(--card-accent) 70%,black));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:32px;position:relative;overflow:hidden;transition:var(--transition);cursor:pointer}
.gallery-placeholder::before{content:'';position:absolute;inset:0;background-image:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4z'/%3E%3C/g%3E%3C/svg%3E");opacity:.06}
.gallery-placeholder:hover{filter:brightness(1.12);transform:scale(1.02)}
.gallery-placeholder.has-photo::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,.18) 55%,rgba(0,0,0,.05));pointer-events:none}
.gallery-placeholder.has-photo .gallery-icon{display:none}
.gallery-placeholder.has-photo .gallery-info{position:relative;z-index:2}
.gallery-placeholder.has-photo .gallery-tag{z-index:2}
.gallery-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:var(--transition)}
.gallery-placeholder.has-photo:hover .gallery-photo{transform:scale(1.06)}
.gallery-icon svg{width:52px;height:52px;color:rgba(255,255,255,.9);filter:drop-shadow(0 4px 12px rgba(0,0,0,.2))}
.gallery-info{text-align:center;color:#fff}
.gallery-info h4{font-size:1rem;font-weight:700;margin-bottom:4px}
.gallery-info p{font-size:.8rem;opacity:.8}
.gallery-tag{position:absolute;top:14px;${rtl ? "left" : "right"}:14px;background:rgba(255,255,255,.15);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:11px;font-weight:600;padding:4px 10px;border-radius:20px;text-transform:uppercase;letter-spacing:.05em}
/* R\xC9PUTATION (factuelle, anim\xE9e) */
.rep-wrap{display:flex;justify-content:center}
.t-card{background:var(--card-bg);border:1px solid var(--border);border-radius:var(--radius-lg);padding:44px 48px;box-shadow:var(--shadow-md);max-width:680px;width:100%;text-align:center;transition:var(--transition)}
.t-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg)}
.t-head{display:flex;align-items:center;justify-content:center;gap:22px;margin-bottom:18px}
.t-gbadge{width:52px;height:52px;border-radius:50%;background:#4285F4;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:1.4rem;flex-shrink:0;box-shadow:0 6px 16px rgba(66,133,244,.35)}
.t-gbadge-line{background:none;border:1.5px solid var(--accent);color:var(--accent);box-shadow:none}
.t-score{text-align:${rtl ? "right" : "left"}}
.t-note{font-family:var(--font-display);font-size:2.9rem;font-weight:800;line-height:1}
.t-note span{font-size:1.25rem;color:var(--text-light);font-weight:600}
.t-stars{display:flex;gap:4px;margin:10px 0 6px}
.t-star{opacity:0;transform:scale(.5);animation:starPop .45s cubic-bezier(.16,1,.3,1) forwards}
.t-stars .t-star:nth-child(1){animation-delay:.15s}.t-stars .t-star:nth-child(2){animation-delay:.27s}.t-stars .t-star:nth-child(3){animation-delay:.39s}.t-stars .t-star:nth-child(4){animation-delay:.51s}.t-stars .t-star:nth-child(5){animation-delay:.63s}
@keyframes starPop{to{opacity:1;transform:scale(1)}}
.t-count{font-size:.9rem;color:var(--text-mid)}
.t-copy{color:var(--text-mid);line-height:1.75;max-width:56ch;margin:0 auto 24px}
.t-invite-title{font-family:var(--font-display);font-size:1.5rem;margin:10px 0 12px}
.t-kicker{font-size:.72rem;text-transform:uppercase;letter-spacing:.14em;color:var(--accent);font-weight:700}
.t-actions{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:22px}
.t-chips{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.t-chip{font-size:12px;font-weight:600;color:var(--text-mid);background:var(--neutral);border:1px solid var(--border);border-radius:999px;padding:7px 14px}
@media(prefers-reduced-motion:reduce){.t-star{animation:none;opacity:1;transform:scale(1)}}
@media(max-width:768px){.t-card{padding:30px 20px}.t-head{flex-direction:column;gap:14px}.t-score{text-align:center}.t-stars{justify-content:center}.t-actions .btn{width:100%;justify-content:center}}
/* GUARANTEES */
.guarantees-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;margin-top:48px}
.guarantee-card{background:var(--card-bg);border-radius:var(--radius-lg);padding:30px 28px;border:1px solid var(--border);border-top:4px solid var(--accent);box-shadow:var(--shadow-sm);transition:var(--transition)}
.guarantee-card:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}
.guarantee-icon{width:48px;height:48px;border-radius:var(--radius-md);background:${alpha(accent, 0.12)};display:flex;align-items:center;justify-content:center;margin-bottom:18px}
.guarantee-icon svg{width:22px;height:22px;color:var(--accent)}
.guarantee-card h3{font-size:1.05rem;font-weight:700;margin-bottom:10px}
.guarantee-card p{color:var(--text-mid);font-size:.9rem;line-height:1.7}
/* FAQ */
.faq-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px 32px;margin-top:48px}
.faq-item{background:var(--card-bg);border:1px solid var(--border);border-radius:var(--radius-md);overflow:hidden;transition:var(--transition)}
.faq-item.open{border-color:var(--accent);box-shadow:var(--shadow-sm)}
.faq-question{width:100%;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:20px 22px;background:none;border:0;cursor:pointer;text-align:${rtl ? "right" : "left"};font-family:var(--font-body);font-size:.98rem;font-weight:700;color:var(--text-dark)}
.faq-question svg{width:18px;height:18px;color:var(--accent);flex-shrink:0;transition:transform .35s var(--ease-out)}
.faq-item.open .faq-question svg{transform:rotate(180deg)}
.faq-answer{max-height:0;overflow:hidden;transition:max-height .4s var(--ease-out)}
.faq-answer p{padding:0 22px 20px;color:var(--text-mid);font-size:.92rem;line-height:1.75}
/* CTA BANNER */
#cta-banner{background:linear-gradient(135deg,var(--primary),var(--primary-dark));position:relative;overflow:hidden;padding:clamp(60px,7vw,100px) 0;color:#fff;text-align:center}
#cta-banner::before{content:'';position:absolute;inset:0;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff'%3E%3Ccircle cx='40' cy='40' r='2'/%3E%3C/svg%3E")}
#cta-banner h2{color:#fff;font-size:clamp(2rem,4.5vw,3.2rem)}
#cta-banner p{opacity:.85;max-width:560px;margin:0 auto 34px;font-size:1.05rem}
/* CONTACT */
.contact-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:48px;margin-top:48px;align-items:start}
.contact-info-card{background:var(--primary);color:#fff;border-radius:var(--radius-xl);padding:40px 36px;box-shadow:var(--shadow-lg)}
.contact-info-card h3{font-family:var(--font-display);font-size:1.5rem;margin-bottom:24px}
.contact-line{display:flex;gap:14px;align-items:flex-start;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.12);font-size:.95rem}
.contact-line:last-of-type{border:0}
.contact-line svg{width:19px;height:19px;color:var(--accent);flex-shrink:0;margin-top:2px}
.contact-line a{color:#fff;text-decoration:none;font-weight:600}
.contact-line small{display:block;opacity:.65;font-weight:400;font-size:.8rem}
.map-frame{margin-top:24px;border-radius:var(--radius-lg);overflow:hidden;border:1px solid rgba(255,255,255,.2)}
.map-frame iframe{width:100%;height:220px;border:0;display:block}
#contact-form{background:var(--card-bg);border:1px solid var(--border);border-radius:var(--radius-xl);padding:40px 36px;box-shadow:var(--shadow-md)}
#contact-form h3{font-family:var(--font-display);font-size:1.5rem;margin-bottom:6px}
#contact-form>p{color:var(--text-mid);font-size:.92rem;margin-bottom:26px}
.f-group{margin-bottom:18px}
.f-group label{display:block;font-size:.85rem;font-weight:700;margin-bottom:7px}
.f-group input,.f-group textarea{width:100%;padding:13px 16px;border:1.5px solid var(--border);border-radius:var(--radius-sm);font-family:var(--font-body);font-size:.95rem;transition:var(--transition);background:#fff;color:var(--text-dark)}
.f-group input:focus,.f-group textarea:focus{outline:0;border-color:var(--accent);box-shadow:0 0 0 4px ${alpha(accent, 0.12)}}
.f-group textarea{min-height:120px;resize:vertical}
.f-consent{display:flex;gap:10px;align-items:flex-start;font-size:.82rem;color:var(--text-mid);margin:6px 0 22px}
.f-consent input{margin-top:3px;accent-color:var(--accent)}
.field-error{color:#D64545;font-size:.78rem;margin-top:5px;display:block}
.form-error-global{color:#D64545;font-size:.85rem;margin-top:14px}
.form-success{text-align:center;padding:32px 0}
.form-success svg{width:52px;height:52px;color:var(--accent);margin-bottom:14px}
.form-success h3{font-size:1.3rem;margin-bottom:8px}
.form-success p{color:var(--text-mid)}
.spin{animation:spin 1s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
/* FOOTER */
footer{background:var(--primary);color:rgba(255,255,255,.75);padding:64px 0 0}
.footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:48px;padding-bottom:48px}
.footer-grid h4{color:#fff;font-family:var(--font-display);font-size:1.15rem;margin-bottom:18px}
.footer-grid p,.footer-grid li{font-size:.9rem;line-height:1.8}
.footer-grid ul{list-style:none;display:flex;flex-direction:column;gap:10px}
.footer-grid a{color:rgba(255,255,255,.75);text-decoration:none;transition:var(--transition)}
.footer-grid a:hover{color:var(--accent)}
.footer-logo{font-family:var(--font-display);font-weight:700;font-size:1.4rem;color:#fff;margin-bottom:14px}
.footer-logo span{color:var(--accent)}
.footer-bottom{border-top:1px solid rgba(255,255,255,.12);padding:22px 0;display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:.82rem}
.footer-bottom a{color:rgba(255,255,255,.6);text-decoration:none;margin-${rtl ? "right" : "left"}:18px}
.footer-bottom a:hover{color:var(--accent)}
/* FLOAT CTA */
#float-cta{position:fixed;bottom:24px;${rtl ? "left" : "right"}:24px;width:60px;height:60px;border-radius:50%;background:var(--accent);color:#fff;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-accent);z-index:60;text-decoration:none;transition:var(--transition);animation:btnPulse 3s ease-in-out infinite}
#float-cta:hover{transform:scale(1.1)}
#float-cta svg{width:26px;height:26px}
/* MODALS */
.modal{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;pointer-events:none;transition:opacity .3s}
.modal.modal-active{opacity:1;pointer-events:auto}
.modal-overlay{position:absolute;inset:0;background:rgba(10,10,15,.6);backdrop-filter:blur(6px)}
.modal-box{position:relative;background:#fff;border-radius:var(--radius-lg);max-width:640px;width:100%;max-height:80vh;overflow-y:auto;padding:40px;box-shadow:var(--shadow-lg);transform:translateY(16px);transition:transform .35s var(--ease-out)}
.modal.modal-active .modal-box{transform:translateY(0)}
.modal-box h3{font-family:var(--font-display);font-size:1.4rem;margin-bottom:16px}
.modal-box p{font-size:.9rem;color:var(--text-mid);margin-bottom:12px;line-height:1.75}
.modal-close{position:absolute;top:16px;${rtl ? "left" : "right"}:16px;background:var(--neutral);border:0;width:36px;height:36px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:var(--transition)}
.modal-close:hover{background:var(--accent);color:#fff}
/* RESPONSIVE \u2014 MOBILE-FIRST STRICT */
@media(max-width:1024px){
}
@media(max-width:768px){
  .container{width:calc(100% - 32px)}
  .section{padding:64px 0}
  :root{--section-pad:64px}
  .nav-links{display:none}
  .burger{display:flex}
  .about-grid{grid-template-columns:1fr;gap:44px}
  .about-text{padding-${rtl ? "right" : "left"}:0}
  .about-badge-float{${rtl ? "left" : "right"}:12px}
  .stats-grid{grid-template-columns:1fr 1fr;gap:14px}
  .stat-item:nth-child(2)::after{display:none}
  .gallery-grid{grid-template-columns:1fr}
  .services-grid{grid-template-columns:1fr;gap:14px;margin-top:36px}
  .process-grid{grid-template-columns:1fr;gap:16px}
  .guarantees-grid{grid-template-columns:1fr;gap:14px}
  .faq-grid{grid-template-columns:1fr}
  .contact-grid{grid-template-columns:1fr;gap:28px}
  .footer-grid{grid-template-columns:1fr;gap:32px}
  .hero-content{padding:110px 0 56px;text-align:center}
  .hero-content h1{font-size:clamp(2rem,8.5vw,2.6rem);line-height:1.14}
  .hero-sub{font-size:1rem}
  .hero-ctas{flex-direction:column;align-items:stretch}
  .hero-ctas .btn{width:100%;height:50px;justify-content:center;padding:0 20px}
  .trust-grid{gap:10px}
  .trust-item{font-size:12px;padding:8px 0}
  .section-sub{font-size:.98rem}
  .btn{padding:12px 20px;font-size:15px;min-height:48px}
  .nav-cta{padding:10px 14px;font-size:13px}
  .contact-info-card{padding:26px 20px}
  .mobile-menu a{font-size:1.2rem}
  h2{font-size:clamp(1.5rem,6.5vw,2rem)}
  .contact-info{padding:26px 20px}
}
@media(max-width:480px){
  .gallery-grid{grid-template-columns:1fr 1fr;gap:10px}
  .stats-grid{grid-template-columns:1fr 1fr}
  .t-chips{gap:8px}
  .t-chip{font-size:11px;padding:6px 10px}
  .btn{padding:11px 16px}
}
@media(max-width:1024px) and (min-width:769px){.gallery-grid{grid-template-columns:1fr 1fr}.services-grid{grid-template-columns:1fr 1fr}}
/* \u2500\u2500 RETOUCHES v5 \u2500\u2500 */
/* Hero 2 colonnes */
.hero-content{max-width:none}
.hero-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:48px;align-items:center}
.hero-left{max-width:680px}
.hero-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.hero-stat{background:rgba(255,255,255,.10);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:22px 14px;text-align:center;transition:var(--transition)}
.hero-stat:hover{background:rgba(255,255,255,.17);transform:translateY(-4px)}
.hs-num{font-family:var(--font-display);font-size:1.55rem;font-weight:700;line-height:1.1;margin-bottom:6px;overflow-wrap:anywhere}
.hs-label{font-size:10.5px;opacity:.72;text-transform:uppercase;letter-spacing:.07em}
@media(max-width:900px){.hero-grid{grid-template-columns:1fr;gap:34px}.hero-stats{grid-template-columns:repeat(4,1fr)}}
@media(max-width:480px){.hero-stats{grid-template-columns:1fr 1fr}.hs-num{font-size:1.2rem}}
/* Avis : 3 cartes + voir plus */
.reviews-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.reviews-grid .t-card{max-width:none;padding:30px 26px;text-align:left}
.reviews-grid .t-head{justify-content:flex-start}
.reviews-grid .t-score{text-align:left}
.reviews-grid .t-stars{justify-content:flex-start}
.reviews-grid .t-actions{justify-content:flex-start}
.reviews-grid .t-actions .btn{font-size:.8rem;padding:10px 16px}
.reviews-more-wrap{text-align:center;margin-top:28px}
.reviews-more{display:inline-flex;align-items:center;gap:7px;font-weight:700;color:var(--accent);text-decoration:none;transition:gap .3s}
.reviews-more:hover{gap:11px}
@media(max-width:900px){.reviews-grid{grid-template-columns:1fr 1fr}}
@media(max-width:640px){.reviews-grid{grid-template-columns:1fr}.reviews-grid .t-card{padding:24px 20px}}
/* Carte + lien Maps */
.map-link{margin-top:12px}
.map-link a{display:inline-flex;align-items:center;gap:6px;color:#fff;opacity:.8;font-size:.82rem;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.25);padding-bottom:2px}
.map-link a:hover{opacity:1;color:var(--accent)}
/* Barre mobile Appeler + Devis */
.mobile-bar{display:none}
@media(max-width:768px){
  .mobile-bar{display:grid;grid-template-columns:1fr 1fr;position:fixed;left:0;right:0;bottom:0;z-index:90;background:#fff;box-shadow:0 -6px 24px rgba(0,0,0,.14);padding-bottom:env(safe-area-inset-bottom)}
  .mobile-bar a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:56px;text-decoration:none;font-weight:700;font-size:.9rem}
  .mobile-bar a:first-child{background:var(--accent);color:#fff}
  .mobile-bar a:last-child{color:var(--text-dark)}
  .mobile-bar svg{width:18px;height:18px}
  #float-cta{display:none}
  body{padding-bottom:64px}
}
</style>
</head>
<body>

<div id="topbar"><div class="marquee"><span>${marqueeTrack}</span><span>${marqueeTrack}</span></div></div>

<nav id="navbar">
  <div class="container nav-inner">
    <a href="#hero" class="logo">${name.split(" ").map((w, i) => i === 0 ? esc2(w) : `<span>${esc2(w)}</span>`).join(" ")}</a>
    <div class="nav-links">
      <a href="#services" class="nav-link">${T.services}</a>
      <a href="#about" class="nav-link">${T.about}</a>
      <a href="#gallery" class="nav-link">${T.work}</a>
      <a href="#faq" class="nav-link">${T.faq}</a>
      <a href="#contact" class="nav-link">${T.contact}</a>
      <a href="tel:${tel}" class="nav-cta"><i data-lucide="phone"></i> ${esc2(d.PHONE)}</a>
    </div>
    <button class="burger" aria-label="${T.menu}"><span></span><span></span><span></span></button>
  </div>
</nav>
<div class="mobile-menu">
  <a href="#services">${T.services}</a><a href="#about">${T.about}</a><a href="#gallery">${T.work}</a><a href="#faq">${T.faq}</a><a href="#contact">${T.contact}</a>
</div>

<section id="hero">
  <div class="hero-bg">
    ${heroImg ? `<img src="${esc2(heroImg)}" alt="${name} \u2014 ${esc2(nicheLabel)} ${lang === "en" ? "in" : "\xE0"} ${city}" loading="eager" fetchpriority="high" onerror="this.onerror=null;this.src='${fallbackImg}'">` : ""}
    <div class="hero-overlay"></div>
    <div class="hero-pattern"></div>
  </div>
  <div class="hero-content container">
    <div class="hero-grid">
      <div class="hero-left">
        ${hasReviews ? `<div class="hero-badge" data-aos="fade-down"><span class="stars">\u2605\u2605\u2605\u2605\u2605</span><span>${d.GOOGLE_RATING}/5 \xB7 ${d.REVIEW_COUNT} ${T.publicReviews}</span></div>` : ""}
        <h1 data-aos="fade-up" data-aos-delay="100">${esc2(d.TAGLINE)}</h1>
        <p class="hero-sub" data-aos="fade-up" data-aos-delay="200">${T.proudlyServing(city, nicheLabel)}</p>
        <div class="hero-ctas" data-aos="fade-up" data-aos-delay="300">
          <a href="tel:${tel}" class="btn btn-primary btn-pulse"><i data-lucide="phone"></i> ${T.callNow}</a>
          <a href="${mapsLink}" target="_blank" rel="noopener" class="btn btn-outline-white"><i data-lucide="map-pin"></i> ${T.directions}</a>
        </div>
        <div class="hero-trust" data-aos="fade-up" data-aos-delay="400">${trustHtml}${hours ? `<span><i data-lucide="clock"></i> ${esc2(hours)}</span>` : ""}</div>
      </div>
      <div class="hero-stats" data-aos="fade-left" data-aos-delay="250">
        <div class="hero-stat"><div class="hs-num">${hasReviews ? d.GOOGLE_RATING : "\u2605"}</div><div class="hs-label">${T.googleRating}</div></div>
        <div class="hero-stat"><div class="hs-num">${hasReviews ? d.REVIEW_COUNT : city}</div><div class="hs-label">${hasReviews ? T.statPublicReviews : T.statServiceArea}</div></div>
        <div class="hero-stat"><div class="hs-num">${city}</div><div class="hs-label">${T.statServiceArea}</div></div>
        <div class="hero-stat"><div class="hs-num" style="font-size:1rem">${esc2(d.PHONE)}</div><div class="hs-label">${T.statDirect}</div></div>
      </div>
    </div>
  </div>
  <div class="hero-scroll"><div class="scroll-line"></div></div>
</section>

<div id="trust-bar"><div class="container trust-grid">${trustBar2}</div></div>

<section id="services" class="section section-alt">
  <div class="section-pattern"></div>
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.ourServices}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.servicesH2}</h2>
    <p class="section-sub" data-aos="fade-up" data-aos-delay="150">${T.servicesSub}</p>
    <div class="services-grid">${servicesHtml}</div>
  </div>
</section>

<section id="about" class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-visual" data-aos="fade-right">
        <div class="about-image-frame">
          ${aboutImg ? `<img src="${esc2(aboutImg)}" alt="${T.teamAtWork(name)}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackImg}'">` : ""}
          ${hasReviews ? `<div class="about-badge-float"><div class="badge-number">${d.GOOGLE_RATING}</div><div class="badge-text">${T.googleRating}<br>${T.acrossReviews(d.REVIEW_COUNT)}</div></div>` : ""}
        </div>
        <div class="about-accent-block"><i data-lucide="${niche.icon}"></i><span>${T.inCity(city, nicheLabel.toLowerCase())}</span></div>
      </div>
      <div class="about-text" data-aos="fade-left" data-aos-delay="150">
        <div class="section-label">${T.aboutLabel}</div>
        <h2>${T.aboutH2}</h2>
        <p class="about-lead">${esc2(d.DESCRIPTION)}</p>
        <p>${T.aboutBody(city)}</p>
        <ul class="about-checklist">
          ${niche.guarantees.map((g) => `<li><i data-lucide="check-circle-2"></i> ${esc2(g.title)} \u2014 ${esc2(g.desc)}</li>`).join("")}
        </ul>
        <div class="about-cta">
          <a href="tel:${tel}" class="btn btn-dark"><i data-lucide="phone-call"></i> ${T.talkToTeam}</a>
          <a href="${d.MAPS_LINK}" target="_blank" rel="noopener" class="btn btn-outline"><i data-lucide="map-pin"></i> ${T.findUs}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="stats" class="section-stats">
  <div class="stats-bg-pattern"></div>
  <div class="container">
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      ${hasReviews ? `
      <div class="stat-item" data-aos="zoom-in"><div class="stat-icon"><i data-lucide="star"></i></div><div class="stat-number" data-count="${Math.round(rating * 10)}" data-decimal="1">0</div><div class="stat-label">${T.statGoogleRating}</div></div>
      <div class="stat-item" data-aos="zoom-in" data-aos-delay="100"><div class="stat-icon"><i data-lucide="message-square-quote"></i></div><div class="stat-number" data-count="${reviews}" data-suffix="+">0</div><div class="stat-label">${T.statPublicReviews}</div></div>` : `
      <div class="stat-item" data-aos="zoom-in"><div class="stat-icon"><i data-lucide="map-pin"></i></div><div class="stat-number" style="font-size:clamp(1.6rem,3vw,2.4rem)">${city}</div><div class="stat-label">${T.statServiceArea}</div></div>`}
      <div class="stat-item" data-aos="zoom-in" data-aos-delay="200"><div class="stat-icon"><i data-lucide="phone-call"></i></div><div class="stat-number" style="font-size:clamp(1.6rem,3vw,2.4rem)">${T.statDirect}</div><div class="stat-label">${esc2(d.PHONE)}</div></div>
      <div class="stat-item" data-aos="zoom-in" data-aos-delay="300"><div class="stat-icon"><i data-lucide="clock"></i></div><div class="stat-number" style="font-size:clamp(1.3rem,2.6vw,2rem)">${hours ? esc2(hours) : "Local"}</div><div class="stat-label">${hours ? T.statHours : T.statLocalBusiness}</div></div>
    </div>
  </div>
</section>

<section id="process" class="section">
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.processLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.processH2}</h2>
    <p class="section-sub" data-aos="fade-up" data-aos-delay="150">${T.processSub}</p>
    <div class="process-grid">${processHtml}</div>
  </div>
</section>

<section id="gallery" class="section section-alt">
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.galleryLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.galleryH2}</h2>
    <div class="gallery-grid">${galleryHtml}</div>
  </div>
</section>

${reputationHtml ? `
<section id="testimonials" class="section">
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.reputationLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.reputationH2}</h2>
    <div class="rep-wrap">${reputationHtml}</div>
  </div>
</section>` : ""}

<section id="guarantees" class="section section-alt">
  <div class="section-pattern"></div>
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.guaranteesLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.guaranteesH2}</h2>
    <div class="guarantees-grid">${guaranteesHtml}</div>
  </div>
</section>

<section id="faq" class="section">
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.faqLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.faqH2}</h2>
    <div class="faq-grid">
      <div>${faqCol(faqItems.slice(0, half))}</div>
      <div>${faqCol(faqItems.slice(half))}</div>
    </div>
  </div>
</section>

<section id="cta-banner">
  <div class="container" data-aos="zoom-in">
    <h2>${T.ctaH2}</h2>
    <p>${T.ctaSub}</p>
    <a href="tel:${tel}" class="btn btn-primary btn-pulse"><i data-lucide="phone"></i> ${esc2(d.PHONE)}</a>
  </div>
</section>

<section id="contact" class="section section-alt">
  <div class="container">
    <div class="section-label" data-aos="fade-up">${T.contactLabel}</div>
    <h2 data-aos="fade-up" data-aos-delay="100">${T.contactH2}</h2>
    <div class="contact-grid">
      <div class="contact-info-card" data-aos="fade-right">
        <h3>${T.contactDetails}</h3>
        <div class="contact-line"><i data-lucide="phone"></i><div><a href="tel:${tel}">${esc2(d.PHONE)}</a><small>${T.directCall}</small></div></div>
        ${d.EMAIL && d.EMAIL !== "none" ? `<div class="contact-line"><i data-lucide="mail"></i><div><a href="mailto:${esc2(d.EMAIL)}">${esc2(d.EMAIL)}</a><small>${T.reply24}</small></div></div>` : ""}
        <div class="contact-line"><i data-lucide="map-pin"></i><div><a href="${d.MAPS_LINK}" target="_blank" rel="noopener">${esc2(d.ADDRESS)}, ${esc2(d.ZIP)} ${city}</a><small>${esc2(d.COUNTRY)}</small></div></div>
        ${hours ? `<div class="contact-line"><i data-lucide="clock"></i><div><span>${esc2(hours)}</span><small>${esc2(d.HOURS_SAT)} \xB7 ${esc2(d.HOURS_SUN)}</small></div></div>` : ""}
        ${hasReviews ? `<div class="contact-line"><i data-lucide="star"></i><div><span>${d.GOOGLE_RATING}/5 \xB7 ${d.REVIEW_COUNT} ${T.publicReviews}</span><small>${T.seeGoogle}</small></div></div>` : ""}
        <div class="map-frame"><iframe src="${mapSrc}" loading="lazy" title="Carte ${name}" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
        <div class="map-link"><a href="${mapsLink}" target="_blank" rel="noopener"><i data-lucide="external-link"></i> ${T.findUs} \xB7 Google Maps</a></div>
      </div>
      <!-- Branchez votre endpoint Formspree : remplacez l'action ci-dessous par https://formspree.io/f/VOTRE_ID -->
      <form id="contact-form" action="https://formspree.io/f/FORMSPREE_ID" method="POST" data-aos="fade-left" data-aos-delay="150">
        <h3>${T.formH3}</h3>
        <p>${T.formSub}</p>
        <div class="f-group"><label for="f-name">${T.fullName}</label><input id="f-name" name="name" type="text" autocomplete="name" placeholder="${T.yourName}"><span class="field-error" id="error-name"></span></div>
        <div class="f-group"><label for="f-phone">${T.phone}</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="${T.phonePlaceholder}"><span class="field-error" id="error-phone"></span></div>
        <div class="f-group"><label for="f-msg">${T.yourRequest}</label><textarea id="f-msg" name="message" placeholder="${T.requestPlaceholder}"></textarea><span class="field-error" id="error-message"></span></div>
        <label class="f-consent"><input type="checkbox" name="consent"><span>${T.consent}</span></label>
        <span class="field-error" id="error-consent"></span>
        <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center"><i data-lucide="send"></i> ${T.submit}</button>
        <div class="form-error-global"></div>
      </form>
    </div>
  </div>
</section>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="footer-logo">${name} <span>.</span></div>
        <p>${T.footerLine(city, nicheLabel, d.GOOGLE_RATING)}</p>
      </div>
      <div>
        <h4>${T.navigation}</h4>
        <ul><li><a href="#services">${T.services}</a></li><li><a href="#about">${T.about}</a></li><li><a href="#gallery">${T.work}</a></li><li><a href="#faq">${T.faq}</a></li><li><a href="#contact">${T.contact}</a></li></ul>
      </div>
      <div>
        <h4>${T.information}</h4>
        <ul>
          <li><a href="tel:${tel}">${esc2(d.PHONE)}</a></li>
          ${d.EMAIL && d.EMAIL !== "none" ? `<li><a href="mailto:${esc2(d.EMAIL)}">${esc2(d.EMAIL)}</a></li>` : ""}
          <li><a href="${d.MAPS_LINK}" target="_blank" rel="noopener">${esc2(d.ADDRESS)}, ${city}</a></li>
          <li><a href="#" data-modal="legalLink">${T.legal}</a></li>
          <li><a href="#" data-modal="privacyLink">${T.privacy}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${name} \u2014 ${T.allRights}</span>
      <span>${T.crafted}<a href="#" data-modal="legalLink">${T.legal}</a><a href="#" data-modal="privacyLink">${T.privacy}</a></span>
    </div>
  </div>
</footer>

<a id="float-cta" href="tel:${tel}" aria-label="${T.call(name)}"><i data-lucide="phone"></i></a>

<div class="mobile-bar" aria-label="${T.menu}">
  <a href="tel:${tel}"><i data-lucide="phone"></i> ${T.callNow}</a>
  <a href="#contact"><i data-lucide="message-square"></i> ${lang === "en" ? "Get a quote" : "Devis gratuit"}</a>
</div>

<div class="modal" id="legalModal" role="dialog" aria-modal="true">
  <div class="modal-overlay"></div>
  <div class="modal-box">
    <button class="modal-close" aria-label="${T.menu}"><i data-lucide="x"></i></button>
    <h3>${T.legal}</h3>
    ${T.legalBody(name, `${esc2(d.ADDRESS)}, ${esc2(d.ZIP)} ${city}, ${esc2(d.COUNTRY)}<br>${lang === "en" ? "Phone" : "T\xE9l\xE9phone"} : ${esc2(d.PHONE)}${d.EMAIL && d.EMAIL !== "none" ? `<br>${lang === "en" ? "Email" : "Email"} : ${esc2(d.EMAIL)}` : ""}`)}
  </div>
</div>
<div class="modal" id="privacyModal" role="dialog" aria-modal="true">
  <div class="modal-overlay"></div>
  <div class="modal-box">
    <button class="modal-close" aria-label="${T.menu}"><i data-lucide="x"></i></button>
    <h3>${T.privacy}</h3>
    ${T.privacyBody}
  </div>
</div>

<script>
const App={
  initAOS(){const o=new IntersectionObserver((es)=>{es.forEach((e)=>{if(e.isIntersecting){const el=e.target;const d=el.dataset.aosDelay||0;setTimeout(()=>el.classList.add('aos-animate'),parseInt(d));o.unobserve(el);}})},{threshold:.12,rootMargin:'0px 0px -60px 0px'});document.querySelectorAll('[data-aos]').forEach((el)=>o.observe(el));},
  initCounters(){const o=new IntersectionObserver((es)=>{es.forEach((e)=>{if(e.isIntersecting&&!e.target.classList.contains('counted')){e.target.classList.add('counted');const el=e.target;const target=parseFloat(el.dataset.count);const suffix=el.dataset.suffix||'';const dec=el.dataset.decimal;const dur=2200;const t0=performance.now();const step=(t)=>{const p=Math.min((t-t0)/dur,1);const ease=1-Math.pow(1-p,4);const cur=target*ease;el.textContent=dec?(cur/10).toFixed(1)+suffix:Math.floor(cur)+suffix;if(p<1)requestAnimationFrame(step);};requestAnimationFrame(step);}})},{threshold:.5});document.querySelectorAll('.stat-number').forEach((el)=>o.observe(el));},
  initNav(){const nav=document.querySelector('#navbar');let last=0;window.addEventListener('scroll',()=>{const y=window.scrollY;if(y>80)nav.classList.add('scrolled');else nav.classList.remove('scrolled');if(y>last&&y>300)nav.classList.add('nav-hidden');else nav.classList.remove('nav-hidden');last=y;},{passive:true});
    const burger=document.querySelector('.burger');const mm=document.querySelector('.mobile-menu');
    if(burger)burger.addEventListener('click',()=>{burger.classList.toggle('active');mm.classList.toggle('open');document.body.style.overflow=mm.classList.contains('open')?'hidden':'';});
    document.querySelectorAll('.mobile-menu a').forEach((l)=>l.addEventListener('click',()=>{burger.classList.remove('active');mm.classList.remove('open');document.body.style.overflow='';}));},
  initParallax(){const img=document.querySelector('.hero-bg img');if(!img||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;window.addEventListener('scroll',()=>{const y=window.scrollY;if(y<window.innerHeight)img.style.transform='scale(1) translateY('+(y*.3)+'px)';},{passive:true});},
  initFAQ(){document.querySelectorAll('.faq-item').forEach((item)=>{const q=item.querySelector('.faq-question');const a=item.querySelector('.faq-answer');q.addEventListener('click',()=>{const open=item.classList.contains('open');document.querySelectorAll('.faq-item.open').forEach((o)=>{o.classList.remove('open');o.querySelector('.faq-answer').style.maxHeight='0';});if(!open){item.classList.add('open');a.style.maxHeight=a.scrollHeight+'px';}});});},
  initModals(){['legalModal','privacyModal'].forEach((id)=>{const modal=document.getElementById(id);if(!modal)return;const closeBtn=modal.querySelector('.modal-close');const overlay=modal.querySelector('.modal-overlay');
    const open=()=>{modal.classList.add('modal-active');document.body.style.overflow='hidden';if(closeBtn)closeBtn.focus();};
    const close=()=>{modal.classList.remove('modal-active');document.body.style.overflow='';};
    if(closeBtn)closeBtn.addEventListener('click',close);if(overlay)overlay.addEventListener('click',close);
    document.addEventListener('keydown',(e)=>{if(e.key==='Escape'&&modal.classList.contains('modal-active'))close();});
    const trigger=id==='legalModal'?'legalLink':'privacyLink';
    document.querySelectorAll('[data-modal="'+trigger+'"]').forEach((el)=>el.addEventListener('click',(e)=>{e.preventDefault();open();}));});},
  initForm(){const form=document.querySelector('#contact-form');if(!form)return;form.addEventListener('submit',async(e)=>{e.preventDefault();
    const name=form.querySelector('[name="name"]');const phone=form.querySelector('[name="phone"]');const msg=form.querySelector('[name="message"]');const consent=form.querySelector('[name="consent"]');
    form.querySelectorAll('.field-error').forEach((el)=>el.textContent='');let errs=0;
    if(!name.value.trim()||name.value.trim().length<2){errs++;form.querySelector('#error-name').textContent='${T.errName.replace(/'/g, "\\'")}';}
    if(phone.value&&!/^[0-9 +\\-().]{7,}$/.test(phone.value)){errs++;form.querySelector('#error-phone').textContent='${T.errPhone}';}
    if(!msg.value.trim()||msg.value.trim().length<10){errs++;form.querySelector('#error-message').textContent='${T.errMsg}';}
    if(!consent.checked){errs++;form.querySelector('#error-consent').textContent='${T.errConsent}';}
    if(errs>0)return;
    const btn=form.querySelector('[type="submit"]');const orig=btn.innerHTML;btn.innerHTML='${T.sending}';btn.disabled=true;
    try{const res=await fetch(form.action,{method:'POST',headers:{'Accept':'application/json'},body:new FormData(form)});
      if(res.ok){form.innerHTML='<div class="form-success"><i data-lucide="check-circle-2"></i><h3>${T.sent}</h3><p>${T.sentSub}</p></div>';lucide.createIcons();}
      else{throw new Error();}
    }catch{btn.innerHTML=orig;btn.disabled=false;form.querySelector('.form-error-global').textContent='${T.sendErr}' + '${esc2(d.PHONE)}';}
  });},
  initGSAP(){if(!window.gsap)return;const g=window.gsap;if(window.ScrollTrigger)g.registerPlugin(window.ScrollTrigger);try{g.from('.hero-badge, #hero h1, .hero-sub, .hero-ctas, .hero-trust',{y:30,opacity:0,duration:.9,stagger:.12,ease:'power3.out'});g.from('.hero-stat',{y:24,opacity:0,duration:.7,stagger:.1,delay:.25,ease:'power2.out'});if(window.ScrollTrigger){g.to('.hero-bg img',{yPercent:12,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});document.querySelectorAll('.section h2, .section .section-label, .section .section-sub').forEach((el)=>{g.from(el,{y:30,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%'}});});document.querySelectorAll('.service-card, .gallery-item, .process-step, .guarantee-card').forEach((el)=>{g.from(el,{y:36,opacity:0,duration:.7,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%'}});});}}catch(_e){}},
  start(){this.initAOS();this.initCounters();this.initNav();this.initParallax();this.initGSAP();this.initFAQ();this.initModals();this.initForm();if(window.lucide)lucide.createIcons();}
};
document.addEventListener('DOMContentLoaded',()=>App.start());
</script>
</body>
</html>`;
}

// examples/versions-comparison/generate.ts
init_site_config();
init_bundle();
var OUT = (0, import_node_path.join)((0, import_node_path.dirname)(process.argv[1] ?? "."), "out");
(0, import_node_fs.mkdirSync)(OUT, { recursive: true });
var sheet = {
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
  HOURS_SUN: "Closed"
};
function wrap(title, version, note, body) {
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>${title} \u2014 ${version}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:system-ui;margin:0}.banner{position:fixed;bottom:0;left:0;right:0;background:#111;color:#fff;padding:8px 14px;font-size:12px;z-index:99999}.banner b{color:#00e5a0}</style>
</head><body>
<div class="banner"><b>${version}</b> \u2014 ${note} \xB7 <a style="color:#7dd3fc" href="./index.html">\u2190 retour comparaison</a></div>
${body}
</body></html>`;
}
async function main() {
  const written = [];
  const v7 = renderFullSite(premiumSpecFixture, sheet);
  (0, import_node_fs.writeFileSync)((0, import_node_path.join)(OUT, "v7.html"), v7["index.html"] ?? "", "utf8");
  written.push("v7.html");
  const config = buildSiteConfig(sheet, 2488);
  const v6 = renderFallbackIndex(config);
  (0, import_node_fs.writeFileSync)((0, import_node_path.join)(OUT, "v6.html"), wrap("Atlas Plumbing", "v6 (legacy bundle)", "gabarit d\xE9terministe renderFallbackIndex", v6), "utf8");
  written.push("v6.html");
  const v5 = generateSiteHtml({ ...sheet, MAGIC_MOTION: "data-motion" });
  (0, import_node_fs.writeFileSync)((0, import_node_path.join)(OUT, "v5.html"), wrap("Atlas Plumbing", "v5 (legacy monofichier)", "gabarit d\xE9terministe generateSiteHtml", v5), "utf8");
  written.push("v5.html");
  const v4Html = v4Sample();
  const v4Note = "\xE9chantillon repr\xE9sentatif statique \u2014 v4 n\xE9cessite un appel LLM pour la vraie sortie";
  (0, import_node_fs.writeFileSync)((0, import_node_path.join)(OUT, "v4.html"), wrap("Atlas Plumbing", "v4 Ultra", v4Note, v4Html), "utf8");
  written.push("v4.html");
  (0, import_node_fs.writeFileSync)((0, import_node_path.join)(OUT, "index.html"), indexPage(), "utf8");
  written.push("index.html");
  console.log("\xC9crit :", written.join(", "));
  console.log("Ouvre dans le navigateur :", (0, import_node_path.join)(OUT, "index.html"));
}
function v4Sample() {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atlas Plumbing | Plomberie d'urgence \xE0 Dallas</title>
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
  <ul class="nav-links"><li><a href="#services">Services</a></li><li><a href="#about">\xC0 propos</a></li><li><a href="#avis">Avis</a></li><li><a href="#contact">Contact</a></li></ul>
  <a class="nav-cta" href="tel:+14695553810">Appeler</a>
</div></nav>

<section id="hero">
  <div class="hero-bg"><div class="hero-overlay"></div></div>
  <div class="container hero-inner">
    <div>
      <div class="hero-pill"><span class="stars">\u2605\u2605\u2605\u2605\u2605</span><span>4.8/5 \xB7 64 avis</span></div>
      <h1>Plomberie d'urgence \xE0 Dallas<span class="accent">disponible 24/7</span></h1>
      <p class="hero-tagline">Fuite, canalisation bouch\xE9e ou chauffe-eau en panne ? Nos plombiers licenci\xE9s interviennent vite, avec un devis clair avant toute intervention.</p>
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
    <div class="card"><h3>R\xE9paration de fuites</h3><p>D\xE9tection et r\xE9paration rapide de fuites.</p></div>
    <div class="card"><h3>D\xE9bouchage</h3><p>Canalisations d\xE9bouch\xE9es le jour m\xEAme.</p></div>
    <div class="card"><h3>Chauffe-eau</h3><p>Installation et r\xE9paration de chauffe-eau.</p></div>
  </div>
</div></section>

<section id="about" style="background:#fff"><div class="container">
  <h2>\xC0 propos</h2>
  <p>Notre \xE9quipe intervient \xE0 Dallas depuis plus de quinze ans avec des plombiers licenci\xE9s et assur\xE9s.</p>
</div></section>

<footer>
  <div class="container">
    <div class="footer-grid">
      <div>
        <h4>Atlas Plumbing</h4>
        <p>Plomberie fiable \xE0 Dallas, disponible 7 jours sur 7.</p>
      </div>
      <div>
        <h4>Liens</h4>
        <a href="#services">Services</a>
        <a href="#about">\xC0 propos</a>
        <a href="#" onclick="document.getElementById('legalModal').style.display='flex';return false">Mentions l\xE9gales</a>
        <a href="#" onclick="document.getElementById('privacyModal').style.display='flex';return false">Confidentialit\xE9</a>
      </div>
      <div>
        <h4>Contact</h4>
        <a href="tel:+14695553810">+1 469-555-3810</a>
        <a href="mailto:contact@atlasplumbing.com">contact@atlasplumbing.com</a>
        <a href="https://maps.google.com" target="_blank" rel="noopener">1200 Main Street, Dallas 75201</a>
      </div>
    </div>
  </div>
  <div class="footer-bar"><div class="container">\xA9 2026 Atlas Plumbing. Tous droits r\xE9serv\xE9s.</div></div>
</footer>

<div id="legalModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2000;align-items:center;justify-content:center;padding:20px">
  <div style="background:#fff;border-radius:20px;max-width:700px;max-height:88vh;overflow:auto;padding:28px">
    <h2>Mentions l\xE9gales</h2>
    <p><strong>Atlas Plumbing</strong> \u2014 1200 Main Street, Dallas, TX 75201, \xC9tats-Unis. T\xE9l\xE9phone : +1 469-555-3810.</p>
    <p>H\xE9bergeur : GoSite Digital. Propri\xE9t\xE9 intellectuelle : tous les contenus de ce site sont la propri\xE9t\xE9 exclusive d'Atlas Plumbing.</p>
    <button onclick="document.getElementById('legalModal').style.display='none'" style="margin-top:16px;padding:10px 20px;border:0;border-radius:50px;background:#0A2342;color:#fff;cursor:pointer">Fermer</button>
  </div>
</div>
<div id="privacyModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:2000;align-items:center;justify-content:center;padding:20px">
  <div style="background:#fff;border-radius:20px;max-width:700px;max-height:88vh;overflow:auto;padding:28px">
    <h2>Politique de confidentialit\xE9</h2>
    <p>Nous collectons uniquement les donn\xE9es transmises via le formulaire de contact (nom, t\xE9l\xE9phone, email, message) afin de r\xE9pondre \xE0 votre demande.</p>
    <p>Vos donn\xE9es ne sont jamais revendues et sont conserv\xE9es 12 mois maximum. Vous pouvez demander leur suppression en nous appelant.</p>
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
function indexPage() {
  const cards = [
    {
      id: "v4",
      title: "v4 Ultra",
      tag: "Ancien \xB7 LLM one-shot",
      desc: "Un seul appel LLM produit tout le fichier HTML (CSS/JS inline). Riche visuellement mais non d\xE9terministe, aucune validation structurelle, pas de pages multiples.",
      pros: ["Rendu riche en un appel", "HTML monofichier autonome"],
      cons: ["Qualit\xE9 variable selon le LLM", "Pas de validation Zod", "Pas de pages services/l\xE9gales s\xE9par\xE9es", "Co\xFBt 1 gros appel LLM"],
      color: "#f59e0b"
    },
    {
      id: "v5",
      title: "v5 \xB7 monofichier",
      tag: "Legacy \xB7 gabarit",
      desc: "Gabarit d\xE9terministe generateSiteHtml : monofichier, sections fixes, animations CSS/JS embarqu\xE9es.",
      pros: ["D\xE9terministe", "Rapide, sans LLM"],
      cons: ["Structure fig\xE9e, peu flexible", "Pas de spec par client", "Ancien design"],
      color: "#94a3b8"
    },
    {
      id: "v6",
      title: "v6 \xB7 bundle",
      tag: "Legacy \xB7 gabarit bundle",
      desc: "Index de secours renderFallbackIndex du bundle v6 : multi-pages g\xE9n\xE9r\xE9es depuis SiteConfig, marqueurs v6, sans LLM pour le fallback.",
      pros: ["Multi-pages", "D\xE9terministe en fallback"],
      cons: ["Design dat\xE9", "Pas de guide de style", "Remplac\xE9 par v7"],
      color: "#64748b"
    },
    {
      id: "v7",
      title: "v7 \xB7 SiteSpec",
      tag: "Actuel \xB7 JSON valid\xE9 + rendu",
      desc: "Le LLM (Gemini d'abord, omniroute en repli) g\xE9n\xE8re un SiteSpec JSON valid\xE9 par Zod, puis rendu d\xE9terministe du bundle complet (pages, SEO, CSS du guide).",
      pros: ["Valid\xE9 par sch\xE9ma", "Bundle complet multi-pages", "Guide de style par secteur", "Rendu d\xE9terministe reproductible"],
      cons: ["2 \xE9tapes (LLM + rendu)", "D\xE9pend du LLM pour le spec"],
      color: "#00e5a0"
    }
  ];
  const card = (c) => `
  <article style="background:#11161d;border:1px solid #232a35;border-radius:18px;padding:24px;display:flex;flex-direction:column;gap:12px">
    <div style="display:flex;align-items:center;justify-content:space-between">
      <h2 style="margin:0;font-size:1.3rem;color:${c.color}">${c.title}</h2>
      <span style="font-size:.7rem;letter-spacing:.1em;text-transform:uppercase;color:#8a93a6;border:1px solid #2c3542;border-radius:20px;padding:4px 10px">${c.tag}</span>
    </div>
    <p style="color:#b8c0cc;font-size:.9rem;line-height:1.6;margin:0">${c.desc}</p>
    <ul style="margin:0;padding-left:18px;color:#8a93a6;font-size:.83rem">${c.pros.map((p) => `<li>\u2705 ${p}</li>`).join("")}${c.cons.map((p) => `<li>\u26A0\uFE0F ${p}</li>`).join("")}</ul>
    <a href="./${c.id}.html" style="margin-top:auto;display:inline-block;text-align:center;background:${c.color};color:#08111a;font-weight:700;padding:12px 20px;border-radius:50px;text-decoration:none">Ouvrir l'exemple ${c.id.toUpperCase()} \u2192</a>
  </article>`;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Comparaison des moteurs de site v4 \xB7 v5 \xB7 v6 \xB7 v7</title>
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
<p class="lead">M\xEAme fiche client (\xAB Atlas Plumbing \xBB, Dallas, plomberie) rendue par les 4 versions du moteur. Ouvrez chaque exemple, puis revenez ici pour d\xE9cider laquelle garder.</p>
<div class="grid">${cards.map(card).join("")}</div>
<div class="note"><b>Recommandation :</b> garder <b>v7</b> comme moteur de production (SiteSpec valid\xE9 + rendu d\xE9terministe + guide de style par secteur), et \xE9ventuellement conserver <b>v4</b> seulement comme g\xE9n\xE9rateur \xAB cr\xE9atif \xBB optionnel. v5 et v6 sont les anciens gabarits : les garder uniquement pour la migration des sites d\xE9j\xE0 en ligne, puis les supprimer.</div>
</div></body></html>`;
}
main().catch((err) => {
  console.error(err);
  process.exit(1);
});
