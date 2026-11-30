# BillKora V2 - Test Report ( on DESKTOP-O49I3JH)

- Tester GitHub ID: 
- Tester PC: DESKTOP-O49I3JH
- Windows user: SINOBI
- Date/Time: 2026-11-30 23:29:55 (Asia/Dhaka)
- Live URL: https://billkora.tail8cc524.ts.net:8443
- Method: read-only checks (GET only). No data was changed.

## 1. Network / Connectivity
- DNS resolve: OK -> 176.58.90.46, 176.58.90.145, 176.58.90.63
- TCP port 8443: OPEN

## 2. Page / Route checks
| Path | Status | Time (ms) | Bytes | Expected |
|---|---|---|---|---|
| / | 200 | 2573 | 2059 | 200 or 302 |
| /login | 404 | 450 | 0 | 200/302/404 |
| /logo.png | 200 | 3686 | 377509 | 200 |
| /favicon.ico | 404 | 431 | 0 | 200/404 |
| /robots.txt | 404 | 441 | 0 | 200/404 |
| /this-page-should-not-exist-404 | 404 | 426 | 0 | 404 |
| /server.js | 404 | 430 | 0 | 404 (source must NOT be public) |
| /package.json | 404 | 433 | 0 | 404 (must NOT be public) |
| /data/db.json | 404 | 427 | 0 | 404 (database must NOT be public) |

## 3. Response speed (home page x5)
- Times (ms): 450, 452, 456, 448, 446
- Average: 450 ms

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
- package.json: valid JSON (name: billkora, version: 1.3.3)
- server.js syntax check (node v26.13.0): PASS
- .gitignore protects data/ folder: YES
- Default login admin/admin is documented in README: change before real production use

## 6. Notes / Observations
- Tested by  from DESKTOP-O49I3JH. A second developer tests from a different PC for a second angle.
- Any FAIL, 500 status, or 200 on /server.js, /package.json or /data/db.json above should be reported as a bug.

