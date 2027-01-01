# Mixed exact endpoint and guard cost: 4, 9, and a two-erasure lower bound

Use the [four-guard six-region certificate and replay](https://github.com/eliottcassidy2000/each-problem/commit/27265b510c5a136df69e66b81350d5321d5daa51) unchanged: actual row 230 of the first 2²⁴ half-gaps from 3, mandatory 3,5,7,17,53, exact parity and least dyadic ceiling. Each additional distinct whole-tape prime guard or revealed named endpoint equals one observation. Compare with actual endpoint values and allow no repeated identical queries. Erasures remove entire optional observations. These are certificates for the actual row, not all possible answer patterns.

**No loss: exactly 4, with 80 optimum sets.** Use primes 11 and 31 and pick one from each of the following two rows. A:j means endpoint 10655258+j.

    47,67,103,1217,1531,2864363,4083241 or A:173,A:174,A:178
    19,397,1249,8087,483407 or A:186,A:187,A:188

**One erasure: exactly 9.** Take A:213 and the primes 11,19,23,31,43,47,67,397.

**Two erasures require at least 14.** Three are impossible with distinct observations.

## Lower bounds

The four A witnesses in the linked certificate have rejecting sets exactly the two rows above and

    31,6190747 or A:213
    11,17446651 or A:213.

Call the union of these four sets W. The only double hit is A:213. We use the following consequence of the published E,F tests. All of W except 31 fails on E and all of W except 11 fails on F. Moreover no *single* observation outside W rescues both of these respective failures. An endpoint query cannot do so since the local failing tapes splice into the literal tape on disjoint regions. Correction: both 43 and 181 rescue F, not just 181. The [new literal witnesses](six-witness-row230-complete-erasure-curve.md) force any common rescue to be one of these, and E fails even with both. They also sharpen the two-erasure cost to exactly 15. These are separate tests; we are not erasing two guards simultaneously in this claim.

Without A:213 a bank of ≤4 needs one per row and then E and F force 31 and 11. With A:213 it needs two other hits in the first two displayed rows, leaving only one free observation. If this is 31 or 11 the other region fails; if neither, even both failures together cannot be cured. This proves necessity.

With one erasure every row needs two hits, hence ≥7 members of W. At least two outsiders are needed: after losing 31 the full W without it fails E, and likewise for 11 and F. If either guard is missing from the original bank the same failure applies without erasing it. Thus ≥9. For two erasures all four rows need three hits, hence ≥11 inside W. With ≤2 outsiders, erase all but at most one of them and also erase 31 (respectively 11). The same common remaining outsider would have to rescue both tests. So ≥14. One row has only three available tests, proving the final impossibility.

## Upper bounds and exact replay delta

For the four-observation lists, 11 and 31 cover B through F. For nine observations after one erasure, B–D retain at least one of their successful alternatives (11 or 31; 31 or 47; 11 or 67). If 31 disappears E is covered by 11,19,47,67,23. If 11 disappears F is covered by 31,19,47,67,43. Otherwise E and F are automatic. In A any single loss other than 11 or 31 leaves an ordinary four-guard optimum. It remains to check A for the two exceptional losses and for the 80 possible mixed minima.

In the linked Python replay change the signature to `def wins(data, guards, reads=()):` and immediately after building T insert `for j in reads: T[j]={P[j]}`. Literal endpoints are always legal and replacing before the backward pass excludes precisely the wrong paths. After construction of rows add:

```python
for a in [*rows[2],-173,-174,-178]:
 for b in [*rows[3],-186,-187,-188]:
  assert wins(D[0],{11,31}|{x for x in (a,b) if x>0},
              {-x for x in (a,b) if x<0})
for q in [11,31]:
 assert wins(D[0],{q,19,47,67,397,23,43},{213})
```

All 80+2 tests pass. No assertion here that the bound 14 is attained or that any uniform infinite prime-gap theorem follows.
