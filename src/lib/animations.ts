import { gsap } from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export function initHeaderGSAP(): void {
  // Animation d'entrée du menu au chargement
  gsap.from(".site-header .nav a", {
    opacity: 0,
    y: -20,
    duration: 0.8,
    stagger: 0.1,
  });

  // Réveal des liens au scroll (scrub pour un effet fluide)
  gsap.from(".site-header .nav a", {
    opacity: 0,
    y: -20,
    duration: 0.5,
    scrollTrigger: {
      trigger: ".site-header",
      start: "top 80%",
      end: "bottom 20%",
      scrub: 0.3,
    },
  });

  // Légère diminution de l'opacité lorsqu'on scroll en bas
  gsap.to(".site-header", {
    backgroundColor: "color-mix(in srgb, var(--color-bg) 96%, transparent)",
    boxShadow: "0 8px 24px color-mix(in srgb, var(--color-text) 12%, transparent)",
    scrollTrigger: {
      trigger: ".site-header",
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const t = self.progress; // 0 => top, 1 => bottom
        // Interpolation simple entre les deux états
        const bg = colorMix(0.96, "transparent", t);
        const shadow = colorMix(0.12, "transparent", t);
        ;(document.documentElement.style as any).setProperty(
          "--header-bg",
          `color-mix(in srgb, var(--color-bg) ${Math.round(96 * (1 - t))}%, transparent)`
        );
        ;(document.documentElement.style as any).setProperty(
          "--header-shadow",
          `0 8px 24px color-mix(in srgb, var(--color-text) ${Math.round(12 * (1 - t))}%, transparent)`
        );
      },
    },
  });
}

function colorMix(percent: number, transparent: string, t: number): string {
  // Helper simple ; le thème fournit déjà des variables CSS, on peut laisser à la charge du CSS.
  return `${percent}% ${transparent}`;
}

export function initHeroReveal(): void {
  // Réveal du titre, sous‑titre et CTA du hero au scroll
  gsap.from(".hero .reveal, .hero-split .reveal", {
    opacity: 0,
    y: 20,
    duration: 0.6,
    scrollTrigger: {
      trigger: ".hero",
      start: "top 80%",
      end: "bottom 20%",
      scrub: 0.3,
    },
  });
}

export function initParallaxSections(): void {
  // Effet de parallaxe léger sur les images des héros et des cartes de service
  document.querySelectorAll('.hero-media img, .service-card img[data-parallax]').forEach(img => {
    let ticking = false;
    function update() {
      const scroll = window.scrollY;
      ;(img as HTMLImageElement).style.transform = `translateY(${scroll * 0.15}px)`;
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    });
  });
}

export function initSectionTransitions(): void {
  // Transition fade entre les sections
  const sections = gsap.utils.toArray('.section');
  sections.forEach((sec, i) => {
    if (i === 0) return;
    const element = sec as HTMLElement;
    gsap.fromTo(element, { opacity: 0 }, { opacity: 1, duration: 1, scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      end: 'bottom 20%',
      scrub: 0.3,
    } });
  });
}

export function initAllAnimations(): void {
  initHeroReveal();
  initParallaxSections();
  initSectionTransitions();
}

export { colorMix };
