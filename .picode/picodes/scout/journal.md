
<!-- 2026-08-04 13:56 -->
Working on: Diagnose why `/` redirects to `/home` (read-only scout)
Done: Found root cause — `astro.config.mjs` had `redirects: { '/': '/home' }` added in f2712d1 (2025-10-25), removed in 4668380 (2026-08-02); confirmed no redirect in current source, last build, or live site (GoDaddy DPS placeholder, /home 404s); report sent to coordinator
Doing: Nothing — investigation closed
Next: Await coordinator decision (delete home.astro, fix duplicate canonical, redeploy, renew TLS)
Blockers: none
