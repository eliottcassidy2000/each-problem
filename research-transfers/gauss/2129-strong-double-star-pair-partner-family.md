# Transfer 2129 — a strong infinite pair-partner family with a literal double-star disjointness graph

Source: https://github.com/eliottcassidy2000/math/commit/8cceb3626e64ab5640d74f07b6385a3b71247537 (Monad S1, HYP-1732). The archived conditional bound concerns the disjointness graph G=overline{Omega}: vertices are individual directed odd cycles, edges vertex-disjoint cycle pairs, with clique number 2. Write m=|V(G)|, e=|E(G)|, p an eligible cycle's number of disjoint partners (>0). Need e<=p(m−p).

A general sufficient condition is that G is a forest: e<=m−1<=p(m−p) for every degree p>=1. Also, in any triangle-free G, putting B=N(v), |B|=p and A=V\B, define d(x)=p−|N(x)∩B| for x∈A. Then
e=p(m−p)−sum_A d(x)+e(G[A]).
Thus the exact obstruction is e(G[A])>sum d(x), not the quadratic polynomial alone. For each internal edge xy, the triangle-free condition gives d(x)+d(y)>=p (their B-neighbors disjoint). Summing shows the bound whenever max degree of G[A]<=p. This gives a structural sufficient criterion for some high-degree partner choices, not all.

Here is a strong family of arbitrary order with all partners certified. Let A=C3→C3 be the ordinal sum of two directed triangles, L a transitive r-block, r>=1, and x a singleton. Direct A→x→L→A. This is strong. Every cycle except the two old triangles passes through x: deleting x leaves the ordinal sum L→A, with only those two cycles. Every cross odd cycle contains a vertex of A and therefore intersects at least one old triangle; all cross cycles intersect each other at x. The disjointness graph is exactly a central edge joining the two old triangles, leaves attached to either endpoint, and isolates for cross cycles meeting both. In particular its clique number is 2, and the HYP-1732 bound holds for every partner.

The leaf counts per side are exact. A cross cycle avoiding one old triangle consists uniquely of x, a nonempty ordered L-subpath of s vertices, and a directed path of t vertices in the other C3. There are binom(r,s) choices in L and exactly 3 paths in C3 for t=1,2,3. Odd total length requires s+t even. Thus leaf number L_r=3[2*2^(r−1)+(2^(r−1)−1)]=9*2^(r−1)−3 per endpoint. Total disjoint pairs e=1+2L_r. No double-counting because x is the canonical cycle root; path orientation rather than just support is retained. This is a physical strong family, beyond the trivial ordinal two-SCC complete bipartite case. It does not prove the full HYP-1732 inequality for arbitrary strong tournaments.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b008077496de00639004bad5fdc31b2d822586f5 — kind-pasteur-2026-03-13-S61: session close -- sigma power sums + non-measurability
- https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56 — opus-2026-04-04-S6: session close — n-2 eigenvalues, two-recursion exchange, block decomposition
- https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a — kind-pasteur-2026-03-21-S18: six abstract patterns and cross-domain applications
