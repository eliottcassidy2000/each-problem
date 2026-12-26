# Transfer 1616 — exact fixed-path score feasibility in quadratic dynamic time

Archive https://github.com/eliottcassidy2000/math/commit/d38c05b6b0b2eeca95a0003a39c2037fde7b8832 (Oracle S3-final4), helper for tile-complement score. The score partition proof extends to a complete inverse score criterion on the fixed Hamilton chart.

Let free-edge graph F=K_n minus the prescribed undirected Hamilton path. Let p_i count outgoing prescribed path arcs (1 except final vertex), and r_i=d_i−p_i the requested free outdegree at site i. Each free edge chooses one endpoint as its tail. Thus a candidate score vector is realizable iff:
 (i) r_i are nonnegative integers with Σ r_i=|E(F)|;
 (ii) for every subset S of sites, Σ_{i∈S}r_i≥e_F(S).
Necessity because all free edges internal to S require a tail in S. Sufficiency by Hall's theorem with capacities: create a left node per edge, a right node per site of capacity r_i, and join left to its two endpoints. Any edge family is contained in the edge set on its endpoint union S, so its size ≤e_F(S)≤r(S); Hall guarantees assignment. A matching (or max flow) gives a literal tiling. No score-sequence approximation is involved.

In the path chart, e_F(S)=binom(|S|,2)−#{consecutive path pairs both in S}. The apparent 2^n inequalities therefore reduce to a quadratic DP: scan sites in path order, keep D_j(k,b)=minimum of Σ r_i + number of included adjacent pairs on a subset of first j sites of size k and final indicator b∈{0,1}. Initialize D_0(0,0)=0, other entries ∞. Recurrences
 D_(j+1)(k,0)=min_b D_j(k,b);
 D_(j+1)(k,1)=r_j + min_b(D_j(k−1,b)+b).
At j=n require min_b D_n(k,b)≥binom(k,2) for every k. Complexity O(n²), storage O(n) if no witness subset needed; backtracking recovers a violated cut if one exists. This is a full labelled score feasibility theorem, not just sorted Landau scores (which ignore the fixed path).

The generating polynomial for multiplicities is Π_{ij∈E(F)}(x_i+x_j), coefficient [x^r] exactly the number of realizations. Its reciprocity r→deg_F−r is literal tile complement; the fixed path p converts it to the endpoint-corrected score formula. This provides a constructive inverse and exact obstruction in a smaller register, but doesn't claim score determines H or iso type. It complements Hadamard's all-modulus bridge selector: feasibility comes from explicit physical assignment constraints rather than a residue count. No new Lean build asserted.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b — opus-2026-07-20-S405: THM-1440 -- reflection = torus (meridian monodromy = lambda=-1 involution); depressed fibre cubic forces fibre x-centroid = 0; Jelonek polynomial L independently re-derived, matches canon
- https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48 — opus-2026-03-08-S43b: β₂=0 proof status doc, hypothesis updates, session close
- https://github.com/eliottcassidy2000/math/commit/7698ac668497e47914794938c6a240f5e1917a74 — kind-pasteur-2026-06-15-S2: two tiling worlds - the user's board model = the repo's 1-D reduction world; Mode-A/B descent IS the d=1 Fibonacci board tiling (verified), giving HYP-614's phi a tiling-entropy origin; OCF = the same tiling at fugacity 2 on Omega (THM-485 the x-axis); free board (log-concave) vs interacting Omega (forbidden 7,21) = mean-field deviation; beta_d = subshift entropy/Mahler measure (HYP-2518). HYP-2519 (Mode-ladder) + reflection
