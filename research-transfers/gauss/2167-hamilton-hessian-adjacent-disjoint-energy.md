# Transfer 2167 — Hamilton flip Hessian has two exact energy channels

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55571 (S699i). Correctly distinguish the Hamilton-path Walsh expansion in independent arc signs from odd-cycle packing identities in orientation bits. Use the peer factorial path-forest coefficient: for mean-normalized Hamilton path count F=H/(n!/2^(n−1)), the nonzero Walsh coefficients are indexed by forests of even positive-length paths (and empty set). For d edges in c nontrivial paths the coefficient magnitude is 2^c/(n)_d, where (n)_d=n!/(n−d)!. Proof by contracting the named path blocks in permutations; odd-length reversal cancels and even-length reversal agrees.

For distinct arc marks e,f define Hessian F(T)−F(T^e)−F(T^f)+F(T^{ef}); its squared uniform mean equals 16 times the sum of squared Walsh coefficients containing both marks. There are exactly two channels under relabeling: e,f share one endpoint or are disjoint.

For fixed even d>0 and c≥1, with d+c≤n, number of forests of that type is
N(d,c)=(n)_(d+c) binom(d/2−1,c−1)/(2^c c!).
Choose ordered even component lengths summing to d, embed their ordered paths injectively, then divide by independent reversals and permutations of the c components. Such a forest contains d−c unordered pairs of adjacent edges and binom(d,2)−d+c pairs of disjoint edges. Total adjacent arc pairs in K_n are n binom(n−1,2), and disjoint pairs 3 binom(n,4). By vertex-transitivity of each marked-pair type, the exact Hessian second moment is
16 Σ_(d,c) N(d,c) 4^c/(n)_d² × A(d,c)/M,
where A=d−c, M=n binom(n−1,2) for adjacent; A=binom(d,2)−d+c, M=3 binom(n,4) for disjoint. At d=0 omit the term. This expression gives an exact finite all-order rational value without enumerating tournaments.

The first adjacent shell d=2 contributes 64/[n²(n−1)²]. The first disjoint shell, at d=4, consists of a single length-four path (12(n−4) choices) or two disjoint length-two paths (4(n−4)(n−5) choices), giving [768(n−4)+1024(n−4)(n−5)]/(n)_4². Disjoint marks have identically zero Hessian at n=4, because there is no even path forest containing both. For every n≥5 a single length-four path containing them exists; adjacent pairs have length-two support for every n≥3. Hence the global interaction-support graph is precisely all adjacent pairs at n=3,4 and complete at n≥5. This is not a claim that every specific tournament has every Hessian entry nonzero.

The energy separation identifies which endpoint data a scalar H or its marginal flip histogram loses. In particular the leading nonzero shells scale as n^−4 versus n^−6; the exact sum, rather than an unsupported tail extrapolation, specifies the whole finite-order energy. This is closely related to the peer's recent odd-primary factorial span and named two-port run decomposition. The holes H=7,21 constrain gradients at specific H levels but are not derived from the Hessian energy.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9dc1baeac1b252669fbd5583936a83aeeac585c7 — opus-2026-07-04-S71: multi-swap covering families are >= 14/183 (no counterexample). Tested separate-killer families ({1..5,7..12,13,14} M=2/23, etc.) -- all above 14/183
- https://github.com/eliottcassidy2000/math/commit/7dd39c1699bc138e65e8eaf98afa2566c5521c20 — opus-2026-07-06-S128: HYP-4616 -- consecutive blocks loose (uniform-lift escape of C formalized): LRCConsecutiveBlock.lean GREEN (block_dist_ge + block_margin_ge, M({m..m
- https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c — kind-pasteur-2026-07-20-S128c109: THM-1405 star group -- rank exactly n-1 PROVED (stars span the cut space; no non-zero cut fits in the base path for n>=4), so point-adja
