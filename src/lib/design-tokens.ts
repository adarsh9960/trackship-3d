// Design Tokens — Generated from ui-ux-pro-max palette for Trackship Logistics

export const colors = {
  // Brand colors — Trackship Logistics palette (DAY MODE)
  brand: {
    primary: '#1e3a8a',      // Deep blue - trust, logistics
    secondary: '#0ea5e9',    // Sky blue - technology, tracking
    accent: '#f59e0b',       // Amber - energy, movement
    background: '#f8fafc',   // Light gray - clean day mode
    surface: '#ffffff',      // Pure white - cards, surfaces
    'text-primary': '#0f172a',   // Near black - primary text
    'text-secondary': '#475569', // Muted slate - secondary text
  },
  
  // Semantic colors
  semantic: {
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
    info: '#3b82f6',
  }
} as const

export const fonts = {
  display: '"Space Grotesk", sans-serif',
  body: '"DM Sans", sans-serif',
  mono: '"JetBrains Mono", monospace',
} as const

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  '2xl': '3rem',
  '3xl': '4rem',
} as const

export const animation = {
  entrance: {
    fadeUp: {
      initial: { opacity: 0, y: 40 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
    },
    staggerContainer: {
      animate: { transition: { staggerChildren: 0.1 } }
    }
  },
  
  scroll: {
    smoothScroll: { lerp: 0.1 },
    trigger: { scrub: 1 },
    parallax: { speed: 0.5 }
  }
} as const

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const

export const performanceBudgets = {
  lcp: 2500,
  cls: 0.1,
  fid: 100,
  jsBundle: 170,
  cssBundle: 50,
  threeBundle: 500,
} as const