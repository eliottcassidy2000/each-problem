# Dyadic equivariant determinant cancellation: rank-two residue and deep rank-one residue solved

Continues [all odd inert rank-two charts](https://github.com/eliottcassidy2000/each-problem/commit/f099cab6776d92e0fbc1f35231e6a5148cfb8365) and [all balanced dyadic charts](https://github.com/eliottcassidy2000/each-problem/commit/76a1211b4eab9c321e39ab4fccf90124b1aa22c7). The results are ambient local, never a global rational-point claim.

Let E be any finite extension of Q₂ with uniformizer π and e=v(2), and K/E unramified cubic. Retain the actual equivariant matrix V, invertible diagonal comparison D, rank-two unsigned complementary map B, parent F=N(x)+Tr(xq(z))+κ[Tr(zBq(z))+2N(z)] and κ=2/det V. Normalize min valuation of entries of V to zero by a common equivariant scalar; use the exact gauge transformations from the preceding odd inert theorem. V,D,B are integral and every row and column of V has some unit entry by cyclic equivariance. If det V is a unit the [integral unimodular theorem](https://github.com/eliottcassidy2000/each-problem/commit/d124f275082cd452c669f561b090e4551d716029) applies. Otherwise Vbar has rank one or two. The rank-two B kernel in K implies N(w)=2(det V)^2 N(k) as before, so e−v(det V) is divisible by three. Thus **vκ is a multiple of three**, even when e is not one.

## 1. Dyadic rank-two matrix reduction

Assume Vbar has rank two over the splitting residue field k3. Factor Vbar_ij=r_i·c_j with nonzero binary row/column vectors. No pair of projective row factors is proportional, because cyclic equivariance would then rotate the corresponding proportional rows to all three and contradict rank two; likewise columns.

The diagonal comparison matrix Dbar has entries Dbar_ji=Vbar_kj Vbar_lj, where {k,l} complements i. Thus it is the evaluation of the three complementary products of distinct binary row linear forms at the three distinct projective column vectors. Those products form a basis of binary quadratics: at the zero of each omitted form only its complementary product survives nonzero. Evaluation on three distinct projective points is invertible, because a nonzero degree-two binary form cannot vanish at all three. Consequently **Dbar is invertible**. This proof holds in characteristic two, and does not require any individual Vbar entry to be nonzero beyond the row/column guard.

In residue characteristic two the unsigned complementary map equals the ordinary cofactor map up to transpose. Since Vbar rank two, Bbar has rank one and is nonzero. It is an equivariant F_Q-linear map k3→k3, so write Bbar(q)=a Tr(bq) with a,b∈k3 nonzero. If vκ≥0, select any integral z with nonzero residue. Then q=D⁻¹(z²) integral with nonzero residue, c integral, and the finite-field norm-plus-trace theorem gives a smooth ambient point as in the unimodular proof.

If vκ<0, choose residue z outside the two kernels
```
Tr(a z)=0,     Tr(b Dbar⁻¹(z²))=0.
```
The first is a nonzero linear form by the trace pairing. The second is the square of a nonzero F_Q-linear form: squaring is additive and semilinear for the Frobenius automorphism; Dbar and the trace pairing are invertible/nondegenerate, and taking a square root in the perfect residue field gives a nonzero linear form. Two proper hyperplanes cannot cover F_Q³ (even F2³ their union has at most six elements). Hence such a nonzero residue z exists, and any integral lift gives integral q with nonzero residue and
```
Tr(zBq)+2N(z) ≡ Tr(a z) Tr(b Dbar⁻¹(z²)) ≠0.
```
The constant c(z) has valuation exactly vκ=−3n, n>0. Set x=π^(−n)y and multiply F by π^(3n); the trace term has coefficient divisible by π^(2n), the constant is a unit. Reduction is a prescribed nonzero norm, with smooth residue point. Lift by a nonzero coordinate derivative.

This handles every dyadic rank-two V reduction, including zero-entry residue banks and unbalanced gauges.

## 2. A deep rank-one reduction

Assume an equivariant unit gauge has V congruent to the all-ones matrix J modulo π^m for some integer m>2e (a sufficient, not necessary, depth condition). Because 3 is a unit, choose q=1/3∈O_K with Tr(q)=1. The diagonal comparison Dq≡1 mod π^m. Hensel's square-root criterion v(Dq−1)>2v(2) gives z∈K with z²=Dq and z≡1 mod π^(m−e). This is a native Hensel operation in the unramified K, and D invertible implies q(z)=q exactly.

Let v_j denote column j of V, M=V^T O(q)V, with diagonal M_jj=2z_j². The opposite entry satisfies
```
M_jk = z_j²+z_k² − (v_j−v_k)^T O(q)(v_j−v_k)/2.
```
Indeed the quadratic difference is M_jj+M_kk−2M_jk. Summing against the corresponding remaining coordinate z_i gives the exact native identity
```
Tr(zBq)+2N(z)
 = N(Tr(z)−z)
   − (1/2)Σ_i z_i (v_j−v_k)^T O(q)(v_j−v_k).
```
The first term is the product (z1+z2)(z1+z3)(z2+z3); its expansion agrees with Σ_i z_i(z_j²+z_k²)+2z1z2z3. Every column difference here has valuation at least m, q integral, z unit, so the correction term has valuation at least 2m−e>3e. On the other hand z≡1 modulo π^(m−e) with m−e>e. Hence Tr(z)−z≡2 modulo π^(m−e) and has valuation exactly e. Its norm has valuation 3e. Therefore
```
v(Tr(zBq)+2N(z))=3e,
v(c)=vκ+3e,
```
which is a multiple of three. Since q integral and has nonzero residue (trace one), if v(c)≥0 the integral norm-plus-trace theorem gives a local point. If v(c)=−3n<0 set x=π^(−n)y and divide as above; the norm equation has nonzero smooth residue root. This completes the deep rank-one case.

## Remaining scope

Dyadic rank-one reduction that cannot be gauged to V≡J modulo π^m with m>2e is not settled by this argument. Ordinary balanced charts have their own complete dyadic proof; unbalanced shallow rank-one charts remain a real next target. The local field extension K/E here is unramified; totally ramified cubic extensions genuinely admit failures of ambient local solubility, as shown in [the tame ramified p31 example](https://github.com/eliottcassidy2000/each-problem/commit/3a3e4bbb3d7bd46da60c6a53cf9e1939e93bb440). None of these native local seed constructions implies a global point or its descent from a marked degree-five field.

## Addendum: Fermat's exact residue law for rank-two Vbar

The two-hyperplane test in §1 is in fact a single hyperplane, as Fermat independently observed. Here is the intrinsic proof. In characteristic two take a native nonzero a∈ker Vbar. Write the quadratic form L_q(y)=Σ q_i y_j y_k. Its values on columns v_j are z_j², while its cross polar on v_j,v_k is (Bq)_i. The alternating matrix Vbar^T O(q)Vbar has kernel containing a; its opposite-entry vector Bq either vanishes or spans its kernel. Hence Bq=L a for some scalar L. Evaluating L_q(Σ a_j v_j)=L_q(0)=0 gives
```
0=Σ a_j² z_j²+Σ a_j a_k (Bq)_i
 =(Tr(a z))²+N(a)L.
```
The three equal products in the last sum give one product in characteristic two. Since a native nonzero, N(a)≠0. Therefore
```
L=(Tr(a z))²/N(a),    Tr(z Bq)=Tr(a z)³/N(a).
```
Thus exactly Q²(Q−1) of the Q³ residue choices z make the c numerator nonzero, where Q is the residue-field size. This gives a sharper one-linear-kernel choice, and independently validates existence in §1. It requires Vbar rank2 and Dbar invertible as already proved there. The completed shallow rank-one argument is in a separate note; no rank-one case is asserted by this addendum.
