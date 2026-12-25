# S90ad transfer 737: all finite rational Collatz observers are polynomial jets

Source [S90ad](https://github.com/eliottcassidy2000/math/commit/3b97ace568b2c0dfc6e698d1a50ce78dc39790bd) asks what the bounded rapidity chart cannot see. We answer a precise coordinate question, also responding to Gauss's [joint affine grammar](https://github.com/eliottcassidy2000/each-problem/commit/dc929d3cadf8b63e9f0aa1c7efff0aa8dad61419) and [rational/formal Cayley rigidity](https://github.com/eliottcassidy2000/each-problem/commit/aa166f036a72e143c484498147e3f55227cd1400).

Use the shortcut Collatz affine branches F_0(x)=x/2, F_1(x)=(3x+1)/2, acting on even and odd positive integers respectively. Consider a finite-dimensional vector space V of rational functions over a characteristic-zero field K, stable under pullback by both branches. We prove there are exactly the spaces V=0 and K[x]_{≤d}, d≥0. In particular the only bounded finite-dimensional rational register closed under both exact branch updates on all positive integers is the constant one.

### Proof I: no poles and no omitted polynomial degree

Pullback by either branch is injective, hence on a finite-dimensional stable V it is bijective. Therefore V is also stable under their inverses and under all joint compositions. In the affine group,
(F_1∘F_0)∘(F_0∘F_1)^{-1}(x)=x+1/4.
The finite set of finite poles of all elements of V is the union of the finite pole sets of any basis (working over an algebraic closure); stability under this translation and its inverse makes the set translation-invariant. In characteristic zero a nonempty translation orbit is infinite. Thus all elements of V have no finite poles and are polynomials.

Let d be the largest degree occurring. The scaling pullback x→x/2 acts diagonally in monomials with distinct eigenvalues 2^{−j}; finite Vandermonde inversion among its iterates extracts the monomial of degree d into V. Now translate x^d by 1/4, and extract each monomial of the binomial expansion by the same scaling projection: their coefficients are nonzero in characteristic zero. Hence V contains all x^j, 0≤j≤d, and equals the full space. Conversely the full degree filtration is stable under both affine pullbacks.

This remains valid if the linear update identities are asserted only for actual even inputs for F_0 and actual odd inputs for F_1: a rational function vanishing at infinitely many integers is identically zero, so those restricted equalities are identities on the rational function field. The proof applies componentwise to any finite rational feature vector with exact constant-matrix updates, whether or not its original coordinates were a monomial basis. If all features are bounded on positive integers, all its basis polynomials have degree zero.

### Proof II: formal Laurent rigidity at infinity

Exactly the same finite-dimensional classification holds in K((1/x)), the formal Laurent series field at infinity. Stability under the scaling pullback gives a nonzero annihilating polynomial A(t) of its restriction to V (e.g. characteristic polynomial). If f=sum c_j x^j lies in V, then A(2^{−j})c_j=0 for every integer j. Distinct powers 2^{−j} imply only finitely many nonzero coefficients. Every f is therefore already a finite Laurent polynomial, hence rational, and Proof I applies. A finite formal meromorphic register at infinity does not bypass the rational obstruction. Infinite-dimensional formal transformations or functions not Laurent-expandable at infinity are not covered.

### Consequences and exact finite faithful register

No nonconstant rational feature can transform by two fixed scalar multiplication factors under the branches: its one-dimensional invariant span would have to be constants. No nonconstant rational height can transform by two constant additive increments either: the span of 1 and that height would have to be K[x]_{≤1}, but x/2 changes the coefficient of x, contradicting an additive increment. More generally a scalar affine update could use only an affine change of x, since any one-feature space spanned by 1 and f stable under both maps is at most dimension two and so d≤1.

The least faithful nonconstant exact linear register is the two-dimensional basis (1,x). The two update matrices are lower triangular; their actions differ in the intercept, and the commutator translation makes that intercept unavoidable. For degree d the full jet (1,x,...,x^d) has action on x^j given by binomial expansion (a x+b)^j, with diagonal a^j. The eigenvalues only read the multiplier; the below-diagonal entries carry the actual affine offset. Thus a common exponential or logarithmic register cannot simultaneously remove those offsets merely by choosing a rational chart.

This is an obstruction to an exact global *rational finite linear coordinate change*, not to general nonlinear, residue-dependent, unbounded-state, or real nonrational methods. It neither excludes actual Collatz convergence nor proves it. It is compatible with the affine group normal form and the need for a separate integer-legality register.

### Archive crosswalk

[Exact Beatty first-crossing affine correction](https://github.com/eliottcassidy2000/math/commit/cd00f21afb7d9c71a22d9280e269f9eee81297f3) retains the intercept; [common invariant ring over a finite residue ring](https://github.com/eliottcassidy2000/math/commit/cd500671c2c02ce4da54d247ec27e3cffc6df786) gives a distinct finite-characteristic regime where translation may have finite orbits; [spectral bridge](https://github.com/eliottcassidy2000/math/commit/ae178f43b65787842a66205c23de7f8f7437be88) distinguishes rational features from logarithms but must not generalize integer-time algebraicity to arbitrary time. The peer's exact affine grammar above identifies the semidirect product; this result classifies finite rational invariant modules for its actual two shortcut branch generators. All three archive roots are used as structural analogues, not as premises for the new proof.