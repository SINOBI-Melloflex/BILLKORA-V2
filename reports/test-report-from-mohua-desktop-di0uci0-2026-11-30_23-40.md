# Test Report from Mohua

BillKora V2 - second-angle test (stability, security probes, code review)

- Tester GitHub ID: mohua1673
- Tester PC: DESKTOP-DI0UCI0
- Windows user: Mohua khan
- Date/Time: 2026-11-30 23:40:20 (Asia/Dhaka)
- Live URL: https://billkora.tail8cc524.ts.net:8443
- Method: read-only checks. No data was changed.

## 1. Reachability from this PC
- DNS: OK -> 176.58.90.145, 176.58.90.46, 176.58.90.63
- TCP 8443: OPEN

## 2. Stability test (15 requests to home page)
- Min / Avg / Max (ms): 455 / 627 / 2723
- Failed requests: 0 of 15

## 3. Browser behaviour checks
- Home content-type: 
- Page title: 
- Gzip compression: YES (gzip)
- Cache-Control: (not set) - logo/static files re-download every visit
- Mobile user-agent request: status 200, 495 ms
- HEAD request on /: status 200
- Cookie on home page: none set before login
- CORS Allow-Origin: not set

## 4. Security probes (GET only)
- /..%2f..%2fserver.js -> 403 [OK]
- /%2e%2e/%2e%2e/package.json -> 403 [OK]
- /public/../server.js -> 404 [OK]
- /.git/config -> 404 [OK]
- /.env -> 404 [OK]
- Script reflection test: OK (not reflected), status 200
- Very long URL (3000 chars): status 404 (server should not crash; 404/414 is fine)
- Home page still up after probes: status 200

## 5. Code review (repo main branch)
- server.js lines: 218
- TODO/FIXME comments: 0
- console.log calls: 0
- Possible hardcoded credentials in server.js: none found by pattern
- package.json: valid, version 1.3.3, dependencies: 0
- Syntax check (node v26.13.1): PASS
- LICENSE file present: False
- README present: True
- Large static file: logo.png (369 KB) - should be compressed
- Large static file: xlsx.full.min.js (861 KB) - should be compressed

## 6. Summary
- Tested by mohua1673 from DESKTOP-DI0UCI0 as the second tester, from a different PC and a different angle than the first report.
- Anything marked PROBLEM or FAIL above should be treated as a bug to fix.

