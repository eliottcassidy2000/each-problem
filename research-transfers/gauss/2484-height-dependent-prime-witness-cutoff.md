# Transfer 2484 — height-dependent prime cutoff, equivalent infinite-prime obstruction

Source https://github.com/eliottcassidy2000/math/commit/e00d928e4bde1fbd4b54193bb8aca11ffc71069e (mac-mini S36). A prime witness bank cannot be uniform by transfer 2482. A precise cutoff does hold for each finite speed set with strict clearance, and it explains why the proposed uniform bound on number of bad primes was itself a major target.

Let S be distinct positive integer speeds, V=max S, M=max_t min_v ||vt||. Take threshold 1/q, q≥2 composite (q=14). The function is V-Lipschitz and piecewise-linear. It attains its maximum at t=a/d with d≤2V: cut at all tent corners k/(2v) and all intersections of signed affine pieces of distinct tents, whose denominators divide v+w or |v−w|. On the resulting linear cells the minimum is affine, so choose a cell endpoint maximizing it. Then M is an integer multiple of 1/d. If M>1/q, write δ=M−1/q≥1/(qd)≥1/(2qV). A nearest grid point at denominator p (or any positive integer p) lies within 1/(2p) of the maximizing phase. Therefore every p>V/(2δ) has a strict witness, in particular every p>q V². Such a point cannot be zero modulo p.

Conversely if M≤1/q and prime p does not divide q, no phase a/p is 1/q-safe: equality at a rational phase of denominator p would require q|p since some tent takes the exact rational value 1/q. Hence for q=14 every prime p≥17 is covered in that case. We obtain the exact equivalence
  infinitely many covered primes p≥17  ⇔  M≤1/14,
and if M>1/14 the last possible bad prime is at most 14V². This is a strict-versus-nonstrict criterion, not a proof of LRC: the equality case includes valid lonely families. In the covered family with some multiple of 14, the uniform claim that bad-prime count is finite for every primitive S is precisely a strict-clearance theorem; the uniform *number* bound independent of S is false by CRT. For fixed V the test may be made finite, e.g. any prime >14V² witnesses every strictly safe set of that height. The bound does not presuppose strictness for all sets. 

One could retain δ from a known active pair rather than worst-case V², and use an adaptive set of primes covering the explicit width; that is a constructive certificate once a strict peak is known, not a replacement for the peak existence proof.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447 — near-AP versus dissociated branch: a magnitude budget is essential
- https://github.com/eliottcassidy2000/math/commit/530ab82208831a28a5d986f333ba98510893e653 — parity at the exact boundary: equality and strict witness have different arithmetic
- https://github.com/eliottcassidy2000/math/commit/86d483eb45cdc30356592146060203ff66392931 — coverer height dichotomy: denominator bound yields finite checks only after fixing the physical height
