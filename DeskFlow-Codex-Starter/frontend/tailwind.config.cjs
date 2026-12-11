module.exports = {
  content: { relative: true, files: ['./src/**/*.{html,ts}'] },
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: { primary: '#2563EB', sidebar: '#0F172A', canvas: '#F8FAFC' },
    },
  },
};
