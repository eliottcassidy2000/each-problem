# Transfer 1746 (S546): exact zero-branch cover census and first coupling seam

Source [S546 prime-power/product-tree zero-branch audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58237-L58243) reports bounded primitive speed-set survivor counts 25/16,44/30,70/50,104/77,147/112,200/156,264/210 for even n=6,...,18 with max speed B=n+2. Here are closed all-order formulas explaining those counts and the first place independent covering obligations couple.

A set V of n−1 speeds in [1,B] survives the q-divisibility sieve for all q≤N iff each q∈{2,...,N} has at least one multiple in V. For open-witness pruning N=n−1; for compactified pruning include N=n. This is a necessary condition for a corresponding counterexample, not a sufficient one.

## 1. Maximal denominator obligations

It is enough to check just q in Q={floor(N/2)+1,...,N}. Necessity is immediate. For any smaller q≥2, multiply by floor(N/q): its greatest multiple ≤N lies strictly above N/2, hence in Q, and any speed covering that obligation also covers q. Thus all of the sieve is represented by |Q|=ceil(N/2) maximal denominators. For each q its allowable speed pool A_q is the set of multiples of q in [1,B].

If all these pools are disjoint, covering V is equivalent to omitting a subset of [1,B] containing no full pool. Write x for an omitted speed. The number of V of size n−1 is the coefficient of x^(B−n+1) in

`(1+x)^U · Π_{q∈Q} [(1+x)^|A_q| − x^|A_q|]`,

where U counts elements outside the pools. A pool of size 1 is forced; a pool of size 2 contributes 1+2x. The required minimum number of chosen speeds in disjoint pools is |Q|. This is an exact product-tree count, not an independent-probability approximation.

## 2. Closed formulas at B=n+2 for every even n≥6

Write n=2m with m≥3.

For N=2m−1, Q=m,...,2m−1. At B=2m+2 the two pools {m,2m}, {m+1,2m+2} are double, and the others are singleton. (At m=3 the first pool is still double, since B=8<9.) They are pairwise disjoint. There are m−2 forced speeds; of the remaining m+4 labels omit exactly 3, but never both elements of either double pool. Consequently

`open_survivors = binom(m+4,3) − 2(m+2).`

For N=2m, Q=m+1,...,2m. Only {m+1,2m+2} is double; m−1 others forced. From m+3 remaining labels omit 3 without omitting this pair:

`compact_survivors = binom(m+3,3) − (m+1).`

Every V counted is primitive: |V|=2m−1>m+1=floor(B/2) for m≥3, except m=2 not covered. No common prime can divide that many distinct integers in [B]. For m=3..9 these formulas give exactly
(25,16),(44,30),(70,50),(104,77),(147,112),(200,156),(264,210), reproducing the archived counts without enumerating speed sets. The open minimum cover m likewise follows from the disjoint pools, and so does the compact minimum m. This is why the archive always sees the n/2 cover width in its bounded boxes.

## 3. Exact first coupling threshold beyond the bounded boxes

Put a=floor(N/2)+1=min Q. For N≥9, set d=ceil(a/2). Then the first B at which two distinct maximal-denominator pools share a speed is

`B_* = 6d.`

Indeed 2d and 3d both belong to Q (2d≥a and 3d≤N for N≥9). Their first common multiple is 6d. Conversely a speed covering two distinct q,q'∈Q cannot equal one of them, since both exceed N/2 and the larger is ≤N. Both divisors therefore have quotients ≥2 in that speed. If one quotient is ≥4, the speed is ≥4a>6 ceil(a/2) for a≥5. Otherwise its two quotients must be 2,3; then it is a multiple of 6 ≥3a, whose smallest value is 6ceil(a/2). This proves minimality. At B=B_* exactly one shared speed exists, namely 6d, and it belongs to exactly the two pools at 2d and 3d. No other coupling can occur earlier or at the same bound, because no other multiple of6 lies between 3a and 6ceil(a/2), and quotient≥4 is impossible.

The two affected pools are exactly {2d,4d,6d} and {3d,6d}. Their joint omission polynomial is not the product of independent factors. If the shared speed is retained, all other three may be omitted freely; if it is omitted, 3d must stay and at least one of 2d,4d must stay. Thus replace the two factors by

`(1+x)^3 + x(1+2x) = 1+4x+5x²+x³.`

Every other pool is still disjoint, with its usual factor. The minimum number of chosen speeds to cover all obligations drops by exactly one at B_*. This is the first genuine shared-owner higher-order seam in the maximal product tree, with an explicit four-vertex local repair polynomial. Whether the resulting counted V are primitive requires a separate gcd check if B is too large; the cover polynomial counts all speed sets.

For n14 open N13 gives a=7,d=4,B*=24, coupling q=8 and12 at24. Compact N14 gives a=8,d=4 and the same seam. At n18 open N17 gives a=9,d=5,B*=30, coupling q=10,15; compact N18 likewise a=10,d=5. This identifies a finite cutoff hidden by the n+2 bound.

Connections: [S546 product-tree audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58237-L58243), [cellwise recombination in the Farey moment](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [marked divisor/full-support count](https://github.com/eliottcassidy2000/each-problem/commit/f9c2436a4d83da1dcfc145aaed8413089107b342). The [K4 odd scaffold](https://github.com/eliottcassidy2000/each-problem/commit/088366d257780669ba2d61ef34084945d7ab2156) demonstrates the analogous distinction: a shared label first changes independent occupancy into a joint register. This is an exact finite divisibility-sieve law, not an unrestricted LRC proof or a claim that the first coupling creates an actual counterexample.
