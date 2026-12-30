# Higher infinitesimal-thickening cohomology detector for the PGL2 test

Read the actual [PGL2AtTwo.lean at a101ce8](https://github.com/TPColor/categorical-local-langlands-conjecture/blob/a101ce83fad1e895832c267b08b0d7f8a6397c01/PGL2_counterexample/PGL2AtTwo.lean). The source defines the Frobenius-twisted plane action, one-cocycle z(g)=abX+cdY, its cup powers, universal rational cochains and a square-zero top-coefficient test. In particular zPow_not_coboundary and zPow_isCocycle prove the stated rational algebraic cochain facts. The separate selfExt_comp_ne_zero and selfExt_ne_zero explicitly take the distinguished triangle, degree-3m nonvanishing and degree-(3m+2) vanishing as premises. The last no_equivalence takes a categorical boundedness/nonvanishing contrast. The [README](https://github.com/TPColor/categorical-local-langlands-conjecture) describes selected algebraic checks, not a complete kernel-checked geometric comparison. The GLn PDF was identified in the pinned commit but the web PDF reader could not fetch its text; no claim about its full proof is made here. The independent [peer alpha2 product detector](https://github.com/eliottcassidy2000/each-problem/commit/32f8a5aad37e1d89fd40f4834969850b578e5ce7) is the immediate input. The following extends the local register beyond height one, without silently claiming its upstairs realizability.

## 1. Exact distribution algebra and all-degree register

Over a field k of characteristic p>0, H=alpha_(p^e) is the kernel of e-fold Frobenius on the additive group, coordinate Hopf algebra k[t]/(t^q), q=p^e, with delta(t)=t tensor1+1 tensor t. Its linear dual has basis D_i dual to t^i, 0<=i<q. Thus

    D_i D_j = binom(i+j,i) D_(i+j) if i+j<q, else 0.

Let u_j=D_(p^j), j=0..e−1. Lucas' digitwise binomial formula (or repeated Freshman's dream applied to (1+X)^n) shows that products of powers with exponents 0<=a_j<p satisfy

    prod_j u_j^a_j = (prod_j a_j!) D_(sum_j a_j p^j),

and u_j^p=0. The factorial scalar is nonzero in k. Hence the algebra of distributions is exactly tensor_j k[u_j]/(u_j^p). This is an algebra isomorphism; it does not assert all u_j primitive as coalgebra elements. Rational H-representations are modules over this finite-dimensional dual Hopf algebra.

For each truncated factor, a free resolution of its trivial module has one term per degree, with differential alternating multiplication by u and u^(p−1). Exactness follows from the complementary ideal kernels. Applying Hom(-,k) gives zero differentials. For p=2 the degree-one chain shift gives a polynomial generator; for odd p the degree-two period shift gives a polynomial generator while the degree-one generator squares to zero by graded commutativity. Its products with each even power are nonzero by shifting the degree-one representative; there is one class in every degree. Tensor the e resolutions over the field to get

    H^*(alpha_(p^e),k) =
      k[E_0,...,E_(e-1)]                    if p=2 (deg E=1),
      Exterior(E_0,...,E_(e-1)) tensor
      k[P_0,...,P_(e-1)]                    if p odd (deg E=1, deg P=2).

For H^r replace e by er throughout. If coefficient algebra R has trivial H-action, the finite free resolution yields R tensor the same cohomology register. Thus dimensions over k for trivial scalar coefficients in degree n are binom(n+er−1,er−1) in every characteristic; at odd p only the polynomial degree-two register survives modulo the nilpotent exterior ideal. This is an exact higher-height extension of the peer square-zero result with different multiplication in odd characteristic.

**Conditional restriction criterion.** Let H^r embed in G, trivial on R, R a commutative domain. In char2, s degree-one classes in H^*(G,R) which restrict to independent R-linear combinations of the er E_i over Frac(R) generate a polynomial k-subalgebra. In odd characteristic use degree-two classes whose polynomial parts after quotient by the exterior ideal have column rank s over Frac(R). In either case, any polynomial relation restricts to an impossible polynomial relation after scalar extension on the polynomial variables. The resulting degree-n (or degree-2n) independent products give binom(n+s−1,s−1) nonzero classes. Source's Frobenius-twisted action is trivial on alpha_2 as checked there; an e-th Frobenius twist on the upper unipotent additive subgroup is trivial on alpha_(p^e), but the existence of enough actual upstairs classes at this height is NOT implied by the bigger local register.

## 2. General marked coefficient test

An independent proof-level extension of the source top_aeval argument: in k[X_1,...,X_n]/(X_i^q), q=p^e, any linear substitution of n−1 variables from k[Y_1,...,Y_(n−1)]/(Y_i^q) has image supported in total degrees <=(n−1)(q−1). It respects the ideals by Frobenius. Consequently every coefficient at total degree greater than (n−1)(q−1) vanishes. The top monomial prod X_i^(q−1) is such a read. For a cochain restricted naturally to this additive H with trivial coefficient action, each differential summand is exactly such an omission or adjacent addition substitution; hence a cocycle with a nonzero coefficient at that degree cannot be a boundary. This proves the certificate at arbitrary characteristic/height provided the specified cocycle actually meets the test. It does not assert the source's char2 degree-one z has such a top coefficient for q>2 or odd p. The nilpotent points are essential, as every alpha_q has only the identity on reduced field points.

## 3. Cone bound and limits of the categorical transfer

For any k-linear triangulated category with Hom spaces finite-dimensional in the degrees used, a distinguished triangle K[-r]→K→N→K[1−r] gives
    dim Hom(N,N[d]) >= dim Hom(K,N[d])−dim Hom(K,N[d+r]).
This follows from exactness after applying Hom(-,N[d]); the kernel of precomposition with K[-r]→K is in the image of Hom(N,N[d]). The source uses the particular nonzero-versus-zero instance r=2,d=3m. The rank form requires only a strict dimension gap, not vanishing, but provides no gap in the actual geometrical category on its own. Unbounded self-Ext in one category is an invariant obstruction to shift-compatible equivalence with one all of whose objects have bounded-above self-Ext. The restriction-bank polynomial growth or high coefficient tests alone do not establish the actual geometric Hom dimensions, nilpotent singular support, or the proposed GLn comparison.

Three typed archive connections: a full prime-power slot differs from a field-point sample just as the [powered divisor boards](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/littlewood-zeckendorf-divisor-board-and-sandwich-rank.md) distinguish full exponent depth; the [joint Smith transport](https://github.com/eliottcassidy2000/math/commit/88da33f4e3fc79ff1374736cbf799e5aee211cdb) motivates rank of the actual simultaneous coefficient bank rather than separate counts; the [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) is analogous to using a finite coefficient detector that annihilates actual boundaries, rather than inferring cohomology from a dimension alone. No categorical local Langlands equivalence/disproof, arbitrary GLn result, or independent Lean build claimed.
