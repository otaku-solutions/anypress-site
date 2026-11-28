// The Black Friday deal window: start a website plan on yearly billing and the first month of Care is free.
// Pages are prerendered, so the window is checked in the visitor's browser before the page paints (DEAL_BOOT),
// not at build time: the bar and the /pricing line appear and disappear on their own, with no redeploy.
// No price lives here; pages read prices from pricing.json through site.ts and care.ts.

/** Fri Nov 27, 2026, 12:00am PT (PST is UTC-8). */
export const DEAL_START = Date.parse("2026-11-27T00:00:00-08:00");
/** Mon Nov 30, 2026, 11:59pm PT: the last moment the deal counts. */
export const DEAL_END = Date.parse("2026-11-30T23:59:59.999-08:00");

/** True while the deal is on, for a time in milliseconds since 1970. */
export function dealLive(now: number, start = DEAL_START, end = DEAL_END): boolean {
  return now >= start && now <= end;
}

/**
 * Runs in <head> before the page paints. Sets data-deal="on" on <html> while the deal is on; CSS in sketch.css
 * then shows `.deal-only` and hides `.deal-hide`. Without JavaScript the deal stays hidden.
 */
export function dealBoot(start = DEAL_START, end = DEAL_END): string {
  return `try{var n=Date.now();if(n>=${start}&&n<=${end})document.documentElement.setAttribute('data-deal','on')}catch(e){}`;
}
