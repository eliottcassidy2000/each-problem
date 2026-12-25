# Transfer 791 — Exact 3-flow defect polynomial on cubic graphs

Source 70ef3bc2c3c1bc50b2b690f30941c1ed15d59b99 (S116n21) discusses coloring/flow spectra; correct the literal match: two edge colors cannot properly color ANY cubic graph, while a perfect matching is different. Proper 3-edge-coloring is a nowhere-zero flow with values in the Klein four group, not Z/3. The latter has an exact different obstruction and defect polynomial.

Let G be a finite simple cubic graph. Assign a nonzero Z/3 flow value to every edge, which can equivalently be encoded as an orientation by absorbing the sign into its direction. A vertex is good if its divergence vanishes modulo3. Since it has degree3, this happens iff it is an all-in or all-out vertex: mixed orientations have divergence ±1. Thus a nowhere-zero Z/3 flow exists iff G is bipartite, and then there are precisely 2^{c(G)} orientations (the two choices per connected component). In particular this is not the same as the snark obstruction.

More generally write b(orientation) for the number of bad vertices. The exact minimum is the odd-cycle transversal number τ_odd(G), minimum vertices to delete to leave bipartite. Proof: good vertices induce a bipartite graph, partitioned by all-in/all-out, yielding lower bound. Conversely after deleting any odd-cycle transversal S, orient all edges involving G−S consistently from all-out class to all-in class; orient edges inside S arbitrarily. Every surviving vertex is good, hence at most |S| bad.

For a fixed allowed bad set S, the number N(S) of orientations whose bad vertices lie in S is
 1[G−S bipartite]·2^{c(G−S)+|E(G[S])|}.
Indeed independently choose each surviving component's bipartition orientation, including isolated surviving vertices (their original degree is 3 so both choices give distinct orientations), then each edge wholly in S is free. For empty G−S take c=0. These exact partial counts give the full defect polynomial via Boolean summation:
 Σ_orientations z^{b} = Σ_{S⊆V} N(S) z^{|S|}(1−z)^{|V|−|S|}.
For any fixed bad set B, summing over all its supersets gives z^{|B|}; this proves the identity. Thus the marked transversal family controls the entire defect histogram, not just existence or odd-girth.

Petersen replay using outer pentagon and inner pentagram with spokes: over all 2^15 orientations the bad-count histogram from b=0 to10 is
 (0,0,0,80,720,1680,4880,7920,9840,5680,1968).
All 1024 vertex subsets give counts of bipartite complements for |S|=3..10: (30,150,240,210,120,45,10,1), zero smaller. The minimum is 3, unlike its 3-edge-color resistance. This is a distinct exact global obstruction; no conclusion about Tutte's five-flow conjecture (or that conjecture's current status) or perfect-matching double covers is drawn here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b — opus-2026-03-09-S51j: Euler+HP quotient and i_*-kernel claims both refuted
- https://github.com/eliottcassidy2000/math/commit/5d477d4b16bc6f1967ad3850dba0d2b4b3361010 — oracle-2026-06-01-S537o: LRC inside debt = nowhere-zero flows on the speed dipole; parity = NZ Z_{n*}-flow; debt-free = bridge; tension dual = circular coloring (HYP-2025)
- https://github.com/eliottcassidy2000/math/commit/0555e2677c34e2c5a1ecf7e9ba25aa0d0b25b8d7 — mac-mini-2026-07-06-S22: metric half of opus STRUCTURE x WIDTH -- block-lift=window-top identity (all k); gap members rise/w<1 non-monotone => residual is sub-block achievability not rise/w; construction caveat flagged; HYP-4502
