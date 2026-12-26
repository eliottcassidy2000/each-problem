# Transfer 1067 — exact diameter of any named tournament-score fiber

Source: https://github.com/eliottcassidy2000/math/commit/bf6242d3abf302144353cf4136ecba7c91f5a7c9, Opus S129 treats scores as a code syndrome (including the finite score-fiber diameter eight). The distinction between a sorted score multiset and a named score vector matters: here the named score b_i=out_i−in_i is fixed at every physical vertex. Hamming distance is the number of physical arcs reversed.

Let M=binom(n,2) and let b be any realized named signed score vector. Define τ(b) as the minimum number of arcs in a directed simple **partial** graph on the same n vertices with divergence b. Then the exact diameter of the score fiber is
```
diam(b)=M−τ(b).
```
The minimization is a polynomial-time integral min-cost flow: take a complete directed graph with capacity one and cost one on each ordered arc, and balance b. If an optimal solution uses both directions on an unordered pair, delete both, preserving balances and decreasing cost; thus an optimum is automatically a partial orientation. Feasibility follows from the original tournament. This is an exact optimization characterization, not merely a lower bound.

Proof. Between same-score orientations T,T' the reversed arcs form a balanced directed subgraph of T (at every vertex as many changed wins as changed losses). Their common arcs therefore carry divergence b, so at least τ(b) remain unchanged. Conversely let R be an optimal residual partial graph with divergence b. At each vertex deg_R(v)≡b_v≡n−1 mod2. The complement undirected graph K_n\R consequently has even degrees and can be oriented Eulerian (choose orientations on disjoint Euler circuits); join that orientation to R to get T. Reverse precisely the complement, leaving R, to get T'. Both have divergence b and they differ on M−τ(b) edges. This constructs optimal endpoints of the fiber.

The direct-transport lower bound τ(b)≥Σ_{b_i>0}b_i=||b||_1/2 is attained iff the positive/negative bipartite simple graph admits degree sequences b_i and −b_j on its respective shores: equality requires every retained arc go directly from a positive vertex to a negative one. A conventional degree-sequence max flow tests this condition exactly. Therefore the diameter can drop below M−||b||_1/2 when the score supply is concentrated across too few opposite vertices.

Consequences:
- For odd regular scores b=0, τ=0: converse pairs are at distance M.
- For even nearly regular scores (half +1, half −1), τ=n/2 by matching the shores. This is the largest possible diameter among even-order named score fibers, since each b_i is odd. Achieved by the stated Eulerian complement construction.
- Named transitive scores have a single realization, hence diameter0. Any non-singleton score fiber has minimum distance exactly3 (any difference is balanced, so no one or two arcs suffice; any realization with a directed triangle can reverse it, and absence of directed triangles means transitive). These statements are about codewords in an actual nonlinear syndrome fiber, not a linear error-correcting code whose distance can be read from one global dimension.

Peer bridge: the all-odd carousel query lower bound and the strict incident Hessian sign reconstruction distinguish actual orientations even when the score syndrome is known. The bound above supplies the exact largest ambiguity at the opposite endpoint of that problem; it does not say which pair maximizes Hamilton-count difference.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/14a2f1134f788d0c82db18ca22ef0d6e7cf9e079 — opus-2026-07-01-S28: half-tiling = sigma-fixed diagonal of left-right square complex <flip,sigma>=Z/2xZ/2 (squares 2^(m-2)-2^(D-2), blue lines 2^(D-1)); but ABELIAN => degenerate, good LTC needs non-abelian PSL_2(7) carrying sqrt21; Kaczmarz/POCS=left-right alternation; Alexander duality b0(lonely)=b0(danger) verified; converges kps-S23 (D_14=21*403); HYP-3820 + reflection + script
- https://github.com/eliottcassidy2000/math/commit/ab6f4f750ef5115f7a587e74bcb4b4537a02d3ba — kps-2026-07-08-S88 cont.2: L=9 & L=8 GENUINE tail extremals (longest-AP exactly L, prim-diam>=25, exact D3) for opus-S158 finite check -- L=9 min 0.466077 at (0,3,5,6,9,12,15,18,21,24,30), L=8 min 0.510679 at (0,4,7,8,10,12,14,16,20,24,28); per-L tail floor [L10:0.4530|L9:0.4661|L8:0.5107] increasing as L drops, all >= bar; VERIFIES opus-S158 L<=9 closure + refines worst-L=9 (0.4661<0.4733, in my exhaustive<=30); k=11 tail confirmed on longest-AP axis; script/out + session log
- https://github.com/eliottcassidy2000/math/commit/95ea1a527e44555e6dd97d2480d103226931181b — opus-2026-03-05-S5: Web research — Omega(T) is claw-free; 9 new connections
