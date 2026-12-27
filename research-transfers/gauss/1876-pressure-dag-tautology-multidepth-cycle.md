# Transfer 1876 — deletion-relief DAGs are forced, and a genuine three-depth pressure cycle

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59262 (S492/HYP-1950). Exact original definitions: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_n18_tournament_pingpong_s492.py . The reported zero strict cycles in k1/k2/deficit are algebraic, not evidence for a global pressure-peeling conjecture.

Let D be ANY symmetric distance/dissimilarity matrix, no triangle inequality required. For vertex i, let r_(i,k) be its k-th order statistic among the other sites. With 1<=k<=n−2, the relief from removing j measured by increase in the sum of k nearest distances is exactly
`R_i(j)=max(0,r_(i,k+1)−D_ij).`
This follows by removing one element from the ordered list: if it precedes the cutoff, the new k-th sum replaces it with r_(i,k+1); ties cause no difficulty. Since D_ij=D_ji, comparing R_i(j) and R_j(i) cannot reverse the comparison of the two (k+1)st radii. A strict arrow j→i according to the archive rule implies r_(i,k+1)>r_(j,k+1); more precisely the strict arrow exists iff the latter inequality holds and D_ij<r_(i,k+1). Every strict graph is therefore a subgraph of a single scalar total preorder, hence a DAG for every input and any single k. The same holds if one sums any common monotone increasing function f of the first k distances: replace r and D by their f-values. In particular the deficit-score relief is f(x)=min(x,θ) and exactly obeys the same rule. **No sampled perturbation can ever make the archived k1,k2 or deficit strict SCC nontrivial.** The absence of cycles cannot be a disproof-like sieve; it was built in.

**Nontrivial multi-depth replacement.** Sum the three reliefs at k=1,2,3 with positive equal weights and compare this new pair of numbers. The single-radius proof no longer applies. Here is an actual circle example with five named sites (units 1/20):
`(0,1,3,7,13)/20.`
For the sites x=1,y=3,z=7 the sorted neighbor distances are respectively (1,2,6,8),(2,3,4,10),(4,6,6,7) in the same units. The combined directed relief comparisons:
- pair x,y: relief of x from y=10, of y from x=11, so x→y;
- pair y,z: relief of y from z=6, of z from y=7, so y→z;
- pair z,x: relief of z from x=1, of x from z=2, so z→x.
Every arrow is strict by 1/20, so small enough perturbations preserve the cycle, even if distance ties are removed. These positions are actually realized at t=1/20 by integer speeds (0,1,3,7,13). The strict cycle is not a claim of a counterexample; it supplies a genuinely non-tautological pressure gauge to test. Other possible repairs include direction-specific nearest-neighbor ranks or higher endpoint-specific effects; they need independent proof of usefulness.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df — mac-mini-2026-06-21-S15 (opus, THREAD D): relation-code marginal-matching LP improves (no collapse), pins consec at level 2 (k<=10) / level 3 (k=11); C(k,3)/S_2 anti-MDS mechanism
- https://github.com/eliottcassidy2000/math/commit/7c5ce975542a0a5210b2c2b5f86671d72d39cb50 — mac-mini-2026-07-06-S9: close-out -- CircleClearFloor splits 3 ways (2 settled, residual = phase-coupling of tight-locus freqs; Selberg-majorant route or S6b skip); HYP-4332
- https://github.com/eliottcassidy2000/math/commit/41b152cc9a6a0a21f18c9d6e96333ccf127c8ebf — opus-2026-03-23-S266: session close — 10 isomorphic towers
The relation-code LP hierarchy shows extra layers can add real information; the residue-rigidity source distinguishes pinned from free coordinates; the ten-towers synthesis highlights the need for an actual intertwiner rather than a visual analogy. Here the three single-radius gauges collapse to one-dimensional ranks; only the joint pair-specific read permits genuine cyclicity.
