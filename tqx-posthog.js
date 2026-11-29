// The public site copy has no analytics project. Keep the frontend's loader
// satisfied without sending visits to the source site's account.
window.__tqxPosthogInitialized = true;
window.tqxAnalytics = { setRoute() {}, syncUser() {} };
