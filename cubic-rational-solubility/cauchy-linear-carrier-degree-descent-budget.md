# Linear-carrier interpolation budget for coprime-to-three descent

December 30, 2026. Follow-up to the five-dimensional section carrier of [Euclid's genuine off-X example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52), and the marked-field norm compiler. This is a conditional descent theorem for actual linear subspaces, not a claim that a six-node hyperplane has a line, not a generic degree-prime-to-three descent, and not an effective global witness bound.

Let X={F=0} in P^(N−1) over a characteristic-zero field k. Let E=k(theta) have degree d, and let W subset E^N be a vector subspace of dimension q+1 with projective P(W) contained in X_E. For a nonnegative integer r<d, consider k-polynomial vectors U(T) of coordinate degree at most r. The condition U(theta) in W gives at most d(N−q−1) homogeneous k-linear equations on N(r+1) coefficients. Thus when

N(r+1)>d(N−q−1)

(or when the actual marked matrix is rank deficient in the equality case), there is a nonzero solution U. Since r<d, U(theta) is nonzero. Homogenize to degree r on P^1, so F(U) is a homogeneous polynomial of degree 3r. It vanishes at the degree-d closed parameter cut, and therefore is either identically zero (pick a k-rational parameter with U nonzero) or divisible by the homogenized minimal polynomial of theta. The residual homogeneous polynomial has degree e=3r−d, including any zeros at infinity. If U has a common factor, divide it out first. Because its degree is <d, the common factor is coprime to the supplied irreducible degree-d parameter cut, and this lowers residual degree by a multiple of 3, preserving its class mod 3. Thus the residual gives an effective k-zero-cycle on X of degree e or lower by a multiple of 3. In particular:

- e=1 or 2 gives k-point by linear or quadratic secant, all steps bounded linear algebra and fixed-degree polynomial operations.
- e=4: after common-factor removal the residual degree is 4 or 1. Every residual closed point of degree 1 or 2 gives a k-point as above. Otherwise its unique degree-four point lies in a k-P^3 because its four conjugates span at most that. Apply the [Alexeev–Schreieder, Two proofs of Cassels–Swinnerton-Dyer for cubic surfaces, arXiv:2609.15930v3](https://arxiv.org/html/2609.15930v3) Theorem 1.1 and section 6 (smooth and singular surfaces). If the cubic restriction vanishes identically a k-point is immediate. This gives existence conditional on the cited theorem; a primitive-recursive quantitative implementation of its degree-four descent still needs to be checked, not inferred from existence.

For the six-variable fourfold case N=6:
- A line (q=1) over d=4 is enough: r=2, 18>16, residual2.
- A line over d=5 is enough for existence: r=3, 24>20, residual4.
- A plane (q=2) over d=5 gives direct witness: r=2, 18>15, residual1.
- A plane over d=7 gives direct witness: r=3, 24>21, residual2.
- A plane over d=8 or 11 yields existence via residue4: r=4 or 5, 30>24 and 36>33.
- A plane over d=10 with r=4 is the exact equality 30=30, so an actual singularity in that marked equation matrix would produce the residual2 decoder. It is not enough to know that a field degree is prime to 3.
- At q=1,d=7,r=3 the budget 24<28 fails; the first universally nonzero solution at r=4 produces residual5, which may span P^4 and does not automatically lie in a cubic surface.

In general this is an arithmetic target for the geometric six-node hyperplane and determinant chart: obtain a line or plane over the actual small-degree carrier fields, or exhibit the specific linear-kernel rank drop. A point alone is qualitatively weaker. The existence conclusion for d=5 line is not a claim of a PR witness without pricing the imported surface proof. The full Cassels–Swinnerton-Dyer conjecture for general cubic hypersurfaces is not supplied by the cited cubic-surface theorem.

The mechanism parallels Gauss's [Hermite singular-pair decoder](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae): keep the actual linear carrier, count scalar field constraints, and use the residual degree rather than a numerical analogy. It differs by using plain incidence rather than double-contact conditions. Relevant older lenses: [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [hidden descent line](https://github.com/eliottcassidy2000/math/blob/2e4d45264fc0a560d9193037fea475ba87826933/research/project11_singer_one_hidden_line_false_descent_dichotomy.md), [multinode Hermite](https://github.com/eliottcassidy2000/math/commit/b59f38cf067756f452860aaf2223fef4532d5515). The additional test is whether one of the partition/Steiner carrier fields is in these priced degrees and admits the required actual linear subspace.
