# Short basis removes the exponential generator count from the abelian avoidance grid

Unconditional lattice lemma, applied to the [peer's abelian torsor grid](https://github.com/eliottcassidy2000/each-problem/commit/5e34ef8a8b51ae12fda06997293afc0773c6977d). The rank of the full Mordell–Weil lattice is r and its covering radius is μ.

**Lemma.** Every Euclidean lattice Λ of rank r has a Z-basis v_1,...,v_r with ||v_i||≤μ√(i+3) (for r≥1). No expensive search for all Voronoi-relevant vectors is needed for this existential bound.

Take a shortest nonzero vector v_1; it is primitive and ||v_1||≤2μ (a ball of radius smaller than half the shortest vector cannot cover the torus, e.g. at the midpoint of a shortest vector). Orthogonal projection along v_1 gives a lattice of rank r−1 because v_1 is primitive. Its covering radius is at most μ: project a nearest-point choice for each point in the orthogonal subspace. Recursively take a shortest primitive vector in each projected lattice. The resulting projected basis lifts to an integral basis, since each primitive vector extends to an integral basis. These Gram–Schmidt orthogonal lengths are all ≤2μ. Subtract integer multiples of earlier basis vectors, working backwards, so that each Gram–Schmidt coefficient along an earlier vector lies in [−1/2,1/2]. The squared norm of v_i is then ≤4μ²+(i−1)μ².

**Corollary.** The orbit test with L=D(D+1)^s from the peer proof works using exactly r marked lattice generators. Replace the previous witness norm dμ[1+2L(2^r−1)] by
```
d μ [1+L Σ_{i=1}^r √(i+3)] ≤ d μ [1+L r√(r+3)].
```
For integer squared-budget purposes the square-root may be rounded up. The proof is the same: reduce the known positive image modulo dΛ to within dμ; the full integer orbit of its source contains the original escaping witness. The finite grid on this actual integral basis detects escape. A supplied local stabilizer modulus multiplies the norm by the same factor k as before. The torsion coordinate is retained as in the original argument.

The basis need not be computed in the witness search: the proof establishes a radius bound within which the actual rational coordinate and finite-fiber enumeration may search. Alternatively if a finite generating set of the Mordell–Weil group is supplied, its shortest projected choices can be computed by finite search in each lattice.

This sharpens only the geometric interface. The higher-dimensional arithmetic covering-radius and coordinate-height estimates, and reductions from arbitrary cubics, are separate obligations.
