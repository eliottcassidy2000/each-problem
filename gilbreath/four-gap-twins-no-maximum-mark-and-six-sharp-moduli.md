# One border-order bit resolves every four-gap full-sign height alias

This extends the [fixed-maximum chamber certificate and first sharp mod-10 prime witness](https://github.com/eliottcassidy2000/math/blob/031e4e17b96703315e6a7dfeff0e868e9bd6525d/research/gilbreath_four_gap_full_sign_chambers_mod10_sharp_84_20261215.md). With the gap bag and all signs fixed, no assumption on the maximum is needed. Use the same sorted-increment feasibility proof, now allowing all three increments to vanish independently and not requiring the maximum addresses to agree. The exact replay finds just four feasible orientation classes (two up to reversal).

Dropping that mark gives just one more reversal class, still an **endpoint-only exchange** and still with all four gaps distinct. Write it as (c,a,b,d) and (d,a,b,c), where a<b<c<d. With h=d−c, its strict conditions are b−a>h and c>2b−a. The shared sign word is `-++ / -+ / -` and the apices are again s and 2h+s, now with s=b−a−h. In particular **one order bit comparing the first and last raw gaps fixes the apex given the bag and full sign word, even without the maximum-slot mark**. Zero extra bits cannot suffice because the displayed pairs are genuine collisions.

For a cap-four twin in this second chamber, write b=a+h+s and c=a+2h+2s+2+v, with s=2 or 4 and a,v as above. The span correction to 6h is 4a+5s+4+2v. Running the same mod-3/5 arithmetic on these two orders gives the corrections, in order h=0,2,…,28 mod 30:
```
30,42,38,30,30,38,32,30,38,30,30,38,30,30,38.
```
None is smaller than the inner-maximum minimum; the two tie only at h≡12 (mod 30). Thus the earlier span formula also applies **without** the maximum slot or a uniqueness assumption.

The first chamber's minimum is actually attained on consecutive primes at every even modulus 2 through 12 (and hence at any observing modulus whose least even multiple is one of those). The newly checked pairs are:

| Least even multiple | Sharp span | Two consecutive-prime starts |
|---:|---:|---:|
| 2 | 36 | 22,157 and 16,657 |
| 4 | 48 | 160,031 and 326,611 |
| 6 | 62 | 791,969 and 239,171 |
| 8 | 72 | 427,787 and 3,919,099 |
| 10 | 84 | 4,215,317 and 12,673,567 |
| 12 | 104 | 9,459,299 and 16,045,979 |

For moduli below 10 this gives the minimum among windows starting past 5. The starting-at-3 gap bag (2,2,4,2) has total 10 and cannot enter either real chamber, since a collision needs four distinct raw gaps. The starting-at-5 bag (2,4,2,4) likewise cannot enter either chamber. Starting at 2 has a uniquely placed odd gap in the prime sequence and cannot have a distinct prime twin with the same gap bag. This handles the cutoff for those moduli too. Nothing here asserts an infinite family of actual prime twins.

## Reproduction

Use the chamber program in the linked fixed-maximum note. Remove the test that the two maximum slots agree; change the case signature to `w=[a,b,c]` for all eight binary vectors; add the matching nonnegativity/equality constraints at all three increment slots. Require the endpoint exchange, but admit the second sign pair as well. The counts become 760 tested and four feasible oriented chambers. For the second arithmetic table, instead loop over `4*a+5*s+4+2*v<=42` and apply both 3- and 5-wheel checks to `[c,a,b,c+h]` and its endpoint swap. The listed prime starts can be checked by trial division through the stated span.
