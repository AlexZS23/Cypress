const { defineConfig } = require("cypress");

module.exports = defineConfig({
  // viewportWidth: 3000,
  // viewportHeight: 3000,

  e2e: {
    baseUrl: "https://guest:welcome2qauto@qauto.forstudy.space",
    // defaultCommandTimeout: 6000,
    // video: true,
    // retries: {
    //   runMode: 2,
    //   openMode: 2
    // }
  },
});