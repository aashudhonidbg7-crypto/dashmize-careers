"use strict";
/* core / config module. */
/* Configuration. Point apiBase at the same-origin secure recruitment API. */
const ASSETS = JSON.parse(document.getElementById("embedded-assets").textContent);
const CONFIG = Object.freeze({
  company: "Dashmize",
  intendedDomain: "careers.dashmize.in",
  apiBase: "/api/careers",
  logo: ASSETS.logo, // Existing compact browser favicon.
  wordmark: ASSETS.wordmark,
  wordmarkDark: ASSETS.wordmarkDark,
  heroImage: ASSETS.hero,
  cultureImage: ASSETS.culture,
  authImage: ASSETS.auth
});
const REVIEW_MODE = typeof window.DashmizeReviewAdapter !== "undefined" &&
  (location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1");
const STATIC_MODE = Boolean(document.body.dataset.staticRoute);
const STAGES = ["Received","In review","Shortlisted","Interview","Offer","Hired","Not selected","Withdrawn"];
const JOB_STATES = ["Draft","Published","Closed"];
let JOBS = [];
const MODEL = {
  account: null, jobs: [], profile: null, saved: [], applications: [], notifications: [],
  admin: {jobs:[], applications:[], candidates:[], activity:[], outbox:[]}, jobsStatus:"loading", sessionStatus:"loading"
};
