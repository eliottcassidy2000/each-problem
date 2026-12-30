# Tame ramified rank-two chart: exact residue criterion and an ordinary fifteen-node ambient obstruction

This delimits the [all-unramified-cubic ambient local theorem](https://github.com/eliottcassidy2000/each-problem/commit/20a91051ae1a367d67b9c87c0dd6e23b43acb471). The unramified hypothesis cannot be removed without additional arithmetic tests. The example is an actual balanced equivariant ordinary fifteen-node chart over a number field, but its three marked axes form a separate orbit; **not** a counterexample on the fully transitive Singer locus.

## 1. Residue criterion near t=0 at a tame totally ramified place

Let K/E be a totally ramified cyclic cubic extension of p-adic fields with residue characteristic not 2 or 3. Let the residue field be k. A Kummer generator ϖ can be chosen with ϖ³ a uniformizer of E times a unit and σϖ=ωϖ for a primitive cube root ω∈E (the tame cyclic cubic condition). Normalize v on E to integers, extended to K with vϖ=1/3. Assume t∈K has positive valuation. Let V diagonal t_i and offdiagonal ones; Δ=det V=e3−e1+2 is a unit with residue 2. The diagonal comparison is the native E-linear map q↦(1−t)q+t Tr q.

For any nonzero z∈K solve z²=(1−t)q+tTr q. The first summand has valuation v(q), the second higher valuation (vTr q≥vq), so v(q)=2vz and
```
v(q−z²)>2vz.
```
The unsigned complementary B has all entries ≡1 in K residue, hence Bq equals Tr q plus terms of valuation >2vz. The parent is
```
F(x,z)=N(x)+Tr(xq(z))+κ[Tr(z Bq(z))+2N(z)],
κ=2/Δ≡1.
```
In particular
```
Tr(z Bq(z)) = Tr(z)Tr(q(z)) + terms of valuation >3vz.
```

Write z=ϖ^n u with u unit, n∈Z. Residue action on u is trivial, so σ^i(z)/z≡ω^(in) and N(z)/z³≡1. By q=z² plus higher terms,
```
Tr(z)/z ≡ 3 and Tr(q)/z² ≡ 3  if n≡0 mod3,
Tr(z)/z ≡ 0 and Tr(q)/z² ≡ 0  otherwise.
```
Therefore the constant c(z)=κ[Tr(z Bq)+2N(z)] satisfies
```
c(z)/N(z) ≡ 11 if v(z)∈Z,
c(z)/N(z) ≡ 2  if v(z)∉Z.
```
Suppose the residue characteristic does not divide 11 (the positive criterion below still gives a sufficient condition otherwise). Then c(z) has valuation exactly 3vz. If F(x,z)=0 and z≠0, valuation comparison forces vx=vz: if vx<vz the norm term has valuation 3vx smaller than both other terms; if vx>vz the constant has valuation 3vz smaller than both. This also excludes x=0. At z=0 the norm equation forces x=0, so no projective point arises.

For vx=vz, put λ=overline{x/z}∈k*. The preceding valuation, residue and trace identities give
```
N(x)/N(z) ≡ λ³,   Tr(xq(z))/N(z) ≡ 3λ.
```
Indeed xq/z³≡λ, its conjugate residues agree, and z³/N(z)≡1. Thus any local projective point forces a root in k of one of
```
f_integer(Y)=Y³+3Y+11,
f_fractional(Y)=Y³+3Y+2.
```
Conversely if either polynomial has a simple root, choose z=1 for the first or z=ϖ for the second and write x=Y z with Y∈E scalar. The polynomial F(Yz,z)/N(z) has integral coefficients by the same valuation calculations and the indicated reduction. Ordinary one-variable Hensel lifts the simple root to an E-point and its scalar derivative is nonzero. The discriminants are respectively −3375 and −216. In particular for residue characteristic outside {2,3,5,11} this is an exact local yes/no criterion on the near-zero tame ramified balanced chart, with a constructive scalar positive branch. Neither implication needs graph solubility or rankdrop; rankdrop will be enforced in the example.

## 2. An actual rank-two ramified example at 31

Take E_v=Q_31, with π=31, and K_v=Q_31(ϖ), ϖ³=π. This extension is cyclic (Q_31 contains primitive cube roots of unity), totally ramified and tame. Let
```
t=ϖ+c0 ϖ².
```
Choose c0∈Z_31 as the Hensel root of the **single explicit equation**
```
π(1+c0³π)^2−4(1+c0³π)−12c0=0.
```
Its reduction has root c0=−1/3 mod31 (namely 10), derivative −12 a unit. The conjugate elementary symmetric functions of t are
```
e1=0, e2=−3c0π, e3=π+c0³π².
```
The rankdrop determinant of B is e3²−4e3+4e2−e1², which vanishes exactly by the Hensel equation. Rank B is exactly two because all its 2x2 minors proved below are nonzero.

The two residue cubics Y³+3Y+2 and Y³+3Y+11 have no root modulo31, by this entire finite check:
```js
for (let c of [2,11]) {
  let roots=Array.from({length:31},(_,x)=>x).filter(x=>(x*x*x+3*x+c)%31===0);
  if (roots.length) throw Error("unexpected root");
}
```
Section 1 proves that the ambient cubic has **no Q_31-point**. This is stronger than failure of a chosen norm-ratio graph or z=1 section.

## 3. Full ordinary physical chart guards

All leading-order statements in this section are over K_v with uniformizer ϖ (orders below refer to powers of ϖ). The t_i are ϖ times distinct nonzero third roots of unity, plus higher-order terms. In particular all entries of V are nonzero; its order-two minors are units, as they are t_i t_j−1 or up to sign t_i−1; and Δ has residue2. The squared comparison D_map is I plus entries of positive order and is invertible.

For B, every entry is a unit. A principal 2-minor has first nonzero term −2t_k of order one, since the diagonal entries are 1+t_j t_k and the complementary offdiagonals 1+t_l. A nonprincipal 2-minor has first nonzero term, up to sign, t_i−t_j−t_k=2t_i because Tr t=0. Thus B is full spark and rank exactly two.

The coefficient matrix D_map is I+diag(t)(J−I), where J is all-ones, so its inverse is I−diag(t)(J−I)+O(ϖ²). The q_i are diagonal plane quadratics in z_i², with coefficient at z_i² equal to 1+O(ϖ²) and each other coefficient −t_i+O(ϖ²). All are nonsingular quadratics. The discriminant factors g_i=(Bq)_i+2z_j z_k have coefficient matrix B D_map⁻¹ with diagonal entries 1+t_i+O(ϖ²), offdiagonal entries 1−t_i+O(ϖ²) (use Tr t=0 in the first-order product). Hence
```
det(matrix(g_i)) = (1+t_i+O(ϖ²))[(1−t_i+O(ϖ²))²−1]
                    = −2t_i+O(ϖ²) ≠0.
```
So all g_i are smooth conics. Their reductions are
```
bar g_i=z_i²+(z_j+z_k)².
```
For any pair bar g_i,bar g_j, their difference is 2z_k(z_j−z_i). The four intersections over the algebraic residue closure are the two on z_k=0 with z_i=±sqrt(−1) z_j and the two on z_j=z_i with z_k=(−1±sqrt(−1)) z_i. Each is transverse: on the first line z_i≠z_j, and on the second z_k≠0; the remaining quadratic has distinct simple roots on each line. None belongs to the third conic: on the first line z_i+z_j is nonzero; on the second its value divided by z_i² is 4±2sqrt(−1), nonzero in residue characteristic31. This proves pairwise transverse and triple-empty intersection in characteristic zero too.

For the no-q-zero-crossing guard, let u_i be the i-th row of V. By the expansion for q, q_i(u_i)=−2t_i+O(ϖ²)≠0. The exact [automatic contact identity](https://github.com/eliottcassidy2000/each-problem/commit/b295686ce929edd44d93a7687df7cd3fc4a45544) gives, modulo q_i,
```
V_ik V_il g_j = (V_ik z_l+V_il z_k)²,
{k,l}=complement of j.
```
If q_i=0 and two distinct g_j vanish, these are two linear contact equations with all coefficients nonzero and one shared coordinate; they force z to be projectively a signed copy of u_i. The diagonal q_i depends only on the squares, so q_i(z) is a nonzero multiple of q_i(u_i), contradiction. Thus all twelve discriminant crossings have all q_i nonzero.

The balanced discriminant identity c(z)²+4N(q)=κ²∏g_i is the actual physical identity from [the rank-two permanental chart](https://github.com/eliottcassidy2000/each-problem/commit/447be2a0c360b23af48cfb80da385f4281c4e811). It follows that there are exactly fifteen ordinary nodes in the parent: three coordinate axes when z=0 (ordinary because q_i nonsingular), and the twelve transverse conic intersections lifted by x_i=−c/(2q_i). For completeness, at a singularity with base z≠0 and some x_i=0, the equations force at least two q_i=0 and c=0, hence both discriminant and its gradient zero; this is excluded by the crossing guard. If all x_i≠0, the critical x equations and F=0 give the displayed lift and the singularity of its critical-value discriminant. The x-Hessian has nonzero determinant 2x1x2x3 there; after locally eliminating x, the residual critical value equals the discriminant times a unit (the other factor c+2x1x2x3 is nonzero), so the transverse plane node gives full ordinary Hessian rank five. There are no other singularities. Thus this is a genuine balanced rank-two ordinary fifteen-node example, not merely a formal norm equation with a missing incidence guard.

## 4. Number-field instance and the boundary

The Hensel root c0 is algebraic over Q (it satisfies the displayed nonzero polynomial with π=31). Choose E=Q(c0,ω) inside Q_31 via that local root and a primitive third root of unity. Its corresponding completion is Q_31 since Q is dense. Put K=E(ϖ), ϖ³=31. The cubic is irreducible over E by its local valuation and cyclic since ω∈E. All parent coefficients descend by literal conjugation equivariance. The preceding local obstruction then gives a number-field cubic F/E of the actual balanced rank-two type with fifteen ordinary geometric nodes and no E-point. The ordinary marked axes are explicitly a separate Galois orbit, and E here is not asserted to be a quintic Singer marked field. Thus this example cannot be used to claim nonsolubility or an obstruction on the full transitive branch without further work.

This makes the local boundary precise: all unramified cubic places of the balanced rank-two chart have an ambient smooth point by the prior theorem; a tame ramified place with t of positive valuation can be decidably yes or no by two residual cubics, and genuinely no examples exist. Other ramified valuations and full physical degree-five arithmetic remain open.
