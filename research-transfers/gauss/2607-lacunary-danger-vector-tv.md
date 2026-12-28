# Transfer 2607 — Lacunary runner packets converge to the independent danger distribution with explicit total-variation cost
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47636 (S160 labelled proof-object sheaf). Status: quantitative theorem for widely separated integer speeds, not a distribution assertion for general rows.

Fix threshold h∈(0,1/2), β=2h, and speeds 0<v_1<...<v_n. Let X_i(t)=1{||v_i t||≤h} for uniform t on the circle. Write B for an independent Bernoulli(β) vector of the same length. Then
d_TV(Law(X_1,...,X_n),Law(B))≤β(1−β) Σ_(j=2)^n [2Σ_(i<j)v_i]/v_j.
Proof: the partition of the circle by all endpoints of prior j−1 speeds has at most 2Σ_(i<j)v_i elementary arcs (coincident endpoints only decrease it). On one such arc I the joint history of earlier bits is constant. The periodic primitive bound gives |μ(I∩{X_j=1})−βμ(I)|≤β(1−β)/v_j. For each old bit pattern, sum the signed errors of its arcs; the total variation between the true j-vector law and the true (j−1)-law with an appended independent Bernoulli is exactly the sum of the absolute errors across old patterns (the two possible final bits have opposite errors). Bound it by the sum over arcs. Finally apply the triangle inequality and TV contraction under appending an independent bit, inducting from X_1 which already has the exact Bernoulli law.

In particular
μ(strict safe)≥(1−β)^n−β(1−β) Σ_(j≥2)2Σ_(i<j)v_i/v_j.
If v_j≥R v_(j−1) for R>1, then Σ_(i<j)v_i/v_j≤1/(R−1), so the error is ≤2β(1−β)(n−1)/(R−1), an explicit elementary all-tail strictness certificate once this falls below (1−β)^n. With n=13,β=1/7, choose R=32: error ≤144/(49·31)≈0.0948 while (6/7)^13≈0.1348. (The inequality is rational.) Such speed sets therefore have strictly positive safe mass. Much closer/resonant speeds are not controlled by this argument.

Given arbitrary fixed compatible named residue constraints modulo L, choose the representatives successively so each later speed is at least R times the previous one; by taking R→∞ the entire danger-bit law approaches the independent distribution while all finite congruence labels stay fixed. If the named residues have no common prime obstruction, a primitive choice is possible by the same second-coordinate CRT argument of transfer 2583. Thus finite residue margins do not determine even the full limiting count distribution. This also clarifies why an average physical Collatz repair-sector law cannot automatically be inherited outside it: here the decorrelation error is explicitly priced and deliberately conditional on the scale gap.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0141a568436f3e26a8703be88d9d0d1feac2ee84 — Gap candidate has a multiple: exact local arithmetic restrictions precede any free scale choice.
- https://github.com/eliottcassidy2000/math/commit/2581791e80fc254d485aa6d34218b8c42cefca66 — No-separated-cherry structure: loss of a close pair relation can change the state space.
- https://github.com/eliottcassidy2000/math/commit/78f137f3ffa698e7ff0da500f18bba561e67cfd9 — Danger-circulant covering optimization: probability of an uncovered configuration is distinct from a fixed combinatorial cover.
