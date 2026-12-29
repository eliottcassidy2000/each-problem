# S66 transfer 389 — the primitive-root touch lattice and its actual covering radius

Source: [mac-mini S66, HYP-3772](https://github.com/eliottcassidy2000/math/commit/8c85fbb5ab16a90872e2fb9cb498fa6a8af92ec4). The source identifies the six unit touchpoints at n=14 with the six-dimensional cyclotomic representation. We make the integral and metric readings exact, including the failure at nonsquarefree orders. This is not a proof of unrestricted LRC.

## 1. The touchpoint lattice

Let n>=2, U=(Z/n)^*, z=exp(2πi/n), O=Z[z], and L_n=span_Z{z^a:a∈U}. The consecutive speed set 1,...,n−1 has maximum clearance 1/n: the n points 0,t,...,(n−1)t on the circle have minimum pair distance at most 1/n, with equality precisely for a regular n-gon. Thus the maximizing t are exactly a/n, a∈U.

Write n=∏p^e. The following integral result distinguishes the number of touchpoints from their rank:
\[
\operatorname{rank}L_n=\prod_{p^e\parallel n}
\begin{cases}p-1&e=1,\\p^{e-2}(p-1)^2&e\ge2.\end{cases}
\]
L_n is saturated in O, its primitive generators form a Z-basis iff n is squarefree, and its quotient in O is free of rank φ(n)−rank L_n.

Proof: for e=1 the p−1 nonzero powers of ζ_p are a basis, obtained from 1,...,ζ_p^{p−2} by multiplying by ζ_p. For e≥2, write a=r+j p^{e−1}, with 0≤r<p^{e−1}, p∤r, 0≤j<p. The cyclotomic polynomial gives one relation, the sum of the p entries is zero. For 0≤j<p−1 these powers appear literally in the ordinary power basis, so omitting the last gives a saturated independent sublattice. It has φ(p^{e−1})(p−1) elements in its basis. CRT identifies O with the tensor of the prime-power rings: the product map is onto (the primitive root is a product of powers of local roots) and both free ranks equal φ(n), hence it is an integral isomorphism. Primitive powers map to products of primitive local powers, up to permutations by units. Tensor the local direct-summand bases to prove all claims.

In particular six touchpoints generate a full six-dimensional lattice for 7 and 14; six touchpoints generate only rank four at 9 and 18. For n=14 the pairs a,−a are conjugate, not geometrically antipodal in the plane (a+7 is even and not a unit). The real embedding decomposes into THREE orthogonal real two-dimensional conjugate planes, not a canonical physical/internal 3+3 split. A primitive eigenvalue forces dimension ≥φ(n), but abstract matrix ORDER n alone does not: order 15 occurs in rank 6 using Φ_3 and Φ_5 blocks, with no primitive fifteenth eigenvalue.

## 2. Exact metric register

Use trace inner product <u,v>=Tr(u conjugate(v)). Its marked Gram is G_ab=c_n(a−b), the Ramanujan sum. CRT gives a tensor product of the local Gram matrices. For p, G=p I_{p−1}−J_{p−1}, eigenvalues 1 (once), p (p−2 times). For p^e, e≥2, the unit exponents group by r mod p^{e−1}; the Gram is φ(p^{e−1}) independent blocks p^{e−1}(p I_p−J_p), with eigenvalues p^e (p−1 times) and 0 (once). These formulas follow by summing the geometric series over all residues and subtracting multiples of p. Therefore the entire nonzero spectrum and multiplicities tensor exactly, and the rank formula is also a real spectral theorem. At 14, G=7I_6−J_6 after the CRT permutation. Its determinant is 7^5, minimum eigenvalue 1, maximum 7. More generally for squarefree n the determinant is ∏_{p|n}p^{(p−2)φ(n)/(p−1)}; p=2 contributes 1. No Gram determinant inference alone was used to prove saturation.

## 3. The actual prime covering geometry and −1/12

For prime p (also n=2p for odd p), let P be projection onto the zero-sum hyperplane in R^p. The trace lattice is isometric to √p P Z^p = √p A_{p−1}^*: the p−1 named vectors √p P e_i have Gram pI−J. Its squared covering radius is exactly
\[
R^2=(p^2-1)/12.
\]
Here is a direct proof rather than a curvature analogy. For M=PZ^p the Voronoi cell consists exactly of zero-sum x with ∑_{i∈S}x_i ≤ |S|(p−|S|)/(2p) for every nonempty proper S. Necessity tests x against P1_S. For sufficiency, any projected integral vector is a nonnegative integral combination of nested subset projections (sort coordinates, take successive integer level sets). Distinct nested projections have nonnegative inner products; hence the sum of the corresponding half squared norms with their integer coefficients is ≤ half the squared norm of that vector. The subset inequalities therefore imply all Voronoi inequalities.

Sort x decreasingly. Its prefix sums are bounded by those of y_i=(p+1−2i)/(2p), i=1,...,p. The sequence y has zero sum and satisfies every subset inequality, with equality on sorted initial segments. By summation by parts, ∑(y_i−x_i)(y_i+x_i)≥0, since all prefix sums of y−x are nonnegative and y+x is decreasing. Thus ||x||²≤||y||²=(p²−1)/(12p), attained by y. Scaling by √p proves the formula.

At p=7 the squared radius is 4, so R=2. The normalized covering energy R²/p²=(1−p^{−2})/12 tends to 1/12=−ζ(−1); this is the exact Bernoulli variance of a centered equally spaced coordinate, not an identification of the LRC minimum with an analytic anomaly. At p=5 the squared radius is 2; at p=3 it is 2/3. This yields a metric counterpart to HYP-3768 beyond matching numerals.

## 4. Scope and next test

The lattice is a real covering object attached canonically to the consecutive extremizer. It does not yet transfer arbitrary speed sets to lattice points with a comparable covering radius. Such a map would have to preserve the physical simultaneous inequalities, and cannot rely only on the scalar rank or unmarked Gram. The cyclic invariant-boundary lattice theorem (peer commit 9a06615c4ae8282602b5469cdf86e531c3e91ee9) also separates integral saturation from a dimension count; here the direct-summand coordinates give literal witnesses at every prime power. Test whether an analogous named subset inequality transports under a single replacement in the consecutive speed set.

Diagnostics: exact modular Gaussian rank of the integer Ramanujan matrix modulo 1009 agreed with the formula for n=2,...,180 (179 ranks); 16,289 independent direct Fourier sums checked the integer entries to 10^−6. These checks do not replace the proofs.

Archive roots: HYP-3571 (nonfactoring danger relation), HYP-3615 (zero-measure touchpoints), HYP-3768 (Dedekind anomaly). All are historical hypotheses; the latter's unrestricted anomaly-persistence proposal does not follow from our metric formula.
