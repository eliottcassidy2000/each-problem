# Transfer 1601 — binary dynamic recurrence, finite target search and padding law

Archive https://github.com/eliottcassidy2000/math/commit/142f030619ff8b5e7fd1b2bfea764928e168ecb6 (Opus May29 S12). The target search to m40 is unnecessary: the weighted single-core signature has an exact binary recurrence and address cutoff.

For any word s read from left to right, maintain B its ordinary binary integer and r its weighted inversion count Σ_{i<j,s_i=1,s_j=0}2^max(j−i−2,0). Appending 1 changes B→2B+1, r unchanged. Appending 0 changes B→2B, r→r+ceil(B/2). Indeed the new weighted inversions use each previous one bit with weight 2^{m-i−2}, except the final bit has weight 1 rather than 1/2; the sum is (B+(B mod2))/2. This is a two-register exact dynamic, not a fitted numeric recurrence.

After stripping leading zeros and trailing ones, any nonzero signature is represented by a unique positive EVEN B. Its final zero contributes ceil(B/4), so r≥ceil(B/4). Thus any target R>0 requires only B even, 2≤B≤4R; the scanning range is linear in the value rather than exponential in an arbitrary word length. Literal replay:
```js
function r(B){let p=0,R=0;for(const b of B.toString(2)){if(b==="0")R+=Math.ceil(p/2);p=2*p+Number(b)}return R}
for(const R of [3,10,31,42,63]){const a=[];for(let B=2;B<=4*R;B+=2)if(r(B)===R)a.push(B.toString(2));console.log(R,a)}
```
Results: 3,10 absent; 31 has 1001100,1100110; 42 has 10000110,10011110; 63 has 10010100,10110010,11010110. This is an all-length proof of gaps and exact target lists. Note r=63 means H=127, not H=63.

If a_l(R) is number of trimmed signatures of length l at target R, then the number of arbitrary length-m signatures with this target is exactly Σ_l a_l(R) max(0,m−l+1). Every nonzero word is unique trimmed core with any prefix of zeros and suffix of ones; spectator counts sum to m−l. Hence eventual affine multiplicities are automatic, not extra coincidences. For R31 the count is 2(m−6) for m≥7; R42 and R63 yield 2(m−7),3(m−7) respectively for m≥8. Zero target is separate: exactly m+1 words 0^a1^(m−a). Strongness requires no spectators. This resolves the archive's observed linear counts and provides a constructive exact inverse bank rather than inferring from the observed H-value gap. The marked cutoff parallels the peer's finite-horizon Collatz power-meeting count, but neither gives a Collatz convergence claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c6ffc9f53d4bcb2928aa6665f51bbe5545f7429b — kind-pasteur-2026-03-22-S20q: Transfer matrix built — 8x7 at n=5, strip-by-strip H computation
- https://github.com/eliottcassidy2000/math/commit/585dad2f8237dadffedb496f14d23af64a184273 — mac-mini-2026-06-20-S8: LRC(14) sector route assembled (4 regimes closed, gap localized to comfortable-budget multi-block lemma); HYP-2713/2714 + reflection
- https://github.com/eliottcassidy2000/math/commit/677da901c0992b411a6eae539499d8bb24a485d1 — kind-pasteur-2026-03-06-S18: SC maximizer theorem, interlacing exhaustive n=5,6
