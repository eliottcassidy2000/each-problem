# A strictly smaller 16M row238 certificate: eliminate 7757

The exact 20-extra 16M certificate is f80552cafd7f4fe4c22a946b8110f41c5d45b7b7. The new budget permits eliminating 7757 despite the old 8M row174 forced clause. Same full finite guard model, same offsets and right-profile scanner, no endpoint pin, now cap238 for direct certification:
```
./scan 16777216 238 11 13 17 19 23 29 37 43 71 89 131 157 569 1319 2683 3593 53 107 199
16777216 238 310248343 237 10655497 124800 228575223 124800 257728618
```
Run exited successfully after processing the entire tape. The peak stays 124800; total retained exact states increase by 164622, but no profile goes beyond row237. The true cone's depth237 witness from f80552cafd7f4fe4c22a946b8110f41c5d45b7b7 still applies. Therefore 19 extras suffice. This does not establish optimality.

The 19 extras are 11,13,17,19,23,29,37,43,53,71,89,107,131,157,199,569,1319,2683,3593, with max3593 and sum9163. New lower clause already proved: {17,2591,4357}, e88c21f928a513ffe937bf7d7081286d6f5cc501. Further reductions are in progress.
