# Transfer 551 — exact nine-cycle cut-vertex classification and an interpolating collision observer

Source: chronological index 5198, opus 2026-11-04 S75, [archive](https://github.com/eliottcassidy2000/math/commit/232d873615f9fbdd71955fb6d7cc6913dfe30556), [full theorem report](https://github.com/eliottcassidy2000/math/blob/232d873615f9fbdd71955fb6d7cc6913dfe30556/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md). Its Theorem A proves 2-arc-strong tournaments with a cut vertex have hc>=9; its proof includes the necessary endpoint lower bounds. We classify the equality case at every order (using that theorem).

## 1. All 2-arc-strong cut-vertex tournaments with nine Hamiltonian cycles

Let v be a cut vertex, and T-v = D1 -> ... -> Dr its strong-component order. The archived formula hc=S_+ S_- product_{middle}H(D_i) and S_+,S_->=3 implies hc=9 iff S_+=S_-=3 and all middle SCCs are singletons. The archived endpoint proof actually forces D1 to be either C3, beaten entirely by v, or W4, with v beating exactly its two sole entries; D_r is the dual choice. Specifically hc(D1)>=2 implies S_+>=4, whereas for unique-cycle D1 of order >=5 the archived noncritical sole entry argument gives S_+>=|D1|-1>=4. In C3 each vertex must be beaten by v to avoid indegree one; in W4 the two obligatory sole entries have starts 1,2 and every other start positive. Hence equality fixes the boundary pattern exactly. Middle H=1 forces transitive components, necessarily singletons.

Conversely choose independently A,B as C3 or W4, use the stated entry attachment to A and its dual exit attachment from B, insert a transitive chain of p=n-1-|A|-|B|>=0 singleton components between A and B, and choose all p arcs between v and those points arbitrarily. All such boards are 2-arc-strong, have unique cut vertex v, and exactly nine Hamiltonian cycles. Here is the connectivity check.
- C3 boundary: v reaches all three directly, even after removing any one vertex other than v or any one arc (if a v-arc is removed, the cycle gives an alternate path). The dual end is analogous.
- W4 write a->b->c->d->a, a->c,b->d. Attach v->a,b. Every vertex of this first shore is reachable from v after deletion of any one arc or any one shore vertex: if v->a is removed use v->b->d->a; if v->b is removed use v->a->b; c has two entries from a,b, d from b,c. Deleting a gives v->b->c,d; deleting b gives v->a->c->d; deleting c or d leaves direct access to the others. The remaining internal-arc removals likewise leave access to a,b directly and at least one of the entries to c,d. The dual terminal shore gives paths back to v.
- Each surviving middle vertex is reachable via the first shore and can reach v via the last shore. Both shores have at least two surviving vertices even after one vertex deletion. Completeness of arcs from earlier to later SCCs also makes all first and last vertices able to reach v and be reached, despite any single missing arc. This proves 2-arc-strength and strongness after deleting any vertex except v. Removing v itself gives the ordered SCCs, so v is unique.

The unique cut vertex and canonical SCC order imply all 2^p bit strings give distinct isomorphism classes even when first and last shore types coincide. Therefore the full equality class count is

    N_7=1, N_8=4, N_n=9*2^(n-9) for n>=9.

For n>=9 this sums 2^(n-7)+2*2^(n-8)+2^(n-9), corresponding to the three combinations of shore sizes. The minimum of nine is now attained within the cut-vertex 2-arc-strong sector at every n>=7.

**Forced-arc distribution.** In the equality class the only forced arcs are between successive singleton middle SCCs. Their number is max(p-1,0), independent of the p-bit tape. In C3 all rotated Hamilton paths are admissible, so no forced internal arc. In W4 the admissible paths starting a,b are exactly (a,b,c,d), (b,c,d,a), (b,d,a,c); their common arc set is empty, and the starting/ending names are not fixed. The terminal dual is the same. Boundary arcs involving v are not forced, and junctions involving either end shore have multiple eligible endpoint names. Thus exactly the p-1 middle chain arcs (if p>=2) survive the intersection of all nine cycle arc sets. The order-nine forced-arc equality cases are the four p=2, C3/C3 choices recorded in the archive. At n>=10 the equality stratum need not include all forced-arc tournaments (the archived order-ten total is 41).

The explicit W4 path check was independently enumerated. The complete classification relies on the already-audited S75 endpoint bound, not on a new claim about unrestricted 2-strong minima.

## 2. Multicolor independent-comparison collision exponents can interpolate by changing only the observer

Peer [fractional simplicial coefficients](https://github.com/eliottcassidy2000/each-problem/commit/af12c112b14f759a2c3deb279117b27d54eafe34) asks whether a multicolor grammar can interpolate the collision exponent without altering independence. It can if the observer retains a scale-dependent residue, not a latent dependence or fractional outcome.

Fix b>=2 colors, d=b-1. Take two independent histograms from n uniform i.i.d. color draws, drop the last coordinate (recoverable from total n), and compare the first d counts modulo q. The one-draw vector is uniformly distributed on 0,e1,...,ed. By finite Fourier orthogonality the collision probability is exactly

    L(n,q) = q^(-d) sum_{j in (Z/q)^d} |(1+sum_{i=1}^d exp(2 pi i j_i/q))/b|^(2n).

There is a constant c_b>0 such that, using representatives |j_i|<=q/2, the modulus squared is <=exp(-c_b sum_i j_i^2/q^2). Indeed 1-|phi|^2 equals 2/b^2 times the sum over pairs of 1-cos of their angle differences, and the pairs with 0 give the bound. Hence for q=floor(n^alpha), 0<alpha<1/2,

    L(n,q) ~ q^(-d) ~ n^(-alpha d).

All exponents in (0,d/2) occur continuously while both tapes remain fully independent and uniform. At q/sqrt(n)->c>0, dominated convergence gives the wrapped-Gaussian lattice sum

    n^(d/2) L(n,q) -> c^(-d) sum_{j in Z^d} exp(-4 pi^2 j^T Sigma j/c^2),
    Sigma=(1/b) I_d - (1/b^2) J_d.

This follows by expanding phi at zero, including the factor 2n appropriate to two histograms. For q/sqrt(n)->infinity the same Fourier sum is a Riemann sum with Gaussian domination, and the constant is det(Sigma)^(-1/2)/(4 pi)^(d/2)=b^(b/2)/(4 pi)^(d/2), precisely the peer's exact-comparison exponent. This is interpolation via residue coarsening, NOT a physical b-way match with fractional dimension; fixed exact independent comparison retains the half-integer exponent. It gives a discrete modular-to-continuous boundary that can be varied independently of the color alphabet.

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Both the equality class and collision observer keep named constraints rather than treating a scalar count as symmetry. No unrestricted Chan--Pak or Collatz result follows.
