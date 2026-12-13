import type { Config } from 'tailwindcss';

const config: Config = {
  future: { hoverOnlyWhenSupported: true },
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-ibm-plex-sans)', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Archivo', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Frame: near-black with a warm cast, and the warm-white page it holds.
        night: '#121110',
        night2: '#1B1A18',
        paper: '#F4F1EC',
        paperMuted: '#A9A397',
        ink: '#141311',
        inkSoft: '#3D3A35',
        muted: '#6B665E',
        // One muted colour field per case-study chapter.
        ch1: '#B9C4B1',
        ch2: '#AFBBCB',
        ch3: '#D8C7AE',
        ch4: '#C3BBCF',
        ch5: '#D4B5A6',
        // The contact finale's single signal colour.
        signal: '#E8572A',
      },
      maxWidth: {
        site: '1320px',
      },
    },
  },
  plugins: [],
};

export default config;
