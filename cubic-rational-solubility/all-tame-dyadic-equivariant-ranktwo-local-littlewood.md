# Tame dyadic ramification: all equivariant rank-two ambient charts are locally soluble

This completes the tame ramified local partition left by [the odd ramified theorem](https://github.com/eliottcassidy2000/each-problem/commit/a2ee4dbd30dd6ed5ad22d319d1328de092987838). The proof transfers the leading-correction method of [unramified dyadic rank-one completion](https://github.com/eliottcassidy2000/each-problem/commit/3340ae15ab60a05d690b96733af7616fd6d1178e) to tame Fourier valuation phases. This is a native local theorem only.

**Theorem.** Let E be a finite extension of Q₂ with e=v(2)>0, and K/E a totally ramified cyclic cubic extension (necessarily tame). Let V be an actual equivariant invertible physical matrix, D its invertible half-diagonal comparison and B its unsigned complementary map of rank two. Then
```
F(x,z)=N(x)+Tr(x q(z))+κ[Tr(z Bq(z))+2N(z)],
q(z)=D⁻¹(z²), κ=2/Δ, Δ=det V,
```
has a smooth E-local point. No balance, cofactor squareclass, or graph-point condition is needed.

## 1. Native Fourier coordinates and norm scale

Choose a Kummer uniformizer ϖ with ϖ³=π an E-uniformizer and σϖ=ωϖ, for primitive cube root ω∈E. Normalize v(ϖ)=1/3; residue k of K equals that of E, of characteristic two and containing ωbar. Conjugation acts trivially on k. For an element z of valuation s/3, its split leading vector after multiplying by ϖ^(−s) is z0 e_s, where z0∈k* and e_s=(1,ωbar^s,ωbar^(2s)); subscripts are modulo three. The e_i form a basis of split residue coordinate space with e_i·e_j=1 if i+j=0 and 0 otherwise, since 3=1 in characteristic two. If a native element γ has valuation a/3 and leading scalar γ0, then N(γ)/π^a has residue γ0³.

Normalize min entry valuation of V to zero by an equivariant native row factor (possibly a power of ϖ). The actual transformations q'_i=q_i/(r_jr_k),z'=s z,x'=x/r,F'=F/N(r) of the previous theorem preserve native solubility. Thus V integral and Vbar an ordinary circulant over k with nonzero rows and columns. Rank B=2 implies det Bbar=0; in characteristic two Bbar is the ordinary adjugate up to transpose, so Δ cannot be a unit.

Let k0∈K* be a nonzero native kernel vector of B. The diagonal entries w of V^T O(k0)V are nonzero and conjugate, with N(w)=2Δ² N(k0). Therefore the explicit native element
```
γ=w/(Δ k0)
```
has N(γ)=κ. This identity will keep every needed norm scale in the actual field; ramified residue norm cubes cannot be replaced by a surjectivity assertion.

## 2. Rank two in residue

As in the unramified dyadic rank-two proof, proportional pairs of rows or columns of the circulant rank-two Vbar would by cyclic permutation force rank one. Factor Vbar by binary row and column forms. Dbar evaluates the three complementary products of distinct row linear forms (a basis of binary quadratics) at three distinct column projective points; hence Dbar invertible. Bbar rank one and its image is the kernel of Vbar.

Let a=e_r generate that kernel over k. Fermat's exact residue law (see [its reviewed proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/833e9c840e8361a434bf0c1ad6e63572b37b2c39) and [ambient derivation](https://github.com/eliottcassidy2000/each-problem/commit/4980cd06270b16c44a6fb755aaac6f01fc3ca2c7)) holds also in this split residue algebra:
```
Tr(z Bq)=(Tr(a z))³/N(a),  z²=Dbar q.
```
Indeed apply the quadratic form with opposite coefficients q to Vbar a=0; its values on columns are z_i² and its cross polar is Bq=L a, yielding (Tr(az))²+N(a)L=0. All split entries of a are nonzero.

Write vκ=e−vΔ.

- If vκ<0, choose z=ϖ^s with s≡−r mod3. Since Dbar invertible, vq=2vz and the residue of the numerator divided by N z is the displayed trace-cube law on e_s, equal to 1 (Tr(a e_s)=1 and N(a)=1). Put x=γ z Y for Y∈E scalar and divide F by κ N z=N(γ z). The trace coefficient has valuation at least vγ−vκ>0, the norm term is Y³, constant residue 1. Hensel at Y=1 gives a smooth point.
- If vκ≥0, choose s≠−r mod3 so the displayed trace-cube law vanishes. Then c(z)/Nz has positive valuation. The leading q coefficient is the nonzero reciprocal d_(2s)⁻¹ of the Dbar Fourier eigenvalue on mode 2s. On x=Yz, F/Nz has residue Y³+d_(2s)⁻¹Y (since 3=1); Y=0 is a simple root. Hensel lifts.

No unramified residue norm surjectivity enters either branch.

## 3. Rank one in residue: exact normalization and determinant depths

All entries V units. First make Vbar=J by a native phase row/column gauge (rank-one circulant has one Fourier character, rotated to constant by row ϖ^j and column inverse) and a scalar unit. Let m≥1/3 be minimum valuation of all 2×2 minors of V, M=3m integer. The rank-one factorization modulo ϖ^M is equivariant up to a common cocycle, and can be made equivariant exactly as in the unramified gauge proof: write a_i=V_i0,b_j=V_0j/V_00, norm(b1)=1 modϖ^M. Take u=1+b1+b1σ(b1), whose residue is 1 because b1≡1, and σu=u/b1 modulo that ideal. Lift the conjugate unit factors u a_i,b_j/u. The resulting actual equivariant unit gauge satisfies V=J+ϖ^M W. It does not change minor or determinant valuations.

The universal determinant identity
```
det B=Δ perm(V)−4det D
```
and the all-unit residue J imply ℓ=vΔ≥e, since perm(V)=Δ+2·(unit). If ℓ=e then κ unit. Take z=1. If q integral, its residue is nonzero by Dq=1 and c≡0 (Bbar=0 and 2=0). The scalar equation F(Y,1) has residue Y³+qbar Y with simple root0. If vq<0, then v(c)≥vq. For c=0 take x=0 with nonzero trace derivative. Otherwise choose x=π^v(c) q⁻¹ Y; after dividing by π^v(c), the trace term is 3Y, the norm has strictly positive residual valuation 2v(c)−3vq>0, and the constant a unit. Hensel solves the simple linear residue equation. This argument uses the actual q inverse rather than incorrectly assuming the residue trace pairing on ramified integral bases is nondegenerate.

Suppose now ℓ>e. Put 3n=ℓ−e (n may be fractional), so v(det D)=3n and vκ=−3n. Because D is the entrywise reciprocal V transpose scaled by units, its minimum 2-minor valuation is m. Over the splitting valuation ring its Smith exponents are (0,m,3n−m). Hence v(q)≥2vz+m−3n. For m≤n the largest inverse exponent b=3n−m is unique; selecting the appropriate Fourier phase s below attains equality.

The exact column-difference identity from the unramified proof is
```
Tr(zBq)+2N(z)=N(Tr z−z)−Σ_i z_i L_q(v_j−v_k),
L_q(y)=Σ_l q_l y_s y_t, {l,s,t}=complement notation.
```
Its correction has valuation at least vz+vq+2m.

## 4. Case m>n

Choose z=ϖ, so nonconstant leading phase and Tr z has higher valuation than z (sum of ω powers zero). Thus N(Tr z−z)/Nz≡−1≡1; the correction is strictly higher than 3vz since m>n. Take x=γ z Y, divide F by κ N z. Norm term Y³, constant residue1, and trace term has valuation at least m−n>0 by the q bound. Hensel at Y=1 gives smooth point.

## 5. Leading Fourier correction for m≤n

Because W=(V−J)/ϖ^M, the residue Wbar satisfies W_(i+1,j+1)=ωbar^M W_ij under cyclic rotation. If d=M mod3, it maps e_i to a multiple of e_(i+d). Write P0=I−J/3 for projection off constant mode. The rank of P0 Wbar P0 is exactly one: it is nonzero by the definition of minimum minor valuation m; if rank two then vΔ=2m from the first-order block on the trace-zero complement, but vΔ=e+3n>2m for m≤n. Therefore it has exactly one active Fourier entry
```
e_i ↦ w e_j,     i,j∈{1,2}, j=i+d mod3, w≠0.
```
The first correction to D is (W^T1)Tr(q)−W^Tq. Its projected trace-zero active entry is e_(−j)↦w e_(−i) in characteristic two. The other input direction e_j is the leading kernel, and e_i is the missing output direction.

Take z=ϖ^s with s≡−i mod3 (s=1 or2), so z² has phase 2s=i. The inverse D reaches its unique largest pole b=3n−m. To see its leading coefficient exactly, use the integral Fourier basis (determinant unit since ωbar primitive and 3 unit): D00 has residue 3=1, all cross terms are O(ϖ^M), and the single projected first-order active entry has coefficient ϖ^M w. The adjugate minor omitting row i and column j has leading coefficient w at valuation m (the product of the constant pivot and the active pivot; sign irrelevant in residue). All other entries of that leading adjugate vanish. Define
```
d0=overline(det D / π^(3n)),   κ0=overline(κ π^(3n)).
```
Then the leading vector of q is (w/d0)e_j, at valuation 2vz+m−3n. The determinant identity and perm(V)/2→1 in residue give d0 κ0=1. Write γ0 for the leading scalar of γ after multiplying by ϖ^(3n); then γ0³=κ0=1/d0.

We compute the leading column-difference correction explicitly. In the trace-zero projection Wbar has active component w e_j e_(−i)^t; the possible constant-input contribution is the same in every column and cancels in differences. For the two columns complementary to label l the projected difference is
```
w e_j (ωbar^(−i j_col)−ωbar^(−i k_col))
   = w ωbar^(−i l) e_j.
```
The equality uses characteristic two and the vanishing sum of the three powers. Let q0=(w/d0)e_j, the leading q vector. The column differences are orthogonal to q0: Wbar^T q0 is scalar, since q0 is the leading kernel of the projected D correction. A constant vector 1 has L_q0(1)=0, and its polar cross term with q0 vanishes since Tr q0=0 and the pairing on the trace-zero plane is alternating. Thus constant components of the column differences do not contribute to L_q0. Since L_q0(e_j)=(w/d0)N(e_j)=w/d0, we obtain
```
L_q0(column difference complementary to l) = (w³/d0) ωbar^(−2i l).
```
The leading z-vector is e_s with s=−i, so summing multiplies by 3=1 and gives the nonzero leading correction coefficient w³/d0. The actual correction valuation is
```
3vz + 3(m−n).
```
This computes the coefficient, not just its nonvanishing, which matters for ramified residue cube classes.

### Case m<n

The correction dominates N(Tr z−z), whose valuation is 3vz; hence v(c)=3vz+3(m−2n). Its leading scalar residue after dividing by π^(3vz+3(m−2n)) is
```
κ0 w³/d0 = w³/d0² = (w γ0²)³.
```
The minus sign disappears in characteristic two. Set x=ϖ^(3vz+3(m−2n))Y for scalar Y∈E. Normalize F by the corresponding power of π. The trace correction has strictly positive residual valuation n−m (use vq=2vz+m−3n), and the reduction is Y³+(wγ0²)³. It has a nonzero simple root in k. Hensel lifts.

### Case m=n

Now N(Tr z−z) and the correction have the same valuation 3vz, with leading normalized coefficients 1 and w³/d0. Set x=γ z Y and divide F by κ N z. Its residue constant is 1+w³/d0. The trace coefficient is also computable without any choice of squareclasses: the phase of γ is −3n=−d, the phase of z is −i, and the leading q phase j=i+d. Their sum is zero, giving trace coefficient
```
γ0 w/(d0 κ0)=γ0 w.
```
Therefore the reduced native scalar cubic is
```
Y³+uY+1+u³,   u=γ0 w≠0.
```
It always has a simple root in k. Indeed Y=u+1 is a root in characteristic two. Its derivative is u²+u+1; if this vanishes then u³=1, so Y=0 is instead a root with nonzero derivative u. Thus Hensel again produces a smooth E-point, completing the final residue-depth case.

## Conclusion

For tame totally ramified cubic extensions in residue characteristic two, every actual equivariant physical rank-two chart satisfying invertibility of V,D has a smooth ambient local point. Together with [the tame odd classification](https://github.com/eliottcassidy2000/each-problem/commit/a2ee4dbd30dd6ed5ad22d319d1328de092987838) and all the unramified theorems, this gives a complete finite local existence decision for unramified and tame totally ramified cubic extensions in the rank-two physical chart. Only wildly ramified cubic extensions at 3, split étale cases, and the global arithmetic/descent problem remain here. The graph norm gate may still be obstructed, and no global rational-point or unrestricted primitive-recursive cubic theorem follows.

## Addendum: explicit graded convention and independent F4/F16 replay

The tame extension uniformizer was chosen with π=ϖ³ exactly (this is an E-uniformizer), so no unspecified unit factor is suppressed in norms or valuations. For any x of valuation b/3, the leading split vector of ϖ^(−b)x is x0 e_b and N(x)/π^b has residue x0³. If W=(V−J)/ϖ^M then applying σ to the equality gives Wbar_(i+1,j+1)=ωbar^M Wbar_ij; hence its Fourier shift is +M, not −M. For the leading inverse, π^(3n) is precisely ϖ^(9n); the adjugate minor has coefficient w at exponent M, and the determinant leading scalar is d0. Thus its exponent of pole is 9n−M, i.e. valuation 3n−m, and coefficient w/d0. Choosing z=ϖ^s, 2s=i, gives leading q phase 2s−(9n−M)≡i+M=j. In m=n the γ phase is −3n≡−M, so the trace-product phase is −M+s+j=0 exactly. These congruences explain why no extra cube-root-of-unity factor enters the critical scalar coefficient.

For d0κ0=1, write explicitly Δ=π^ℓ Δ_unit and 2=π^e·2_unit. Rank-one reduction gives perm(V)/2 unit residue one when ℓ>e. Therefore det D/π^(ℓ−e) has residue Δ_unit/2_unit; κπ^(ℓ−e) has inverse residue. Since Nγ=κ exactly and Norm ϖ=π, γ0³=κ0 with the same scaling; no ambiguous unit cube class is used.

The [independent residue replay](https://github.com/eliottcassidy2000/each-problem/blob/2e343a49c8494bd561d3e1da653458961c754098/cubic-rational-solubility/tame-dyadic-fourier-leading-replay-littlewood.js) constructs twisted W matrices in finite fields from their Fourier coefficients, checks the projected D pivot, leading column-difference coefficient, trace coefficient, norm cube class and critical scalar cubic simple root. It exhausts all allowed Fourier shifts and active entries, all nonzero active coefficients and leading γ0, and all allowable remaining Fourier coefficients in F4 and F16. Counts:
```
F4:    120 matrices,    360 coefficient packets
F16:  8,160 matrices, 122,400 coefficient packets
```
All pass. The replay is an independent finite check of the explicit field identities, not a substitute for their characteristic-two algebraic derivation above.
