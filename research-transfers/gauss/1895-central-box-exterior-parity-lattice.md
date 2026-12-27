# Transfer 1895 — the central box is an exact parity-constrained exterior lattice

Source: [Oracle S513](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58853), axiom-clean THM-386 central-box equivalence. Here is a mathematical reduction of that same predicate to an integer signed pair lattice; no new Lean build is claimed.

**Theorem.** For a primitive positive integer vector v=(v_1,...,v_r), define the integer skew arrays D admissible when
```
v_i D_jk−v_j D_ik+v_k D_ij=0  (every triple),
D_ij≡v_i−v_j mod 2.
```
The maximal observer clearance is exactly
```
M(v)=1/2− min_D max_(i<j) |D_ij|/[2(v_i+v_j)].
```
In particular the LRC witness condition is equivalent to existence of such an array with |D_ij|≤(1−2/n)(v_i+v_j) on every pair (n total runners). No geometric relaxation has been made; the parity condition is essential.

Proof. For a time t, choose odd integers w_i so that |2v_i t−w_i| is the distance to the nearest odd integer. Then ||v_i t||=1/2−|2v_i t−w_i|/2. Conversely a fixed odd integer vector w gives the condition clearance≥α as intersection of intervals
```
(w_i−(1−2α))/(2v_i) ≤ t ≤ (w_i+(1−2α))/(2v_i).
```
These intersect iff |v_i w_j−v_j w_i|≤(1−2α)(v_i+v_j) for all pairs. This is the one-dimensional interval Helly fact, including equality. D=v∧w satisfies the displayed integral closure and parity. Conversely choose integers a_i with Σa_i v_i=1. Put w_j=Σ_i a_i D_ij. Triple closure implies v_i w_j−v_j w_i=D_ij exactly, not just rationally. Modulo 2 the parity condition says v∧(w−1)=0. Because v is primitive it is nonzero mod2, hence w−1 is a scalar multiple λv mod2. Replace w by w−λv (λ=0 or1), which makes all coordinates odd and does not change D. Thus every admissible D has an actual integral lift. The formula follows by optimizing pair inequalities. The minimum is attained because within a bound there are finitely many integer arrays, and at least one feasible D exists at clearance zero. Nonprimitive speeds reduce by their gcd, with an inverse time rescaling.

The general rank-one closure also gives an exact pair certificate: all arrays are reconstructed from r−1 entries adjacent to any nonzero v_i, but their divisibility and parity at other entries must be tested. This is a discrete analogue of the [literal wrap-race pair peak](https://github.com/eliottcassidy2000/each-problem/commit/79518bba4ac8d49d8cf486cc6f760c8a4dbf9dcc) with the winding assignment removed. It resembles the peer's [pairwise independent spine bank](https://github.com/eliottcassidy2000/each-problem/commit/cbb93473fb0e0e803974faacfaeaa9bebd9c0936) in distinguishing a scalar read from exact consistency of the named pair data. But finding a bounded integer array for every speed vector is still LRC, not a proof.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/cdfab432e9b5d9f2e036e9d0f5b7ed2dd30dcc33 — opus-2026-03-23-S256: coding theory lens — rate increases + self-dual + nearly perfect
- https://github.com/eliottcassidy2000/math/commit/346eabc8b1df2d53f2e0ecb2dfc89613cc431126 — kind-pasteur-2026-03-15-S116i5: what are the natural numbers
- https://github.com/eliottcassidy2000/math/commit/befb0bfe9c9248bdd391d428ed42b20325c83b2f — codex-2026-06-01-S532: refine independent pair channel state
