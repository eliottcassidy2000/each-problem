# Complete tame totally ramified odd local decision for equivariant physical rank two

This extends [the positive odd inert theorem](https://github.com/eliottcassidy2000/each-problem/commit/f099cab6776d92e0fbc1f35231e6a5148cfb8365) and [the tame near-zero ramified criterion/obstruction](https://github.com/eliottcassidy2000/each-problem/commit/3a3e4bbb3d7bd46da60c6a53cf9e1939e93bb440). It gives a finite local yes/no test for **every tame totally ramified cyclic cubic K/E with residue characteristic p≠2,3**, and every actual equivariant physical rank-two chart V,D invertible. It does not assume balance or full-spark reduction. A yes branch produces a smooth local parent point, a no branch excludes every local projective point. No global point or quintic descent follows.

Let E be p-adic, K=E(ϖ) tame cyclic cubic with ϖ³ a uniformizer times unit and σϖ=ωϖ, ω primitive cube root in E. Write k for the residue field (same for K and E), v normalized on E so vϖ=1/3. The parent is
```
F(x,z)=N(x)+Tr(xq)+κ[Tr(zBq)+2N(z)],
q=D⁻¹(z²), κ=2/Δ, Δ=det V.
```
Here V equivariant, D half-diagonal map and B opposite-entry unsigned cofactor map of V^T O(q)V. The actual gauge V'=RVS with conjugate row/column factors r_i,s_i has q'_i=q_i/(r_jr_k), z'=s z, x'=x/r and κ'=κ/(N(r)N(s)), so F'=F/N(r). In particular multiply by a suitable native row factor to make all entries V integral and at least one unit entry. Every row/column then has a unit by equivariance. Because residue conjugation is trivial, Vbar is an ordinary circulant over k.

## 1. Determinant cancellation is always positive

If Δ nonunit, rank Vbar either one or two. The factorization of unsigned complementary minors via a rank-two binary row/column factorization, proved in the odd inert theorem, gives det Bbar =4 det R det C. Here complementary binary products form a basis unless two row or column directions proportional. Rank B=2 implies one such proportional pair if rank Vbar=2, impossible for rank-two circulant: cyclic permutation of indices propagates proportionality to all three rows or columns. Thus Vbar has rank one, all entries nonzero.

As p≠3, a rank-one circulant has only one nonzero Fourier eigenvalue. Using native row factors σ^i(ϖ^j) and reciprocal column factors σ^i(ϖ^−j), multiply its offsets by the corresponding residue powers of ω and rotate that eigenvalue to constant mode. These gauges preserve entry valuations and determinant valuation. Scale by a scalar unit to obtain Vbar=J. Choose q=1/3 in O_K; then Tr q=1, Dq≡1, so Hensel at odd p gives z≡1 with z²=Dq, and Bq≡2. Thus the c numerator has residue8 and c/(16/Δ)≡1.

Because rank B=2, choose nonzero native k0∈ker B. The diagonal of V^T O(k0)V is a native vector w≠0 and N(w)=2Δ² N(k0). The explicit element
```
μ = −2 w/(Δ k0)
```
has N(μ)=−16/Δ (no local norm-solvability hypothesis needed). Set x=μ y with y∈E scalar and divide F(x,z) by 16/Δ. The norm term is −y³ and constant ≡1. Since vμ=−vΔ/3 and q integral, the trace coefficient has strictly positive normalized valuation at least 2vΔ/3. Thus reduction is 1−y³, with simple root y=1 because p≠3. Scalar Hensel gives a smooth parent point. This uses the actual rankdrop kernel to supply the norm scale, rather than incorrectly assuming every ramified norm residue is arbitrary.

## 2. Unit Δ but singular D in residue is always positive

Assume Δ unit. Write the first row of Vbar as (A,B0,C) (the letter B0 denotes a residue entry, not the matrix B). Since det B=Δ perm V−4 det D, if det D nonunit then perm Vbar=0. For a circulant
```
det Vbar=A³+B0³+C³−3AB0C,
perm Vbar=A³+B0³+C³+3AB0C.
```
Hence Δbar=−6AB0C≠0, so all three entries nonzero. Dbar is the column-product scaling of the transpose of the entrywise reciprocal matrix; if Dbar were rank one, its entrywise reciprocal would also rank one, forcing Vbar rank one, contradiction. Thus Dbar rank two, with exactly one zero Fourier eigenvalue because μ3⊂k and p≠3.

Use the same native phase gauge (row ϖ^j, column inverse) to rotate that zero eigenvalue to constant mode. In D, the complementary-row factors and squared column factors multiply entry (j,i) by ω^(j−i), hence this gauge rotates D's Fourier modes, not merely V's. Now its constant eigenvalue d0=AB0+B0C+CA=0. The constant eigenvalue of Bbar is A²+B0²+C²+AB0+B0C+CA=(A+B0+C)²≠0, as Vbar invertible.

Take z=1. Its target z² is constant mode in residue, outside the image of Dbar, so q=D⁻¹1 is not integral. For a nonzero native x∈K of valuation n/3 its leading split residue vector after dividing by ϖ^n is a scalar times (1,ω^n,ω^(2n)); this follows from trivial residue conjugation and σϖ=ωϖ. Since Dq integral and vq<0, the leading vector of q is in the kernel of Dbar, thus constant mode. Therefore vq is an integer and after scaling by a common uniformizer power its residue is a nonzero scalar. Bq has the same valuation and nonzero constant-mode leading residue. The constant c=κ(Tr(Bq)+2) has valuation vq (because Tr of that leading vector multiplies by 3, a unit) and q has valuation vq as well. Multiply F(x,1) by π^(−vq) and restrict x to an integral scalar y∈E. Its reduction is a nonzero linear trace equation in y: the norm term disappears and the trace coefficient is 3 times the scalar leading q. A simple scalar root lifts. Thus singular D residue in the unit-Δ case is always positive.

## 3. Both Δ and D units: exact three-phase residue test

Keep the normalized circulant residue matrix, not necessarily balanced. Let d_n,b_n denote the Fourier eigenvalues of Dbar,Bbar on (1,ω^n,ω^(2n)), n∈Z/3, and δ=Δbar. These d_n are all nonzero. Explicitly the first row of Dbar is (B0C,AB0,AC), and that of Bbar is (A²+B0C,C²+AB0,B0²+AC) with the stated map orientation; alternatively compute eigenvalues directly on the named vectors to avoid any indexing convention.

For each n=0,1,2 form the univariate residue cubic
```
f_n(Y)=Y³+(3/d_(2n))Y+(2/δ)[3 b_(2n)/d_(2n)+2].
```
The test is **local yes iff at least one f_n has a k-root**, otherwise local no. It is finite, with at most 3|k| root evaluations.

Proof: for any nonzero z with v z=n/3 modulo Z, its leading split vector has phase n as above, hence z² phase 2n. D integral and invertible modπ gives vq=2vz and q/z² has leading common residue 1/d_(2n) in K. Bq/z² likewise has residue b_(2n)/d_(2n), possibly zero. Since N(z)/z³≡1 and residue conjugations trivial after the phase normalization, the constant c(z)/N(z) reduces to (2/δ)[3 b_(2n)/d_(2n)+2]. If vx=vz, λ=overline{x/z} gives N(x)/N(z)≡λ³ and Tr(xq)/N(z)≡3λ/d_(2n), so F/N(z) reduces to f_n(λ).

If a residue f_n has root, it has a **simple root** in k: a triple root of this depressed cubic in characteristic not two or three would have to be at zero with zero linear coefficient, impossible. A rational double root has a distinct rational simple third root. In particular if the constant vanishes, zero is simple. Choose z=ϖ^n and x=Yz with Y∈E scalar. The E-polynomial F(Yz,z)/N(z) is integral by the just computed graded valuations, and reduction exactly f_n. Hensel at its simple root gives a smooth local point.

Conversely if all three f_n are root-free, their constants are nonzero. For any z≠0 we then have v(c(z))=3v z and vq=2v z. If vx<vz the norm term of F has unique least valuation; if vx>vz the constant has unique least valuation. So any local point would force vx=vz and a residue root in one of the three f_n, contradiction. If z=0 the norm equation forces x=0, not a projective point. This proves necessity too.

The prior positive-valuation t example reduces to (A,B0,C)=(0,1,1), so d_n=1, δ=2, b0=3, b1=b2=0. Its three residue cubics are precisely Y³+3Y+11 and Y³+3Y+2 twice, recovering the earlier obstruction at 31.

## Summary of local decision

Normalize min entry valuation to zero using a native gauge. For tame totally ramified cubic and odd p≠3:
- Nonunit Δ: **always yes**, adapted unit-square z and explicit native norm scale from ker B.
- Unit Δ, nonunit det D: **always yes**, phase rotation and scalar linear lift.
- Unit Δ and unit det D: exact three-phase finite residue-root test; **yes** gives a smooth scalar lift and **no** proves no local point.

This classification uses actual norm and trace coordinate charts throughout. It complements complete local solubility for every unramified inert cubic extension and demonstrates why ramified arithmetic needs an actual test. Remaining cases are tame ramification at p=2 (where the unsigned cofactor factorization degenerates), wild ramification at p=3, split/nonfield cubic étale algebras, global marked-field point generation, and descent. None of these finite local tests asserts an everywhere-local-to-global theorem for the full projective parent.
