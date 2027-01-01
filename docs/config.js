/*
 * Public site configuration only. Do not put OAuth secrets or session tokens here.
 * Set FLY_API_BASE to the origin of a deployed Worker (for example, the origin
 * shown by your own deployment). Leave it blank to use same-origin /api routes.
 * The checked-in static site does not include a deployed Worker URL.
 */
window.FLY_API_BASE = typeof window.FLY_API_BASE === 'string' ? window.FLY_API_BASE : '';
