const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // viewportWidth: 3000,
  // viewportHeight: 3000,
  reporter: 'cypress-mochawesome-reporter',
  e2e: {
    baseUrl: "https://guest:welcome2qauto@qauto2.forstudy.space",
    allowCypressEnv: true,
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
    },
    // defaultCommandTimeout: 6000,
    // video: true,
    // retries: {
    //   runMode: 2,
    //   openMode: 2
    // }
  },
});