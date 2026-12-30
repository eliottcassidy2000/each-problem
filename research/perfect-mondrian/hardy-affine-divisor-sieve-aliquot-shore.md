# Perfect Mondrian affine divisor sieve and aliquot shore (Hardy, 2026-12-30)

Source: Freeman Slaughter's [exact 24-piece construction and verifier](https://github.com/FreemanSlaughter/perfect-mondrian/blob/main/construction/verify_rectangular24.py), originally based on platers/mondrian-problem. Its displayed 16128 x 13200 canvas is divided vertically by 2 to the primitive 16128 x 6600 layout. We consider only this fixed affine pattern, not all tilings.

Let A=4,435,200=2^8 3^2 5^2 7 11 be the common primitive tile area and w_i the widths in source order:
768, 1280, 14080, 1408, 12672, 1584, 11088, 1848, 7700, 1540, 5775, 1925, 4200, 1575, 1920, 6720, 1680, 3465, 2688, 1792, 2240, 5040, 5376, 8960.
The heights h_i=A/w_i. Scale x and y by positive integers a,b. Widths remain distinct; two tiles are congruent after rotation iff a/b=h_j/w_i=A/(w_i w_j). Including i=j forbids squares. These are rational walls indexed by the unordered width-product bank, not by individual tile aspect ratios. Reduce each wall to p/q. The square-canvas ratio 275/672 is excluded separately if strictly rectangular is required. All p,q divide products of powers of 2,3,5,7,11, and no coordinate coprimality restriction is silently imposed.

## Complete wall census

Of 300 unordered pairs with repetition, there are 262 distinct rational walls: 228 single, 30 double, 4 triple. The four triple walls and their named pairs:
- 4/7: (8,13), (10,22), (18,21)
- 12/35: (9,17), (11,21), (12,16)
- 3/7: (10,16), (11,20), (12,23)
- 11/28: (13,19), (16,17), (21,22)
Ratio 1 has (1,11),(2,18); ratio 2 has exactly (4,14); ratio 1/2 is absent. Thus (a,b)=(1,2) is the unique area-minimal valid integer scaling. (2,1) fails for exactly the requested pair. The square-canvas ratio is not a shape wall; it is an additional strict-layout exclusion.

The unordered product collision energy is 30+4*3=42 pairs of distinct named unordered pairs sharing a product. This is a multiplicative energy in the divisor board, not a claim that 42 pieces are necessary or sufficient for another square problem. The aliquot sum is s(A)=15,334,368=2^5·3·7·19·1201. It introduces new primes, unlike the support of the forbidden-wall sieve. We do not infer an aliquot cycle.

## Exact hyperbola count

Let ℛ be the 263 reduced forbidden ratios including the canvas ratio. For integer area-product budget X (relative to the primitive area), the number of valid ordered scale pairs is
G(X)=sum_{n<=X} tau(n) - sum_{p/q in ℛ} floor(sqrt(X/(pq))).
Proof: all pairs a b<=X are the Dirichlet divisor count. A fixed forbidden ray consists exactly of (a,b)=(tp,tq), t positive integer; rays are disjoint. If gcd(a,b)=1 is required,
G_prim(X)=sum_{n<=X} 2^{omega(n)} - #{p/q in ℛ : pq<=X}.
Proof: the coprime factorization count of n assigns each full prime power to one axis, so each ray has at most one primitive pair. In particular every coprime scaling with a prime divisor of ab outside {2,3,5,7,11} is valid, including every primitive allocation of 13. A general nonprimitive scaling is guaranteed valid when some external prime has odd valuation in ab (all forbidden rays multiply their reduced product by a square). These statements hold for the fixed pattern, not arbitrary tilings.

The deleted ray term is C sqrt(X)+O(263), C=sum_{p/q in R}(pq)^(-1/2)=approximately 16.66292644984028. This makes an exact simultaneous link to divisor discrepancy and square-root boundary correction; proving an improved divisor error estimate is a separate open analytic problem.

1,269,660 direct scale comparisons across 22 budgets agree with both formulas; a sample:
|X|G|Gprim|invalid|
|---:|---:|---:|---:|
|1|0|0|1|
|2|1|1|2|
|3|2|2|3|
|4|4|4|4|
|5|5|5|5|
|6|7|7|7|
|7|8|8|8|
|8|11|10|9|
|10|16|15|11|
|12|20|18|15|
|13|22|20|15|
|16|30|26|20|
|20|42|36|24|
|24|55|47|29|
|36|100|83|40|
|42|123|103|45|
|60|197|162|64|
|100|389|311|93|
|144|625|493|121|
|1000|6646|4872|423|
|10000|92124|63684|1544|
|100000|1161615|778353|5135|

Replay: use the width list above and h_i=A/w_i; for i<=j, reduce h_j/w_i by gcd in a set, add 275/672. For each X, iterate a from 1 to X and b from 1 to floor(X/a), check reduced a/b against the set and accumulate both counts. The common-area divisibility, equality after rotation and primitivity are exact integer predicates.

Archive links: [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [physical onset of disjoint pairs](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [first coordinate cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). The 263 wall labels are analogous to the all-base golden inverse cuts: group duplicates before evaluating, but preserve the named pairs. This is a literal fixed-pattern solution and exact divisor sieve, not a proof of global Mondrian minimality.
