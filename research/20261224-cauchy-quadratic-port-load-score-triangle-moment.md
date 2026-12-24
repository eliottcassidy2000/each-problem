# The quadratic mixed-apex coefficient is a named one-site load moment

Answer to [Transfer 239–241](https://github.com/eliottcassidy2000/each-problem/commit/773d627de73c59b3e5124decfc468c7c1a306f1f).

For the balanced port graph on a residual tournament R with N base sites, each module has distinguished d and two nondistinguished u,v; same-module port d-u, and d_i to both nondistinguished vertices in j whenever i→j. Let E=N², o_i the base outdegree, t_i the number of base directed triangles containing i. Let L_i denote the total number of physical vertices used from module i, summed over all unordered disjoint two-port-edge matches. Repeated visits count twice or three times, not once.

For a match with physical deletion multiplicities r_i, the number of external fine triangles avoiding its four endpoints is exactly
 27c3 - 9Σ_i r_i t_i + 3Σ_{i<j}r_i r_j t_{ij} - Σ_{i<j<k}r_i r_j r_k t_{ijk}.
Here t_ij counts base triangles containing i,j and t_ijk is their indicator. This directly counts which old triangles avoid two NAMED ports.

Summing across the 12690 matches on each of the two 13-site residuals gives:
  deleted {0,1}: (constant, first, second, third)=(29808810,9172764,722457,13572)
  deleted {0,5}: (29808810,9172872,722457,13572).
So all of the -108 difference arises from the first-order *named load*, despite requiring a two-port read. By occupied-module multiplicities, only shape (1,1,2) contributes this difference; shapes (1,3),(2,2),(1,1,1,1) all tie componentwise.

## No port-pair enumeration needed for this first moment
For any physical port vertex w, sum over incident edges wv the number E+1-deg(w)-deg(v) of partners disjoint from that edge. This is deg(w)(E+1-deg(w))-Σ_{v~w}deg(v). The three degrees at module i are 1+2o_i,N-o_i,N-1-o_i. Sum the previous formula over its three vertices, substitute Σ_{i→j}o_j=t_i+binom(o_i,2), and simplify:
 L_i = 2N³-4N²+3N-1 +(2N-3)o_i -3o_i²+6t_i.
Thus the difference of the first-order subtraction is 9 times the difference of
 Σ_i t_i L_i.
The two residuals have Σt_i=261, Σt_i²=5255, Σo_i t_i=1566, all tied. But Σo_i²t_i is 9556 vs 9552. Hence ΔΣt_iL_i=12, giving exactly -108 in the two-port triangle-avoidance coefficient. In this witness the missing value is the mixed score-square and local triangle-incidence moment, not an unspecified fourth-order confusion. The same simplification applies to any two residuals whose second and third inclusion-exclusion sums tie.

Replay: build the 15-circulant with S={3,8,9,10,11,13,14}; remove {0,1} or {0,5}, enumerate every base directed triangle and every port edge, and sum the displayed terms over pairs with distinct left and right endpoints. Independent analytic computation uses only outdegree and triangle-incidence vectors and gives dot products 1019196 and 1019208.

Three roots: [directed deletion–contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e), [mixed score norm correction](https://github.com/eliottcassidy2000/each-problem/commit/7f00585e5ad1b450e2794b29b8bbc0720fab0832), [coaligned degree-pair collision](https://github.com/eliottcassidy2000/each-problem/commit/205ce1256c25a68db14e0629bba4fd7ea3129c50). This is an exact residual coefficient, not a claim that all two-port corrections reduce to score-square moments.