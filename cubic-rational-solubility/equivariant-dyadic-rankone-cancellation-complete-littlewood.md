# Complete dyadic rank-one cancellation: all unramified inert equivariant rank-two charts have a smooth local ambient point

This closes the last unramified local valuation branch left by [odd determinant cancellation](https://github.com/eliottcassidy2000/each-problem/commit/f099cab6776d92e0fbc1f35231e6a5148cfb8365) and [dyadic rank-two reduction](https://github.com/eliottcassidy2000/each-problem/commit/220e7055f326e1722e96d5cec5fced2f0253288a). It is a native local theorem, not a global rational-point statement.

Let E be any finite extension of Q₂, with uniformizer π and e=v(2), and K/E unramified cyclic cubic. Let V be an actual equivariant invertible 3×3 matrix, B its unsigned complementary map, D its diagonal comparison, with rank B=2 and D invertible. The physical parent is
```
F(x,z)=N(x)+Tr(x q)+κ[Tr(zBq)+2N(z)], q=D⁻¹(z²), κ=2/det V.
```
Normalize minimum valuation of entries of V to zero by the native common scalar gauge. If det V is a unit, or Vbar has rank two, the preceding lemmas supply smooth local points. It remains to treat Vbar rank one. We prove it always has a smooth ambient local point, with no balance, squareclass, or deep congruence hypothesis.

## 1. A universal determinant identity

Write Δ=det V and P=perm V, the ordinary permanent. Then
```
det B = Δ P − 4 det D.
```
Proof: both sides transform by the same factor (products of row and column scalings squared), since B entries use complementary pairs and D entries are complementary column products. For all-unit entries normalize first row and column to ones, writing the lower 2×2 block as [[1+a,1+b],[1+c,1+d]]. Put Δ=ad−bc, S=ad+bc, T=a+d−b−c. Subtract the other two rows from the first row of B, then the other two columns from its first column. The resulting matrix is
```
[[2+S,−2,−2], [−2,2+d,2+c], [−2,2+b,2+a]]
```
up to transpose, with determinant (2+S)Δ+2ST. Directly P=6+2(a+b+c+d)+S, and det D=(1+b)(1+c)ad−(1+a)(1+d)bc=Δ+[ad(b+c)−bc(a+d)]. The identity follows by literal expansion, hence polynomial identity also without units. The orientations of D,B can both be taken transposed without affecting determinants.

## 2. Exact rank-one depth and native equivariant gauge

In the rank-one residue case every entry of V is a unit: each row and column has a unit by cyclic equivariance, so a nonzero rank-one matrix with none of these rows or columns zero has every entry nonzero. Let m≥1 be the minimum valuation of the 2×2 minors of V. Over R=O_K/(π^m), the matrix has a rank-one factorization by units: a_i=V_i0,b_j=V_0j/V_00, and V_ij=a_i b_j by the vanishing minor condition.

This factorization descends equivariantly after a common scalar gauge even modulo π^m. With cyclic generator σ rotating both indices, σ(a_i)=a_(i+1)b_1 and σ(b_j)=b_(j+1)/b_1; consequently b_1σ(b_1)σ²(b_1)=1 in R. Choose w∈R and
```
u=w+b_1 σ(w)+b_1σ(b_1)σ²(w).
```
Then σ(u)=u/b_1. Choose w so u is a unit: in the residue field k3 the resulting polynomial in w is a nonzero polynomial of degree Q²< Q³ (Q=|k|) and so cannot vanish on all k3. Thus a'_i=u a_i and b'_j=b_j/u are equivariant unit vectors modulo π^m. Lift their first entries to units of K and take conjugates as representatives. Row and column scaling by their reciprocals gives V≡J (all ones) modulo π^m in an actual equivariant gauge, without changing m or determinant valuations. The earlier gauge identities q'_i=q_i/(r_jr_k), z'_i=s_i z_i,x'_i=x_i/r_i, F'=F/N(r) guarantee native equivalence and preserve smooth local existence.

Write V=J+π^m W. Define ℓ=vΔ. The permanent P differs from Δ by twice the sum of the three negative-sign permutation products, each a unit congruent to 1. Their sum is a unit in residue characteristic two (three ones). Rank B=2 and the determinant identity give det D=ΔP/4, so:

- If ℓ<e then vP=ℓ and v(det D)=2ℓ−2e<0, impossible for integral D.
- If ℓ=e then κ is a unit. Take z=1. If q integral it is nonzero in residue because Dq=1; c integral and the residue norm-plus-trace theorem applies. If q has negative valuation, c has valuation at least v(q) because κ,B integral and z=1; multiply by π^(−v(q)) to reduce to a nonzero linear trace equation. This gives a smooth local point exactly as the earlier unimodular proof.
- If ℓ>e then vP=e, so v(det D)=ℓ−e. The nonzero kernel k of B gives N(w)=2Δ²N(k) by taking determinant of the nonzero native diagonal matrix V^T O(k)V. Norm valuations are multiples of 3, hence ℓ−e is divisible by 3. Write v(det D)=3n with n>0. Then vκ=−3n.

We now assume the last case.

Because all entries V units, D (up to transpose) is V entrywise reciprocal multiplied by column-product units. A 2-minor of the reciprocal matrix is the corresponding 2-minor of V up to sign divided by its four unit entries. Thus the minimum 2-minor valuation of D is exactly m. Its Smith exponents are consequently (0,m,3n−m). These hold for the native E-linear comparison as well as the split-coordinate matrix: unramified cubic extension gives an integral étale splitting of the native field lattice, so the basis change over O_K has unit determinant. Accordingly for any integral z,
```
v(q(z))≥m−3n.
```
If 3n−m>m, the scaled inverse π^(3n−m)D⁻¹ has residue rank one; its image is a native residue line and its kernel a proper hyperplane. For z residue outside the kernel of its composition with z↦z², equality holds in that bound. The excluded set is a proper k-linear hyperplane after square-rooting the semilinear output coefficient (finite residue field perfect and squaring bijective).

## 3. Column-difference identity

Write V's columns v_j, M=V^T O(q)V, M_jj=2z_j². Since its symmetric zero-diagonal quadratic form is twice the sum of complementary products,
```
Tr(zBq)+2N(z)=N(Tr(z)−z) − Σ_i z_i L_q(v_j−v_k),
L_q(y)=Σ_l q_l y_s y_t, {l,s,t}={1,2,3}.
```
Indeed M_jk=z_j²+z_k²−(v_j−v_k)^T O(q)(v_j−v_k)/2 and the mixed squared terms plus 2N(z) expand as the product of pair sums N(Tr z−z). This identity keeps the factor 2 exact, with no dyadic division in L_q. Because every column difference belongs to π^m, for any integral unit z the correction term has valuation at least v(q)+2m.

## 4. Case m≥n

If m>n, choose z with nonscalar residue in k3. Then Tr(z)−z is a unit (trace scalar, z nonscalar), and the correction has valuation at least 3(m−n)>0. The c numerator is a unit, v(c)=−3n. Scale x=π^(−n)y and divide by π^(−3n). The trace term has valuation at least m−n>0, the constant a unit, and reduction is a prescribed nonzero norm. This gives a smooth residue root and lifts.

If m=n, then the largest inverse exponent 3n−m=2n is unique. Choose z with q of exact valuation −2n using the preceding residue hyperplane test. The correction is integral, so the c numerator is integral. On the same scale x=π^(−n)y the trace coefficient π^(2n)q is integral with nonzero residue and the constant integral. The finite-field norm-plus-trace theorem supplies a smooth residue point. This includes the case of cancellation of the constant; if it vanishes in residue the origin already has a nonzero trace gradient.

## 5. Case m<n: the leading dyadic correction is a nonzero form

Now the inverse largest exponent b=3n−m>m is unique. Let q0∈k3* span the one-dimensional native image of the reduction of π^b D⁻¹. The nonzero leading coefficient of q for a suitable z is a scalar multiple of q0.

We need its elementary position relative to W. On the native coordinate lattice let J=all ones and let P0=I−J/3 project to the trace-zero sublattice. Since
```
D_ji=1+π^m(Σ_(l≠i) W_lj)+π^(2m) W_kj W_lj
```
for the complement k,l of i, its linear first correction applied to y is (W^T 1)Tr(y)−W^T y. A lifted max-pole q'=π^b q satisfies Dq'=π^b z², hence reduction gives Tr(q0)=0. Apply P0 and divide by π^m: because b>m and Tr(q0)=0, we get P0 W^T q0=0 in residue, i.e. W^T q0 is scalar. This holds for the chosen image line independently of z.

For each reduced column difference u_i=Wbar_j−Wbar_k we have q0·u_i=0. Also q0·1=0. On the two-dimensional trace-zero subspace in characteristic two, the split dot pairing is alternating (y·y=(Tr y)²=0) and nondegenerate (orthogonal complement to 1, whose self-pairing is 3=1). Hence the annihilator of nonzero q0 in that subspace is precisely its own line. Therefore
```
u_i=α_i·1+β_i q0
```
over the splitting residue field. Directly L_q0(1)=Tr q0=0, the polar cross value of L_q0 on 1 and q0 is q0·q0=0 (the offdiagonal matrix O(q0) sends 1 to q0 in characteristic two), and L_q0(q0)=3N(q0)=N(q0)≠0. The last nonzero fact uses that q0 is a native nonzero residue field element, so all three conjugates nonzero. Thus
```
L_q0(u_i)=β_i² N(q0).
```
Some β_i≠0: otherwise every column difference of Wbar is a scalar vector, so all first-order cross differences W_ij+W_kl−W_il−W_kj vanish, and each 2×2 minor of V=J+π^mW is divisible by π^(m+1), contrary to the definition of m.

Consequently the linear form
```
zbar ↦ Σ_i zbar_i L_q0(u_i)
```
is nonzero on the native k3-coordinates. Its coefficients are equivariant (q0 is native and the columns transform cyclically), and the finite-field trace pairing is nondegenerate. Choose residue z outside its kernel AND the max-pole squared-linear kernel of section 2. Two proper hyperplanes cannot cover the three-dimensional k-space, even k=F2. Lift to an integral unit z. Then v(q)=m−3n, and the column-difference correction in section 3 has **exact** valuation
```
v(q)+2m = 3(m−n)<0,
```
because its scaled residue is the product of the chosen nonzero inverse amplitude and the nonzero linear form. The N(Tr z−z) term is integral, so it cannot cancel this leading correction. Therefore v(c)=−3n+3(m−n)=3(m−2n).

Scale x=π^(m−2n)y and divide by π^(3(m−2n)). The trace correction now has valuation at least
```
(m−3n)+(m−2n)−3(m−2n)=n−m>0;
```
the constant is a unit. Reduction is a prescribed nonzero norm and has a smooth point. Hensel lifts and undoing the native gauges gives the desired actual E-local ambient point.

## Conclusion and effective boundary

This covers all determinant-cancellation rank-one reductions, including the previously unresolved shallow m≤2e. Combined with odd inert and dyadic rank-two residue cases, **every equivariant physical rank-two chart over an unramified cubic extension of a p-adic field, with invertible V,D, has a smooth native ambient local point**, balanced or not, with no cofactor squareclass premise. The proof selects z by at most two proper residue hyperplane avoidance tests and uses finite residue norm or norm-plus-trace tests, valuation arithmetic, univariate Hensel lifting, and integral Smith/gauge operations; these are explicit finite local procedures at any requested precision.

The graph plane remains potentially locally insoluble at these same places. Ramified cubic places genuinely require further local tests (see the [tame ramified ambient obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3a3e4bbb3d7bd46da60c6a53cf9e1939e93bb440)); unramified local points may occur at adapted z rather than all on the single z=1 slice. Global rational solubility over the marked field, full fifteen-node transitive realization and descent remain separate open steps. No general PR decision theorem is obtained merely from this local theorem.
