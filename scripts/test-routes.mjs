#!/usr/bin/env node
/**
 * Route smoke tests — run while dev server is up:
 *   npm run dev
 *   npm run test:routes
 */

const BASE = process.env.BASE_URL || "http://localhost:3000";

/** @type {{ path: string; expect: number; redirect?: string; label?: string }[]} */
const ROUTES = [
  { path: "/", expect: 200, label: "Homepage" },
  { path: "/booking", expect: 200, label: "Booking calendar" },
  { path: "/register", expect: 200, label: "Client registration" },
  { path: "/intake", expect: 307, redirect: "/register", label: "Intake alias" },
  { path: "/dashboard", expect: 200, label: "Dashboard / login" },
  { path: "/resources", expect: 200, label: "Resources" },
  { path: "/reflective-space", expect: 200, label: "Reflective space" },
  { path: "/afyana", expect: 200, label: "Afyana" },
  { path: "/get-started", expect: 307, redirect: "/booking", label: "Get started alias" },
  { path: "/login", expect: 307, redirect: "/dashboard", label: "Login alias" },
  { path: "/book", expect: 307, redirect: "/booking", label: "Book alias" },
  { path: "/avyanna", expect: 307, redirect: "/afyana", label: "Avyanna typo alias" },
  { path: "/about", expect: 200, label: "About page" },
  { path: "/contact", expect: 200, label: "Contact page" },
  { path: "/api/availability", expect: 200, label: "Availability API" },
  // Known broken paths that must NOT 404 silently for users
  { path: "/booking?date=2026-06-03&time=09:00", expect: 200, label: "Booking with query params" },
];

/** Paths that must return 404 */
const MUST_404 = ["/this-page-does-not-exist", "/booking."];

async function checkRoute({ path, expect, redirect, label }) {
  const url = `${BASE}${path}`;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const location = res.headers.get("location");
    const ok =
      res.status === expect &&
      (redirect === undefined ||
        location === redirect ||
        location === `${BASE}${redirect}` ||
        location?.endsWith(redirect));

    if (!ok) {
      console.error(`FAIL  ${label || path}`);
      console.error(`      expected ${expect}${redirect ? ` -> ${redirect}` : ""}, got ${res.status}${location ? ` -> ${location}` : ""}`);
      return false;
    }

    console.log(`OK    ${label || path} (${res.status})`);
    return true;
  } catch (err) {
    console.error(`FAIL  ${label || path}`);
    console.error(`      ${err.message}`);
    return false;
  }
}

async function checkMust404(path) {
  try {
    const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
    if (res.status === 404) {
      console.log(`OK    ${path} correctly returns 404`);
      return true;
    }
    console.error(`FAIL  ${path} should 404, got ${res.status}`);
    return false;
  } catch (err) {
    console.error(`FAIL  ${path}: ${err.message}`);
    return false;
  }
}

async function checkServerUp() {
  try {
    await fetch(BASE, { redirect: "manual" });
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log(`Testing routes at ${BASE}\n`);

  if (!(await checkServerUp())) {
    console.error("ERROR: Dev server is not running.");
    console.error("Start it first:  npm run dev:clean");
    process.exit(1);
  }

  let passed = 0;
  let failed = 0;

  for (const route of ROUTES) {
    if (await checkRoute(route)) passed++;
    else failed++;
  }

  for (const path of MUST_404) {
    if (await checkMust404(path)) passed++;
    else failed++;
  }

  console.log(`\n${passed} passed, ${failed} failed`);

  if (failed > 0) {
    process.exit(1);
  }
}

main();
