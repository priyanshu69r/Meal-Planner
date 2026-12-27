// Run Tailwind before Autoprefixer so generated CSS is prefixed too.
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
