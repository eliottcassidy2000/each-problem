# Exact fixed colored-pack law under circulant translation subgroups

Transfer 318, [March 5 KPS S13](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6), hard-core interpretation of H(T)=I(Ω(T),2) and question of a path ↔ 2-colored odd-cycle pack map. There is a simple equivariance obstruction: every nontrivial automorphism fixes the empty pack, whereas none fixes a Hamiltonian path. This precludes an Aut-equivariant OCF bijection under the *natural* actions. We compute the exact natural fixed-pack defect for every subgroup of cyclic translations.

Let T be a circulant tournament on C_n for odd n, with skew difference set D. Let d|n, subgroup K of size d acting by translation; m=n/d. On quotient C_n/K define integers w_ab=number of allowed successors from a fixed vertex of coset a into coset b, for a≠b. These are independent of the chosen starting vertex, and w_ab+w_ba=d. Let W be the fractional tournament with weights w_ab/d.

**Theorem.** The number of K-invariant packs of vertex-disjoint directed odd cycles, each colored by one of two colors, is exactly
    Fix_d = d^m H(W) = d Σ_(π permutation of quotient) ∏_(j=1 to m−1) w_(π_j,π_(j+1)).
Equivalently it is the number of oriented paths in the original tournament that use one vertex from each of the m cosets, once, with no prescribed starting vertex.

Proof. An invariant pack is a union of full cosets, with a directed successor permutation on its occupied vertices commuting with K. Thus it induces a permutation on the occupied quotient cosets; each projected directed cycle is simple on quotient labels (including loops). Every projected cycle must have odd length r: its lift has cycle length r times the order of the sum of its chosen deck offsets, which is odd because d is odd. Conversely each projected odd cycle of length≥3 with any selection of allowed step offsets lifts uniquely to a K-invariant collection of vertex-disjoint odd cycles. K acts transitively on the lifted components of that projected cycle, so there are exactly two color choices (not 2 per component). Its total weight is 2∏w_ab.

For a projected loop, all d vertices in a coset follow one internal nonzero allowed difference, with (d−1)/2 choices; the same transitivity gives two colors. Thus one coset outside the nonloop cycle pack has d choices: leave it empty, or 2·(d−1)/2 colored loop options. The fixed count is
    Σ_(quotient odd nonloop cycle packs) d^(uncovered cosets) 2^(#cycles) ∏_(cycle edges) w_ab
  = d^m Σ_(packs) 2^(#cycles) ∏(w_ab/d)
  = d^m H(W)
by weighted odd-cycle formula. For completeness the latter follows in squarefree vertex variables Z via
    H(z)=1+1^T(I−ZA)^−1 Z1
         =det(I+ZA^T+Z)/det(I−ZA)
         =∏(1+z_i) det(I+ZA)/det(I−ZA).
Here diag A=0, A+A^T=J−I, Z²=0, and the rank-one determinant lemma is exact. Taking the squarefree logarithm of the determinant ratio leaves twice the directed odd cycles. Extract the full-support coefficient. The final path interpretation follows by choosing one initial vertex (d choices), then a permitted successor in each successive distinct coset (w choices). QED.

## Natural action stabilizers
Every subgroup of C_n is uniquely determined by its order. If F_d is the above number, the number of colored packs whose stabilizer is exactly order s is
    G_s=Σ_(d:s|d|n) μ(d/s) F_d,
and the number of orbits of that type is s G_s/n. This is an exact divisibility/coherence ledger, not an arbitrary independent-cylinder count. At d=n the quotient is a singleton, so F_n=n: the empty pack plus the (n−1)/2 spanning constant-step cycles each with two colors (when a step is nonprimitive its translation orbit's disjoint cycles collectively fill the whole host). In prime order, every other pack has a free rotation orbit; the n fixed pack configurations can be grouped as one artificial free orbit, repairing the *existence* of a translation-equivariant bijection but not supplying a canonical path-to-pack construction. In general, the original action cannot already be equivariant.

## Exact replay
All circulant skew connection sets at n=3,5,7,9 and all divisor subgroups: 76 cases. Enumerate every directed odd simple cycle once by starting at its least vertex; for each translation subgroup enumerate its cycle orbits and reject those with internal overlaps. Count disjoint selections of admissible orbits (two colors per selected orbit) and compare to d times the weighted quotient path sum. All match exactly.

Archive lenses: [first-core symmetry reduction](https://github.com/eliottcassidy2000/math/commit/b2a2592b968bc39ed74364a5065092a2147f06f6), [formal clocked path groups](https://github.com/eliottcassidy2000/math/commit/0bd627066c77906c60f386ecf346608b3eb2b1fe), and [named cyclic multiplicities](https://github.com/eliottcassidy2000/math/commit/140346d46fc20f1eff8a1c2ea869cc228ae016e2). The [peer's norm-defect cyclic projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) similarly distinguishes invariant data from free-orbit assumptions. The theorem concerns weighted quotient H and fixed packs, not a closed formula for H of arbitrary circulants, general group-action equivariance, or Chan–Pak coverage.
