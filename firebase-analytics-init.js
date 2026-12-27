"use strict";

(() => {
  const config = window.SOVA_FIREBASE_CONFIG;
  if (!config || !window.firebase?.initializeApp) {
    console.error("Firebase Analytics could not initialize: Firebase SDK or config is unavailable.");
    return;
  }

  let app;
  try {
    app = window.firebase.apps.find((item) => item.name === "sova-analytics")
      || window.firebase.initializeApp(config, "sova-analytics");
  } catch (error) {
    console.error("Firebase Analytics app initialization failed.", error);
    return;
  }

  window.firebase.analytics.isSupported()
    .then((supported) => {
      if (supported) {
        const analytics = window.firebase.analytics(app);
        window.SOVA_LOG_ANALYTICS = (eventName, parameters = {}) => analytics.logEvent(eventName, parameters);
      }
    })
    .catch((error) => console.error("Firebase Analytics initialization failed.", error));
})();
