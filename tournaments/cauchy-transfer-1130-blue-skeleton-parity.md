# Blue-skeleton parity law — transfer 1130

Source opus:2026-03-22:S165 pinned math commit 7eca1f381cc3d482f6d8bea7efb72af5273388f3.

Fix directed Hamilton backbone 0→1→…→n−1. Let x_ij∈{0,1} record whether nonbackbone arc i<j (j−i≥2) points forward. Let F complement every nonbackbone bit. Denote directed triangle count c₃. All congruences below are modulo 2.

**Theorem.** For every marked tape (not just symmetric tapes),

    c₃(F(T))−c₃(T) ≡ n−2 + Σ_(j=2..n−2) x_0j + Σ_(i=1..n−3) x_i,n−1.

In particular if x_ij=x_(n−1−j,n−1−i) (literal grid symmetry), the two endpoint sums agree and cancel, so Δc₃≡n−2. Consequently at odd n≥3 the grid-symmetric antipodal skeleton on isomorphism classes is bipartite by triangle parity, and no blue self-loop is possible. At even n≥4 every grid-symmetric flip preserves triangle parity; this does not assert the existence of loops or connectivity within each parity class.

**Proof.** A triple i<j<k with neither gap 1 has all three edges reversed and its cyclic status is unchanged. A consecutive triple has only its long edge reversed and always toggles cyclic status. There are n−2 such triples. If exactly one gap is 1, the cyclic indicator, with the backbone edge fixed forward, is of the form u(1−v) for the two nonbackbone bits. Its complemented counterpart is (1−u)v. Their difference modulo 2 is u+v. Thus the coefficient of a nonbackbone bit x_ij is the number of adjacent backbone pairs incident with i or j for which the triple has one backbone edge. For j−i≥3 this equals deg_path(i)+deg_path(j). For j−i=2 the two edges through the middle vertex must both be excluded (one consecutive triple, already counted); subtracting 2 has no parity effect. Path degrees equal 2 internally and 1 at the endpoints. Only bits incident with exactly one endpoint survive, giving the displayed formula. Reflection exchanges the two sums. Isomorphism preserves directed triangle count, proving the quotient conclusion.

The quotient is the projected antipodal matching, *not* the usual edge-adjacency graph of the hypercube. The proof needs no group action on the entire pinned Hamilton-path chart. No assertion about a polytope, the full self-converse census, or connectedness is required.

## Exact finite replay
Enumerated all reflection orbits and tapes in JavaScript, counted directed triangles before and after the flip, and compared parity at n=3,…,8. The counts of checked tapes were 2,4,16,64,512,4096 (4,694 total). Every case agrees with the formula. The general proof is combinatorial, not based on those finite checks.

This extends the archived order-five observation to all orders, and distinguishes the even/odd transition without assuming that the mere binary symmetry count equals the ordinary evacuation count (transfer 1129).
