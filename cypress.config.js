const { defineConfig } = require("cypress");

module.exports = defineConfig({
  viewportWidth: 3000,
  viewportHeight: 3000,

  e2e: {
    baseUrl: "https://example.cypress.io",
    defaultCommandTimeout: 6000,
    video: true,
    retries: {
      runMode: 2,
      openMode: 2
    }
  },
});