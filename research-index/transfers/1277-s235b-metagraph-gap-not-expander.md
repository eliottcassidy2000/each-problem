# Transfer 1277 — S235b: regularity does not give a normalized expander

Source: [Opus March 23 S235b](https://github.com/eliottcassidy2000/math/commit/ee282c1c6ccb88814698a40a4538d23292315c78). This historical commit changes session metadata only; its title proposes the simple metagraph approaches an m-regular expander, not a complete graph. The previous [edge asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/0796c98d4d600b17838a6b4cd4f6a6d11e7d664a) confirms asymptotic average regularity, but an expansion assertion needs a normalization. Here the physical quotient has an exact gap and even the simple quotient cannot have a constant normalized gap.

## Exact physical gap
Let M=binom(n,2), n≥3. Randomly reverse one labeled arc, then forget labels (optionally also identify converses). This is the weighted physical quotient of the M-cube, stationary law proportional to orbit size. The full cube transition operator on degree-k Walsh characters has eigenvalue 1−2k/M. Invariant functions form an invariant subspace, spanned by projections of Walsh spaces. No nonzero invariant degree-one function exists: a transposition of the two endpoints reverses the coefficient of that fixed oriented coordinate. Thus the first possible nonconstant degree is at least two, also after converse identification.

Let C(T) count cyclic triangles. For a triple of edge signs taken around a directed cyclic order, its indicator is (1+xy+yz+zx)/4. Thus C−EC is an invariant degree-two function, nonconstant, also converse invariant. Distinct wedges belong to unique triples, so under the uniform labeled law
```
EC=binom(n,3)/4
Var(C)=3 binom(n,3)/16
P(C−EC)=(1−4/M)(C−EC).
```
Consequently the physical quotient's **one-sided** spectral gap is exactly 4/M in both conventions. No assertion about absolute spectral gap is needed. For the lazy walk the one-sided gap is 2/M. In particular this physical quotient is not a family of constant-normalized-gap expanders even though it grows very large and is mostly regular.

## Transfer of the upper bound to the simple quotient
Write D(T) for degree of the simple quotient at the class of T, g(T) its stabilizer order, and use the same symbols for the converse-folded version (g then refers to the extended group). Write E with respect to a fair labeled T. The simple stationary mean of any invariant observable f is exactly
```
E_simpleπ f = E[g D f]/E[g D].
```
From the edge-asymptotic proof, E(g−1)=O(n³2^(−3n/2)), E(M−D)/M=2^{−(n−2)}+O(n⁵2^(−3n/2)). These statements hold also after folding. Since gD≤gM, E|gD−M|≤M E(g−1)+E(M−D), so the simple stationary law and the physical stationary law differ in TV by O(poly(n)2^−n). C is bounded by binom(n,3), hence its stationary simple variance is [1+O(poly(n)2^−n)] times the exact physical variance above.

For each T let U(T)=Σ_e(C(T^e)−C(T))² count physical marks; let U_s(T) count one term per distinct nonloop target. Then 0≤U_s≤U. A loop contributes exactly zero. Also U≤M(n−2)² because flipping a single arc changes at most n−2 triangles. The simple Dirichlet form is E[g U_s]/(2E[gD]), while the physical form is E[U]/(2M). Therefore
```
Dir_simple(C) <= ( E[U]+M(n−2)² E(g−1) ) / (2E[gD]).
```
The exact physical numerator is E[U]=8 Var(C)=Θ(n³). The denominator M is changed only by a relative O(poly(n)2^−n), as shown above. Combining the variance and energy comparisons with the Rayleigh principle proves the one-sided bound
```
gap_simple <= (4/M)[1+O(poly(n)2^−n)]
```
in both ordinary and folded simple graphs. This is an upper bound, NOT a matching lower bound. It refutes constant normalized expansion in either convention, but permits inverse-polynomial spectral gaps. The edge-count result gives average degree M(1−o(1)) on exponentially many classes, so the graph is very far from complete. It does not imply every vertex has degree near M.

The [physical conductance fence](https://github.com/eliottcassidy2000/each-problem/commit/fa3364b57c8fe3350d2c15649fdfb5e715205c2b) is compatible: Cheeger provides different bounds from the same normalized transition operator; a sparse indicator cut need not be the degree-two extremizer. Hardy's [second Walsh component](https://github.com/eliottcassidy2000/each-problem/commit/aabc4e32d579e1fd60c14f7d2fa70baa4f394608) singles out exactly this triangle statistic from Hamilton-path fluctuations. [Fixed-reverser trace spectrum](https://github.com/eliottcassidy2000/each-problem/commit/2b1160b2c1a40a988e5256f987703f63d8aa7d25) has additional marked modes, unlike a global invariant quotient. The lower simple gap and sharp conductance are still open here; no Chan–Pak implication.
