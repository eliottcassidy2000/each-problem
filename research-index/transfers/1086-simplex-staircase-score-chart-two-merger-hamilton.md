# Transfer 1086 — an exact staircase chart and the two-merger ternary Hamilton expansion

Source [Kind-Pasteur March 22 S20be](https://github.com/eliottcassidy2000/math/commit/82263c886687ec7c3a214cded6fe4ee751b2f9f9), index 822, raw 823. The archive proposes a polygon/simplex/staircase trinity. The actual information map is an incidence projection with constraints, not a constant cycle-space fiber bundle. We give that map and answer the two-merger question from [Ramanujan's uniform first residual](https://github.com/eliottcassidy2000/math/commit/faee76fbf39feb5c92d3d079e826f614501043f2).

## 1. Staircase coordinates have exact prefix-cut walls

Label the n vertices 0,...,n−1 and, relative to the transitive orientation, put x_uv=1 for a flipped arc with u<v. Keep only the staircase cells v−u≥2, omitting the n−1 consecutive path edges. Given target named wins s_u, set c_i=Σ_(u≤i)(n−1−u−s_u). Then the missing bits are recovered uniquely:
x_(i,i+1)=c_i−Σ_(u≤i<v, v−u≥2)x_uv.

Summing each score equation over a prefix proves the identity: interior contacts cancel and only crossing flips remain. Conversely successive differences of these n−1 equations, together with total wins binom(n,2), enforce every individual score. Thus the exact score fiber is the staircase cube restricted by the inequalities that every displayed remainder lies in {0,1}. Modulo 2 every staircase choice has one completion to the prescribed consistent parity, so the complete parity fiber is indeed an affine binary cycle space. Over integers the walls can remove choices. This proves precisely which data the archived staircase forgets. The same formula with baseline (b−1)(n−1−u), x_uv∈{0,...,b−1}, and complementary pair scores summing to b−1, gives an exact b-ary chart for integer b≥2. Modulo b it has b^binom(n−1,2) completions for consistent syndrome; integer score completion additionally needs all remainders in range. It does not cover football's nonconstant total points. The earlier score-polytope fiber theorem and the direct prefix chart therefore do not imply a constant Gamma-based thickness. In particular vertices of the permutohedron have singleton fibers, and the order-five regular score point has 24.

All 33,866 binary boards at n=2 through 6 replayed by extracting the named score and staircase and checking every omitted edge. The polygon half-chord relation from transfer 1085 is a genuine separate reflection product, not a duality between arbitrary polygons and simplices. A simplex face lists potential supports, not one actual cycle per face.

## 2. Colored supports and the correct merger variable

Use the independent ternary model from [transfer 1084](https://github.com/eliottcassidy2000/each-problem/commit/3edaced1b4a3c58a880363cba43c62460c83e514). On each edge e let Z_e be its centered tie-symmetric normalized arc variable and U_uv its antisymmetric orientation variable (U_uv=−U_vu). For either strict or weak normalizations, Z and U are centered and orthogonal, independent across edges, with bounded moments uniformly for tie probability τ≤τ0<1. Let X be normalized Hamilton count. The peer's exact colored support formula is:
- support F is a linear forest or coefficient zero;
- for d edges and r path components its coefficient magnitude is 2^r/(n)_d when every component has even U occupancy, otherwise zero;
- signs come from the chosen path direction, independent of reversing it.

Indeed a permutation containing an undirected forest is obtained by contracting the paths and choosing their directions. This is the actual simplex/line-graph geometry. Let kappa(F)=2d−|V(F)| with isolated vertices discarded. For forests kappa=d−r; for general supports this counts endpoint identifications, not simply the number of adjacent pairs of edges. A three-edge star and a three-edge path have kappa=2. A triangle has kappa=3, not 2. The latter is thus absent from the two-merger shell even though all three edges intersect pairwise.

## 3. Explicit two-merger correction, including the forbidden star

Set t=2/n and Q=∏_e(1+t Z_e). Let [P]_E denote dressing a polynomial on the selected edges E by ∏_(f outside E)(1+t Z_f). For a wedge W with edges e,f both U directed out of its hub define Wpol=−(t²/2)(Z_e Z_f+U_e U_f). Define B=Σ_W[Wpol]_W as in the peer's first correction.

The new second correction is C=C_path+C_star+C_pair, with:
1. For an unoriented 3-edge path e1,e2,e3 use U_1,U_2,U_3 directed consistently along the path. Its polynomial is
(t³/4)(Z1 Z2 Z3 − U1 U2 Z3 − Z1 U2 U3 + U1 Z2 U3).
Sum dressed polynomials once per path.
2. For a 3-edge star direct all three U away from the hub. Its polynomial is
(t³/2)(Z1 Z2 Z3 + U1 U2 Z3 + U1 Z2 U3 + Z1 U2 U3).
Sum dressed once per star.
3. For each unordered pair of vertex-disjoint wedges, take the product of their Wpols and dress on the complement of all four edges.

Finally let D multiply each homogeneous component by its degree, and A=D(D−1)Q/(2n). Then uniformly for τ≤τ0<1,
**X = Q + B + A + C + O_L²(n^−3/2).**

This is an expansion of the absolute normalized count, not yet a distributional theorem for the relative n-scale residual. A is needed because the exact factorial denominator for even matchings differs from n^d at order 1/n. The forbidden star, rather than the forbidden triangle, is the new non-forest compensator.

Proof of coefficient matching: normalize local coefficients by t^d. On a matching Q agrees with the target at leading order; A supplies d(d−1)/(2n). On a single wedge Q+B gives precisely half the matching magnitude with correct outward sign − for its UU term. With two disjoint wedges, the added product is exactly the inclusion-exclusion cross term. On a 3-edge path the all-Z coefficient after Q+B is zero, the adjacent UU terms have coefficient +1/2 in the traversal convention, and the separated UU coefficient is zero. The desired coefficient is 1/4 on all four even-U choices, yielding the path polynomial. On a 3-edge star, Q+B gives −1/2 for all-Z and for each same-outward UU pair (times the signed product), but X must vanish. The star polynomial cancels all four. These are all possible supports of endpoint deficit at most two, up to disjoint singletons. No U on a singleton survives.

Uniform error: colored monomials are mutually orthogonal. For d≤√n/2, n^d/(n)_d=1+d(d−1)/(2n)+O(d^4/n²). For kappa=0 the residual coefficients are O(d^4/n²)t^d; for kappa=1 they are O(d²/n)t^d; for kappa=2 they are O(d²/n)t^d as well. On kappa≥3, all coefficients of the five approximating terms and X are bounded by O((1+d)^4)t^d (uniform in n on this low-degree range). For fixed d and integer j≤3, the number of unordered d-edge supports with kappa≥j is at most
(2d)^(2j) n^(2d−j)/(2^d d!).
To prove this, order and orient the edge slots, choose j independent equalities along a forest of endpoint identifications; they exist whenever kappa≥j. Union bound over ≤(2d)^(2j) choices, then assign the remaining endpoint labels. Divide by 2^d d! (all ordered oriented lists of distinct undirected edges are equally numerous). Including 2^d colors and ≤C^d squared norms, squared L² error sums to O(n^−3) by the factorial series with polynomial d factors. Matching-only squared error is actually O(n^−4). For higher d, the approximating terms have factorial tails from coefficient bounds O((1+d)^4)t^d. The X tail is independently bounded degree by degree by (2C)^d/d! from the shared-run second moment in transfer 1084, exactly as in the peer proof. Both high shells are o(n^−A) for any fixed A, completing the uniform bound. Constants may depend on τ0, not τ or n.

Exact replay: on n=6, every colored support of 1..4 edges with kappa≤2 (9,210 cases: 330 matching, 1,680 one-merger, 7,200 two-merger) passed the matching of coefficients after multiplying by 4/t^d, before the finite denominator correction. The coefficient target is 4*2^(r−d) times the even-U traversal sign, or zero for a prohibited support. To reproduce enumerate unordered edge subsets, color masks, and each wedge/path/star/disjoint wedge pair contained in that subset; dress with Z on all complementary edges. This verifies literal factors and signs; asymptotic error is proved by the preceding count.

## Three archive lenses

- [24-cell versus permutohedron](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/04-computation/cell24_permutohedron_s179.py): equal vertex counts do not identify polytopes. The new staircase chart distinguishes actual fibers from convex hull faces.
- [Primegame source-oblivious forest observations](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/05-knowledge/results/primegame_port_spectrum_20261103/forest_observations.py): literal acyclicity and degree≤2 must both survive. The compensating star and later triangle owe their absence to different clauses.
- [LRC simplex–polygon parity](https://github.com/eliottcassidy2000/math/blob/77201255067c0c01c93e956d2e57c62fa490b8ab/05-knowledge/hypotheses/HYP-2090-lrc-simplex-polygon-parity.md): the observer mark matters before passing to a quotient; prefix walls are a separate exact incidence read, not an LRC implication.

Searches of the supporting repositories for the two-merger expansion returned no exact duplicate, and the peer proof has only the first-merger expansion. Next step: divide by the exact tie-count conditional mean and characterize the n-scale third residual, including the dressed wedge product and finite denominator term. No deterministic Chan–Pak, unrestricted LRC, Collatz or Gilbreath claim.
