# Exact wall histograms for rational-angle chord-switch tournament movies

Source: [S480 metric lifts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/tournament-analysis-metric-lifts-s480.md), particularly its requested flip-event ledger. For an integer speed set with distinct named labels, consider every unordered label pair with positive difference d. Repeated d values count with multiplicity.

A circular-distance threshold is ||dt||=r/s with gcd(r,s)=1 and 0<r/s<1/2. On the unit circle the corresponding chord threshold is 2 sin(pi r/s); strict crossing flips the associated base arc. Each named edge has 2d events per period; simultaneous events must be counted jointly.

## Exact single-threshold histogram
For each positive divisor h of any d with gcd(d/h,s)=1, define a bank of named edges grouped by the folded unit class u=±(d/h) mod s. Let n(h,u) be the number in its group (with original labels retained). Then this group appears, unchanged, at exactly
```
2 phi(sh) / phi(s)
```
distinct reduced rational times of denominator sh. One half have each of the two signed orientations, which are opposite; the sign of the individual edge relative to the chosen representative u is the sign of d/h modulo s. There are no other events. Summing this multiplicity over nonempty classes gives the total number of movie walls; grouping by n(h,u) gives their entire size histogram. In particular, the histogram, and the multiset of named switch banks up to global sign reversal, depend only on the denominator s, not the numerator r.

### Proof
Write t=p/q in lowest terms. The threshold equation is equivalent to q/gcd(q,d)=s, which gives q=sh with h|d and gcd(d/h,s)=1, together with (d/h)p=±r mod s. Thus p mod s is a unit and determines one folded class u; distinct classes give disjoint p-residues. Reduction U(sh)->U(s) is surjective, with each fiber phi(sh)/phi(s), by prime-power CRT. Each of the two allowable p-residue classes is distinct since s>=3. This proves the enumeration and signed statement. Distinct reduced denominators do not collide. At each event the distance function is linear with nonzero slope ±d locally, so the open-interval tournament differs by exactly the stated named edge set, independent of tie convention at the instant.

An immediate two-edge corollary: with g=gcd(d,e), A=d/g,B=e/g, their common wall count is 2g if s divides A-B or A+B, and zero otherwise. The two congruences cannot both hold because gcd(A,B)=1 and s>=3. For any finite bank of differences, intersection count is 2g exactly when all d/g are units modulo s and equal up to sign; otherwise zero. Indeed Bezout forces gt=(r/s)k mod 1 from a common event, and k must be a unit mod s.

## General finite rational-angle annulus/shell bank
For distinct boundaries r_j/s_j, form for each possible q a list of rows (named edge, j, a=d/h, s_j,r_j) with q=s_j h and h|d, gcd(a,s_j)=1. Set L=lcm of the row denominators s_j, so L|q. For each k in U(L), keep exactly the rows satisfying a k=±r_j mod s_j. That complete signed row set occurs at phi(q)/phi(L) distinct reduced times. In an annulus use the additional sign specifying whether that boundary enters or exits the annulus. No edge can hit two different distance thresholds at the same time. Thus this is an exact joint event histogram even if two boundaries share only some denominators. The proof is precisely the same CRT fiber argument with q fixed and the simultaneous modulus L, not a sum of marginal histograms.

## Reproducible finite check
1. For s=3..14, every reduced numerator 0<r<s/2, n=3..8 and speeds x_i=i^2+(seed+1)i for seed=0..10, enumerate each literal time (j±r/s)/d, reduce and count all named simultaneous switches. Independently group by h and folded unit class. All 2046 cases agree.
2. For the five threshold banks {1/3,1/4}, {1/5,2/5}, {1/6,1/7,2/7}, {1/4,1/8,3/8}, {1/3,2/9,1/5}, n=3..7 and x_i=i^2+seed*i with seed=1..8, use literal reduced-time enumeration and the common-L grouping independently. All 200 cases agree.

## Crosswalk
- [S450 two-grid boundary decoder](https://github.com/eliottcassidy2000/each-problem/commit/8c9718254f19c9ed9b798ffcf921dc4bc775180f) keeps rational boundary labels before mixing cell interiors.
- [S410 shifted-unit count](https://github.com/eliottcassidy2000/each-problem/commit/68144492c409c2d6f4f125c6e8ecf7bfa85f8413) supplies the exact phi(q)/phi(Q) local multiplicity; here it counts simultaneous physical flips.
- [S470 pressure switch tariff](https://github.com/eliottcassidy2000/each-problem/commit/56f76e3084b909d03824b017102f9b934ce48221) is a different, nearest-neighbor moving gauge where equality of two distances defines walls rather than a fixed threshold.
- [Nemenyi score-lumping](https://github.com/eliottcassidy2000/each-problem/commit/288a6f5a81ab9562ab424a6ea16733f00b4fd075) emphasizes why named edge sets should be retained rather than reducing every wall to its size.

Status: exact event bank for rational-angle threshold/annulus movies, including all simultaneous flips. The circular-time order and chamber lengths are additional information; neither their histogram nor the raw event count proves Lonely Runner.
