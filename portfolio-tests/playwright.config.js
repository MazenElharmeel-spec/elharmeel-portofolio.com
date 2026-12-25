const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: './tests',
  workers: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL || 'https://mazenelharmeel-spec.github.io/elharmeel-portofolio.com/',
    browserName: 'chromium'
  }
});
