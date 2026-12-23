# S52: the critical septimal lift has a linear isolated-wall height cutoff

**Proved.** For 13 distinct positive speeds with exactly six multiples of seven and seven nonmultiples of seven, let A be the largest of the multiples of seven, V the largest nonmultiple. If V>11 A then the set has M>1/14. More precise thresholds 1,2,3,5,7,9,11 depend on the actual common-wall divisor bank, not raw diameter. This is a new scoped closure of a critical split, not the general covering theorem.

Historical [S52 research close](https://github.com/eliottcassidy2000/math/commit/6e619ded263bc9dec7f0b3937a4bf81ebe55ee9c), [receipt](https://github.com/eliottcassidy2000/math/commit/8543f8defdd8d466c6b4dc3a1804ce29cfa897d5). S52 honestly identified the generic counting gap. The later [THM-573 level-seven sieve](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-573-lrc14-level7-sieve-sharpening.md) already treats at least seven multiples of seven for primitive rows (six or fewer outsiders), so that is credited. We treat the critical next case with exactly seven outsiders, where a union bound is equality.

## 1. Replace saturated pigeonholes with moving named owners

Set t=(gamma+j)/7, j mod7. A carrier 7c has distance ||c gamma||, independent of j. For each noncarrier v (unit mod7), a **generic** fine phase gamma marks exactly one forbidden j at threshold 1/14: let k=floor(v gamma+1/2), then
    j_v(gamma) = -k v^{-1} mod7.
Indeed || v(gamma+j)/7 || <= 1/14 iff |v gamma+vj-7k'|<=1/2 for some integer k'. Away from half-integer boundaries the nearest integer k is unique. Thus seven outsiders can block all seven shifts only if their seven named marks form a permutation. Walls for outsider v are gamma=(2l+1)/(2v). At a wall where exactly one outsider changes its mark, that row changes by nonzero -v^{-1}; two adjacent open cells cannot BOTH have permutation occupancy. This holds even if the boundary itself is doubly blocked. If such an isolated wall lies inside an open carrier-safe interval, one adjacent open side produces strict loneliness.

For comparison with the original S52 14-lift coarse tariff: a generic coprime-to-14 speed marks two of fourteen positions; a generic even non-seven-multiple also marks exactly two (one seven-grid center, repeated twice), not the exceptional endpoint bound four. Odd multiples of seven are better bundled into the seven-periodic carrier rather than counted as separate seven-position threats.

## 2. Every short block of maximum-speed walls has an isolated one

Take V the largest noncarrier. Its walls are odd numerators a/(2V), spaced exactly 1/V. Another outsider w<V shares this wall iff aw/V is an odd integer. Put d=V/gcd(V,w), e=w/gcd(V,w). As a odd, overlap requires d and e odd (equivalently same two-adic valuation of V,w) and d|a. Here d>1, so d has an odd prime factor. Importantly 7 does not divide V, so none of these primes is 7.

For the same-two-adic neighbors, choose any prime factor of each d. Let r be the smallest possible number of distinct selected primes (the hitting number of their prime-factor supports), at most six. If there are no same-two-adic neighbors r=0. Any odd numerator avoiding divisibility by the selected primes gives an isolated wall. Translate odd numerators into consecutive indices a=a0+2i: each forbidden odd prime yields exactly one residue class of indices. Thus the appropriate finite Jacobsthal-like quantity is not the full factor count of 2V, only the at-most-six primes actually needed by the physical neighbors, and prime seven is excluded.

**Sharp residue-bank lemma.** Among any B_r consecutive integer indices at least one avoids any r residue classes of distinct odd primes other than seven, where
    r:   0 1 2 3 4 5  6
    B_r: 1 2 3 5 7 9 11.

Elementary proof: at lengths <=11 only primes 3 and 5 can cover more than one site (prime7 forbidden; 11 covers at most one in any 11 consecutive integers). At L=2 and 3 counting suffices for r=1,2. At L=5, r=3 the total capacity is <=2+1+1<5. At L=7,r=4 the only capacity-saturating possibility is three sites mod3 and two mod5 plus two singles. The 3-class of size3 is {0,3,6}; either size2 5-class {0,5} or {1,6} intersects it, so impossible. At L=9,r=5 capacity 3+2+3=8<9. At L=11,r=6, capacity 4+3+4=11; equality needs size4 mod3 (residue0 or1) and size3 mod5 (residue0). Both 3-classes intersect {0,5,10}, so impossible. If either prime is absent, capacities are strictly lower. Sharpness for r=6 at L=10: take 3-class {0,3,6,9}, 5-class {2,7}, and four singleton positions {1,4,5,8} with distinct primes>11 other than seven. CRT realizes such a run for odd numerators. The smaller cases admit analogous sharp elementary covers; this sharpness is about the residue bank, not the LRC height bound. Exhaustive tiny mask search also checks all these lengths (11 at r6 takes four search nodes).

Consequently any open interval of length >B_r/V contains an isolated wall of V. We have no need of equidistribution, no assumption that other outsiders are small, and no factorization-size dependence. An odd-prime obstacle may be coarser than the actual divisor wall, but avoiding the enlarged obstacle is sufficient.

## 3. Apply the lower-dimensional LRC base

The six scaled carrier speeds c=v/7 are distinct and positive, with maximum C=A/7. The known six-speed case gives a gamma0 with min||c gamma0||>=1/7. By the C-Lipschitz property of the min-distance function, the open interval |gamma-gamma0|<1/(14C) (length 1/(7C)=1/A) is strictly safe above 1/14. If V>B_r A, it contains B_r consecutive maximum-speed walls and therefore an isolated one. The preceding permutation argument proves strictness. In particular V>11 A always suffices. If V has different two-adic valuation from every other noncarrier, B_0=1 and V>A suffices. At equality of the numerical bound an open-interval endpoint may tie; we intentionally use strict inequality.

This generalizes to p shifts with unit outsiders, threshold 1/(2p), exactly p outsiders; the local permutation obstruction and collision-denominator test persist. The lower-row input and the residue-bank bound must be adjusted to p. Neither this nor the simple seven-carrier sieve handles five or fewer carriers (eight or more outsiders), or the remaining comparable-height critical packets.

## 4. Recombined archive mechanisms

- [THM-573 level-seven lift](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/01-canon/theorems/THM-573-lrc14-level7-sieve-sharpening.md) gives the subcritical pigeonhole; replacing its zero slack with an actual owner transition is essential.
- [Gilbreath spacing-six optimal CRT guards](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/research/gilbreath-spacing-six-optimal-crt-guards-20261214.md) optimizes named residue coverage under prime constraints. Here the target is the complementary short gap, and lack of prime7 is essential for the exact eleven-position bound (allowing 7 raises the six-prime length to thirteen).
- [Synchronized endpoints beat shift capacity](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/research/lonely-runner-synchronized-endpoints-beat-shift-capacity.md) uses synchronized events to repair a different fixed clock. Here we exploit the opposite possibility, a largest-speed singleton endpoint which must break a full assignment.
- [S51 complete single-replacement classifier](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d) has another exact Jacobsthal window, requiring all residues nonunits. The present critical lift instead uses a short interval in which a named isolated event must survive. This connects the two errors in one-hole versus critical cover proofs without claiming the carriers identical.
- Klein's [S308 local low-margin residue counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/1f6c4424c98daafd48fd308169961ad66e744e2f) show raw height and near-AP geometry do not suffice; the additional retained witness here is the physical marked switch and its divisors.

10,000 seeded exact outsider controls checked both length-13 and refined length-11 odd-numerator blocks, found an isolated wall in every case, and verified that other marks stay fixed and at least one adjacent side has a free lift. The refined eleven-bound is the elementary complete counting proof above, independently checked by the tiny residue mask DFS. No all-height general LRC claim.
