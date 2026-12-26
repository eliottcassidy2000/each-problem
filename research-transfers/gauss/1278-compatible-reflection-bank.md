# Transfer 1278 — count the whole compatible reflection bank

Source [S20df](https://github.com/eliottcassidy2000/math/commit/1fcc42881071f4b40b9c1b49142d7931e6956de1) distinguishes ordinary single-tile edges, complement lines and class-level SC labels. The preceding transfer gives a marked compatibility test for two anti-involutions. Here is its exact degree distribution before Hamilton-path constraints.

Fix a perfect matching alpha on 2m sites (even case), or a near-perfect one on 2m+1 (odd case). Let b_m and c_m count beta of the same respective type such that a common tournament exists. Then their exponential generating functions, in m labeled alpha-pairs, are
B(z)=sum b_m z^m/m! = ((1+2z)/(1-2z))^(1/4),
C(z)=sum c_m z^m/m! = B(z)/(1-2z).
All coefficients and the test are exact.

Proof: for a connected even alternating component using k specified alpha pairs, there are 2^(k-1)(k-1)! beta matchings: cyclically order the pairs and choose their endpoint orientations, dividing the two traversal directions. The k=1 doubled edge has one choice; k=2 has two. Compatibility retains exactly odd k. Set partitions into these components give exp(sum_{odd k>=1} 2^(k-1)z^k/k), which simplifies to B. In the odd case the path starting at alpha's unmatched vertex uses k ordered distinct alpha pairs, each oriented in two ways, with the far endpoint unmatched by beta; k=0 is allowed. It contributes an ordered list factor 1/(1-2z), independent of the remaining cycles.

Replay by enumerating involutions and testing all cycle lengths of alpha beta odd, for orders 2 through 12:
[[2,1,1],[3,3,3],[4,3,1],[5,15,13],[6,15,9],[7,105,87],[8,105,33],[9,945,729],[10,945,465],[11,10395,7755],[12,10395,3105]]
Each row is [order, all candidate beta, compatible beta]. Reproduction: fix alpha=(0 1)(2 3)... (with last vertex fixed for odd order), recursively pair the smallest unused name with any remaining name or make it the sole fixed point when allowed, then decompose alpha beta into cycles and count iff all lengths odd. The choice of alpha is irrelevant by relabeling.

The respective full matching EGFs are (1-2z)^(-1/2), (1-2z)^(-3/2). Singularity analysis at z=1/2 gives compatible proportions asymptotic to K m^(-1/4) and 2K m^(-1/4), where K=2^(1/4) sqrt(pi)/Gamma(1/4). The singularity at -1/2 has positive exponent 1/4 and is lower order. Thus two random marked reversal matchings are incompatible with probability tending to one, but the surviving fraction decays only polynomially rather than exponentially. This does not count compatible *path orders*; those must satisfy the occupied-orbit constraint of transfer 1277. Nor is it the number of common unoriented tournaments.

The odd path prefactor is the same ordered-pair mechanism in the [matching partner count](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c), but that audit fixes 12 sites and three-edge submatchings, not maximal reversal matchings.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0a188f9ee7cbae1ebd18c4d270a10ff9bf2a9d27 — opus-2026-07-02-S43: HYP-3912 COMPLETENESS SURFACE (audit: no exhaustion theorem existed -- owner correct; LRC14CompletenessSurface.lean sorry-free: hfloor = census+peel via strong induction on farCount, kernel-pure; LRC(14) from 3-parameter surface; ONE unformalized lemma left = rate lemma) + dossier section 7 + logs
- https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266 — kind-pasteur-2026-03-14-S77: session close — complete tiling enumeration, 6 proved theorems
- https://github.com/eliottcassidy2000/math/commit/262542d8110ab76ea5ebc88ccd80563ba51010e1 — opus-2026-07-14-S305: THE LEG LAW (THM-790 final): Dx = 8(e_1-e_n) every d=m line, interior silent, flip = reversal + leg defect, closed-form layer/blue drop GFs (apex = unit current), parity law one-line corollary, node law, half-tiling model; ALL verified n=4..7; n=8 CERTIFIED 6880/6880 every prediction exact (blue histogram = GF to the line; invariant escalation w/ deleted-vertex subH); codex THM-785 convergence (C3-flow reading) + mixed-landing gap adopted; indexes + session log