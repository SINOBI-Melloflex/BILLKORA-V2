# BillKora V2 - Test Report (SINOBI-Melloflex on DESKTOP-O49I3JH)

- Tester GitHub ID: SINOBI-Melloflex
- Tester PC: DESKTOP-O49I3JH
- Windows user: SINOBI
- Date/Time: 2026-11-30 23:37:11 (Asia/Dhaka)
- Live URL: https://billkora.tail8cc524.ts.net:8443
- Method: read-only checks (GET only). No data was changed.

## 1. Network / Connectivity
- DNS resolve: OK -> 176.58.90.145, 176.58.90.63, 176.58.90.46 (public IPs: site looks reachable from the internet, likely Tailscale Funnel)
- TCP port 8443: OPEN

## 2. Page / Route checks
| Path | Status | Time (ms) | Bytes | Expected |
|---|---|---|---|---|
| / | 200 | 2460 | 2059 | 200 or 302 |
| /login | 404 | 418 | 0 | 200/302/404 |
| /logo.png | 200 | 1610 | 377509 | 200 |
| /favicon.ico | 404 | 372 | 0 | 200/404 |
| /robots.txt | 404 | 376 | 0 | 200/404 |
| /this-page-should-not-exist-404 | 404 | 373 | 0 | 404 |
| /server.js | 404 | 374 | 0 | 404 (source must NOT be public) |
| /package.json | 404 | 372 | 0 | 404 (must NOT be public) |
| /data/db.json | 404 | 421 | 0 | 404 (database must NOT be public) |

## 3. Response speed (home page x5)
- Times (ms): 393, 394, 396, 404, 408
- Average: 399 ms

## 4. HTTPS certificate and security headers
- Certificate expires: 1/30/2027 11:54:11 AM
- Issuer: CN=YE1, O=Let's Encrypt, C=US
- Strict-Transport-Security: (not set)
- X-Content-Type-Options: (not set)
- X-Frame-Options: (not set)
- Content-Security-Policy: (not set)
- Server: (not set)
- X-Powered-By: (not set)

## 5. Repository checks (GitHub main branch, cloned to temp)
- Files in repo: 47
- package.json: valid JSON (name: billkora, version: 1.3.3)
- server.js syntax check (node v26.13.0): PASS
- .gitignore protects data/ folder: YES
- Default login admin/admin is documented in public README: change before production use

## 6. Notes / Observations
- Tested by SINOBI-Melloflex from DESKTOP-O49I3JH. A second developer tests from a different PC for a second angle.
- First request was slow (~2.5 s), later average ~450 ms. logo.png is ~377 KB and took ~3.7 s: should be compressed.
- No security headers are set (HSTS, X-Frame-Options, X-Content-Type-Options, CSP).
- /login and /favicon.ico return 404.
- Site resolves to public IPs and README shows admin/admin: verify the live admin password is changed.

