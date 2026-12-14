// Title: Evolve The Cosmos — Tailwind config (brand colors and fonts)
module.exports = {
  content: ['./index.html', './404.html', './briefs/**/*.html', './main.js'],
  theme: {
    extend: {
      colors: { deep: '#030308', cyan: { glow: '#00f5ff' }, violet: { glow: '#7b2fff' }, ink: '#e8e8f0', dim: '#8a8aa8' },
      fontFamily: { display: ['Orbitron', 'sans-serif'], body: ['Rajdhani', 'sans-serif'] }
    }
  }
};
