export type MotionPresetId = 'editorial' | 'crisp' | 'expressive' | 'reduced';

export type HoverStyle = 'lift' | 'scale' | 'border';

export interface MotionConfig {
  presetId: MotionPresetId;
  durationMultiplier: number; // 0.4 to 1.8
  slideDistance: number; // 0 to 40 px
  staggerStep: number; // 0 to 0.16 s
  hoverStyle: HoverStyle;
  parallaxEnabled: boolean;
  stampFloatEnabled: boolean;
  showInspectorOverlay: boolean;
}

export interface MotionPresetMeta {
  id: MotionPresetId;
  label: string;
  summary: string;
  easingLabel: string;
  cubicBezier: [number, number, number, number];
  defaultConfig: Omit<MotionConfig, 'showInspectorOverlay'>;
}

export const MOTION_PRESETS: Record<MotionPresetId, MotionPresetMeta> = {
  editorial: {
    id: 'editorial',
    label: 'Editorial Hangat',
    summary: 'Masuk perlahan dengan kurva halus untuk menonjolkan kesan usaha keluarga dan tradisi Minangkabau.',
    easingLabel: 'cubic-bezier(0.16, 1, 0.3, 1)',
    cubicBezier: [0.16, 1, 0.3, 1],
    defaultConfig: {
      presetId: 'editorial',
      durationMultiplier: 1.0,
      slideDistance: 20,
      staggerStep: 0.08,
      hoverStyle: 'lift',
      parallaxEnabled: true,
      stampFloatEnabled: true,
    },
  },
  crisp: {
    id: 'crisp',
    label: 'Ritme Renyah',
    summary: 'Gerakan ringkas dan sigap untuk katalog produk, filter kategori, serta interaksi keranjang.',
    easingLabel: 'cubic-bezier(0.22, 1, 0.36, 1)',
    cubicBezier: [0.22, 1, 0.36, 1],
    defaultConfig: {
      presetId: 'crisp',
      durationMultiplier: 0.72,
      slideDistance: 14,
      staggerStep: 0.05,
      hoverStyle: 'border',
      parallaxEnabled: true,
      stampFloatEnabled: true,
    },
  },
  expressive: {
    id: 'expressive',
    label: 'Dinamis Berkarakter',
    summary: 'Kedalaman paralaks foto hero, stempel RASA ASLI MINANG mengambang, dan efek hover lebih ekspresif.',
    easingLabel: 'cubic-bezier(0.19, 1, 0.22, 1)',
    cubicBezier: [0.19, 1, 0.22, 1],
    defaultConfig: {
      presetId: 'expressive',
      durationMultiplier: 1.25,
      slideDistance: 30,
      staggerStep: 0.1,
      hoverStyle: 'scale',
      parallaxEnabled: true,
      stampFloatEnabled: true,
    },
  },
  reduced: {
    id: 'reduced',
    label: 'Minimalis Aksesibel',
    summary: 'Menghilangkan pergeseran posisi agar nyaman bagi pengunjung yang mengaktifkan reduced-motion.',
    easingLabel: 'linear',
    cubicBezier: [0, 0, 1, 1],
    defaultConfig: {
      presetId: 'reduced',
      durationMultiplier: 0.25,
      slideDistance: 0,
      staggerStep: 0,
      hoverStyle: 'border',
      parallaxEnabled: false,
      stampFloatEnabled: false,
    },
  },
};

export function generatePhpAnimationSnippet(config: MotionConfig): string {
  const preset = MOTION_PRESETS[config.presetId];
  const durMs = Math.round(580 * config.durationMultiplier);
  const staggerMs = Math.round(config.staggerStep * 1000);
  const easing = preset.easingLabel;
  const dist = config.presetId === 'reduced' ? 0 : config.slideDistance;

  const hoverRule =
    config.hoverStyle === 'scale'
      ? 'transform: scale(1.02);'
      : config.hoverStyle === 'lift'
        ? 'transform: translateY(-4px); box-shadow: 0 12px 26px rgba(57, 37, 29, 0.08);'
        : 'transform: translateY(-1px); border-color: var(--gold);';

  const stampCss =
    config.stampFloatEnabled && config.presetId !== 'reduced'
      ? `
@keyframes buStampFloat {
  0%, 100% { transform: translateY(0) rotate(10deg); }
  50% { transform: translateY(-6px) rotate(12deg); }
}
.floating-stamp {
  animation: buStampFloat 4.2s ease-in-out infinite;
  will-change: transform;
}`
      : '';

  return `/* 1. Tempel di bagian paling bawah assets/css/style.css */
.bu-anim {
  opacity: 0;
  transform: translate3d(0, ${dist}px, 0);
  transition: opacity ${durMs}ms ${easing}, transform ${durMs}ms ${easing};
  will-change: opacity, transform;
}

.bu-anim.is-visible {
  opacity: 1;
  transform: translate3d(0, 0, 0);
}

.product-card,
.value-item,
.contact-card {
  transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
              box-shadow 180ms cubic-bezier(0.16, 1, 0.3, 1),
              border-color 180ms ease;
}

.product-card:hover,
.value-item:hover,
.contact-card:hover {
  ${hoverRule}
}
${stampCss}

@media (prefers-reduced-motion: reduce) {
  .bu-anim, .floating-stamp, .product-card, .value-item, .contact-card {
    opacity: 1 !important;
    transform: none !important;
    animation: none !important;
    transition: none !important;
  }
}

/* 2. Tempel di bagian paling bawah assets/js/script.js */
document.addEventListener("DOMContentLoaded", function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const selectors = [
    ".hero-copy > *", ".hero-visual", ".trust-inner",
    ".section-heading", ".center-heading", ".product-grid > *",
    ".story-art", ".story-copy > *", ".mission-inner > *",
    ".value-item", ".cta-inner > *", ".page-hero .container > *",
    ".contact-card", ".contact-form-wrap", ".detail-grid > *"
  ];

  const targets = Array.from(document.querySelectorAll(selectors.join(",")));
  if (!targets.length) return;

  targets.forEach((el) => el.classList.add("bu-anim"));

  requestAnimationFrame(() => {
    let heroStep = 0;
    targets.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.style.transitionDelay = (heroStep * ${staggerMs}) + "ms";
        el.classList.add("is-visible");
        heroStep++;
      }
    });
  });

  const observer = new IntersectionObserver((entries, obs) => {
    let batchIndex = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (!el.classList.contains("is-visible")) {
        el.style.transitionDelay = (batchIndex * ${staggerMs}) + "ms";
        el.classList.add("is-visible");
        batchIndex++;
      }
      obs.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });

  targets.forEach((el) => {
    if (!el.classList.contains("is-visible")) observer.observe(el);
  });
});`;
}
