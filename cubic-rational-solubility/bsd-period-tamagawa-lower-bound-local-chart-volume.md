# A PR lower bound on the BSD period–Tamagawa product without Néron-model computation

2026-12-30. Completes the period-side input of [Shannon's rank-two first-vector lemma](https://github.com/eliottcassidy2000/each-problem/commit/87b60e4aa5f599e6df9d1c0478032b5ec714c82c). The normalization is exactly [the Dec 25 number-field BSD preprint, Theorem 1.1 and period definition](https://github.com/openai/math/blob/main/preprints/The-Birch-and-Swinnerton-Dyer-conjecture-for-abelian-varieties-over-number-fields-December-25-2026/build/main.tex#L149-L199). We do not assume an effective central L-value estimate, and do not prove the BSD theorem independently.

**Statement.** Given an explicit abelian variety A/K of dimension g, invariant top differential omega, standard smooth algebraic identity charts, and a finite certified set S outside which the group has good reduction with omega a basis of the invariant line, there is a PR positive rational lower bound for
    Omega_K(A) * product_v c_v(A).
It uses no Néron model calculations at S, no integral basis of invariant differentials there, no component group enumeration, and no approximate complex period lattice. This can replace the separate period lower bound in the first-vector lemma. The geometric presentation and good-model certificate are explicit inputs, not a claim to construct the middle Astra geometry from scratch.

## 1. Bad finite places: combine the factors before bounding

Fix finite v, q=N(v), and write omega_v for a generator of the local Néron differential line just as in the source. The Néron model's smoothness lifts each residue point, and every residue fiber has measure q^(-g) under its generator: around the identity use integral formal parameters, and around other points translate. Thus the exact identity is
    int_{A(K_v)} |omega|_v
      = c_v * |omega/omega_v|_v * #G_v^0(F_q) / q^g,
where G_v^0 is the connected smooth special-fiber group. The component factor causes no extra unknown: Lang's theorem gives surjective rational points on the rational component set, each with the same count.

By the Chevalley decomposition over the perfect finite field, the connected commutative group is an extension of an abelian variety of dimension a by a linear group with torus dimension t and unipotent dimension u, with a+t+u=g. Lang's theorem multiplies their point counts. The bounds are (sqrt(q)+1)^(2a), (q+1)^t and q^u respectively (the unipotent group splits over the finite field). Consequently
    #G_v^0(F_q)/q^g <= (1+q^(-1/2))^(2a) (1+1/q)^t <= 4^g.
Therefore
    c_v |omega/omega_v|_v >= 4^(-g) int_{A(K_v)} |omega|_v.
This is the key asymmetry: a lower bound on any one explicit positive-measure ball inside the identity chart bounds the entire local factor the global regulator formula needs. There is no need to bound c_v or the minimal differential separately.

## 2. The explicit local ball lower bound

Use a standard-smooth identity chart at the rational origin, shifted and scaled so the equations F(y,z)=0 are integral, F(0,0)=0, y is the dependent coordinate of length c, and z the g free coordinates. Its determinant Delta=det F_y(0,0) is nonzero. Write the top differential in these etale coordinates as
    omega = w(y,z) dz_1 ... dz_g,    w=P/Q,
with P,Q integral polynomials and P(0,0),Q(0,0) nonzero (clearing denominators common to the ratio). Coordinate scaling is included in w, so no Haar normalization is silently altered. Include any atlas-selector denominators in the chart check.

Let e=v(Delta), and choose R>2e and R-e>max(v(P(0,0)),v(Q(0,0)),v(remaining chart selectors at zero)); the maximum is finite and explicitly computable. For every z in the maximal-ideal ball of radius valuation R, Hensel solves F(y,z)=0 from y=0, with correction of valuation at least R-e. All nonzero selector valuations and v(P),v(Q) remain constant by this choice. A single-valued local branch over the z-ball is obtained from the uniqueness part of strong Hensel; the coordinate map is an analytic isomorphism onto its image. Hence, in the normalized finite measure,
    int_{A(K_v)} |omega|_v >= q^(-gR) * q^(-v(P(0,0))+v(Q(0,0))).
This is a literal local subregion, not a count of possible residue points. All arithmetic uses finite number-field operations. Combine this rational bound with Section 1 at every place in S.

## 3. Archimedean local lower bound

Use the same standard-smooth rational identity chart over each real/complex embedding, with origin zero and Jacobian J=F_y(0,0) invertible. Choose rational B>=1 upper-bounding ||J^(-1)||, ||F_z(0,0)||, and the relevant polynomial first/second derivative norms on the unit polydisc; increase B to bound coefficient sums and the needed matrix row sums. Nonzero algebraic coefficient values have rational positive lower bounds at the chosen embedding from their norms and upper bounds at the other embeddings. In particular get positive lower |P(0)| and |Q(0)| and a positive lower for each chart selector.

Choose a rational 0<delta<=1 small enough that the variation of P,Q and selector values on the delta polydisc is at most half the corresponding initial absolute value, and that ||J^(-1)||(sup ||F_y(y,z)-J||)<=1/2 there. Polynomial derivative bounds give such a delta by an explicit finite inequality (e.g. use a rational bound H on variation per max-norm radius and choose delta <=1/(2BH)). For free coordinates ||z||<=eta=delta/(4B²) or a smaller explicit radius if needed, the map y -> y-J^(-1)F(y,z) sends the closed delta-ball into itself and contracts by at most one-half: its value at zero is bounded by B*2B*eta<=delta/2. Thus its unique fixed point gives an analytic branch over the entire z-polydisc. The bound on P and Q gives |w|>=|P(0)|/(3|Q(0)|); use any certified rational lower c for this number.

For a real embedding integrate over the real cube of side eta centered at zero (contained in the polydisc), obtaining at least eta^g c. For a complex embedding use the product of complex squares of side eta, contained in the polydisc. In the source's measure 2 dx dy per coordinate and |w|², the lower bound eta^(2g) c² is safe. A single identity chart suffices even if the real abelian variety has multiple components. This avoids evaluating global periods or tracking real component counts.

All radius and coefficient bounds are PR in the explicit standard-smooth presentation and field basis: use finite algebraic root isolations and elementary coefficient bounds to obtain interval enclosures or norm-derived rational lower estimates. No unbounded inverse-function search is involved.

## 4. Good places, torsion, polarization, and final combination

Take S from a certified integral good model outside a finite denominator/discriminant bank. The identity chart on an abelian scheme, with etale parameter differential and omega coefficient a unit at the identity, gives omega a basis of the invariant line. The good abelian model is the Néron model, c_v=1 and |omega/omega_v|_v=1 there. Given finite algebraic group charts and a projective defining presentation, these checks can be expressed by integral identities and smoothness/connectedness exclusion data and spread out after inverting a finite integer. This proof takes the resulting certified good-model bank as input; it does not hide an algorithm for arbitrary geometric model construction.

Multiply the lower bounds of Section 2 times 4^(-g) over S, those of Section 3 over infinity, and |D_K|^(-g), a rational conservative lower bound for the source's discriminant factor |D_K|^(-g/2). The result w0>0 is explicit rational. Set W=max(1,ceil(1/w0)). Then
    Omega_K(A) product_v c_v(A) >= 1/W.
The torsion cap J comes from two good places of distinct residue characteristics as in Shannon's lemma (on both A and A^vee). For an explicit symmetric ample polarization its degree D can be read from the finite kernel scheme, or from the self-intersection degree via D=(L^g/g!)². A symmetric embedding with an effective height comparison gives the remaining lattice-to-point conversion. Given a PR upper bound U on the actual positive central Taylor coefficient, semantic BSD implies
    R_K <= U W J,
with the exact normalization in the preprint, since #Sha>=1. Shannon's rank-two estimate, or [Gauss's Eisenstein hexagonal lattice](https://github.com/eliottcassidy2000/each-problem/commit/d1c14026e718bb49d6bbdc69955cf06d3cec50d3), now supplies a non-torsion seed by a bounded search. The analytic U is the separate missing input: this proof does not infer it from right-half-plane holomorphy.

## Archive connections
- [Septic double-prime differential seams](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/05-knowledge/results/septic_double_prime_seams_20261203/SHA.md): its local isogeny index is a coupled Tamagawa/differential ratio. Here the required product is coupled at each bad place before bounding the finite group count.
- [Square-sum contact cusp](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/05-knowledge/results/square_sum_contact_cusp_lower_bound_20261019.md): an invariant differential is integrated on actual real charts, not merely the angular coordinate. Our one-chart quantitative inverse-function box generalizes this kind of inequality to arbitrary dimension.
- [Odd prime-power Haar and positive-region gap](https://github.com/eliottcassidy2000/math/blob/ff6757f89d39f258f23cf3d81a3f8e27f7a2cb89/05-knowledge/results/odd_prime_power_haar_diagonal_forms_local_global_density_gap_20261210.md): local coverage does not control global positive-height data. Here local volume bounds exactly the actual BSD local factors, leaving the analytic central coefficient as a genuinely separate global obligation.
