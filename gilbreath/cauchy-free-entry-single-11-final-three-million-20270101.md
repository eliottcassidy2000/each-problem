# Single guard 11: entire final 3*2^20 target interval through 2^24

The phase-conditioned exact free-entry trie certificate with base primes {3,5,7} and only extra prime 11 now covers the contiguous half-open target interval [13631488,16777216). It contains 3,145,728 targets. Global maximum nonbinary depth is 233 at 13798941, so each target is binary by depth 234, in particular at row 238, under the stated physical parity/bit-length bands and guard assumptions.

This extends the previous [2^21 target panel](https://github.com/eliottcassidy2000/each-problem/commit/77e80334a5a32084de5c97a9f0e0d107fb6506c2), [next block](https://github.com/eliottcassidy2000/each-problem/commit/3d8d43de5ef069ac9c34c89e5c86330e2a1a0232), and [2.5-million milestone](https://github.com/eliottcassidy2000/each-problem/commit/c3632f9e1afd849e3df92204c1bb647ce5ba05f4). Same compiler G=1155, free unit phase entry/exit, 500-gap left/right collars with right clipped at the supplied prime-sieve endpoint N=2^24, actual bit-length + parity bands. The final two block stdout lines:
```
PASS 16252928 16515072 211 16392403 1117344 310543124 247651940
PASS 16515072 16777216 231 16653434 1294239 379127417 288699893
```
Actual final block progress:
```
through 16728064 size 45 max 231 at 16653434 peak 1294239 total 310871967 visits 237146601
through 16744448 size 95 max 231 at 16653434 peak 1294239 total 330774396 visits 252640248
through 16760832 size 328 max 231 at 16653434 peak 1294239 total 351901394 visits 268726330
through 16777215 size 114 max 231 at 16653434 peak 1294239 total 379127417 visits 288699893
```
All 12 quarter-million blocks (the original 2^21 panel and today's four new blocks) passed; original subrange boundaries were recorded in the linked reports, not claimed as identical execution partitions. In the final four blocks maxima are 231,202,211,231. The smallest extra prime 11 is sufficient over this entire final segment, and a baseline-only witness in the subinterval already proves at least one extra guard necessary for these free-phase band constraints. This is not a proof for all 2^24 targets with guard 11, and it does not imply the infinite Gilbreath conjecture. The rest of the finite physical panel uses the separate earlier certificate. The endpoint clipping does not enforce a physical fixed right phase.
