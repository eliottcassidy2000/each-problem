# The final cyclic rank-two seed: finite Selmer tower indistinguishability

The last arithmetic step of the cubic proof has a stronger abstraction than a mere failure of the first Selmer test. Consider the first twisted cyclic curve C in Astra §11.4, with J=J(C), λ=ρ−ρ^{-1}; λ²=−3 and cλc=−λ. The final first Selmer group is the one-dimensional marked line <η> over F3. The branch module has no rational invariants, so J(k)[λ]=0. The following shows exactly what arbitrarily many *unmarked or signed* higher descents can fail to distinguish if finiteness of Sha is omitted.

Let R=Z_3[λ], the DVR with uniformizer λ, and let H=Sha(J/k)[3^∞]. The exact isogeny Selmer sequences are

  0 → J(k)/λ^n J(k) → Sel_{λ^n}(J/k) → H[λ^n] → 0.

Here R acts on the completed Mordell–Weil module and on the primary torsion module. The torsion-free Mordell–Weil module has even Z-rank 2a, since Q(λ) acts, and the λ-primary torsion vanishes because any nonzero λ-power torsion would yield a nonzero λ-kernel. Thus the first quotient has dimension a over F3. As Sel_λ has dimension one, a is 0 or 1.

## A precise dichotomy conditional on Cassels–Tate duality modulo divisible part

Use the usual Cassels–Tate theorem that the form on H modulo its maximal divisible subgroup is perfect (nondegenerate), alternating at 3, preserves c, and λ is skew adjoint. We do not assume finiteness of H. The rank-one λ-kernel has a complete module classification here.

If a=1, H[λ]=0, so H=0 because it is λ-primary torsion. Every higher Selmer group is the Mordell–Weil quotient R/(λ^n), with surjective transition Sel_{λ^{n+1}}→Sel_{λ^n}.

If a=0, H[λ] has dimension one. Every finite truncation H[λ^n] has size <=3^n, by induction using multiplication by λ, and is cyclic over R: for a finite module over a DVR, the number of cyclic summands is the dimension of its λ-kernel. If H is bounded exponent it equals a finite cyclic module. The finite-module obstruction in Astra §11.4 excludes this nonzero case under the perfect Cassels–Tate pairing (its maximal divisible subgroup is zero). Indeed even exponent length forced by the alternating perfect pairing, and averaging an eigenvector for c followed by λ^{h−1} gives a nonzero vector in the opposite sign orthogonal to the generator and to λH. Thus H cannot have bounded exponent. In the remaining case every truncation has exact length n (an element of arbitrarily high λ-order generates a cyclic submodule covering each truncation). Their union is a single divisible R-module Frac(R)/R, multiplication by λ from the next truncation is surjective. Every higher Selmer group is again R/(λ^n), now entirely Sha, not Mordell–Weil.

This argument does not prove that the second case occurs for any arithmetic Jacobian; it is the hypothetical alternative when finiteness is not available.

## Even the sign register fails

Use the natural action of c on cohomology with the literal torsion coefficients J[λ^n]. The transition map pr_n:Sel_{λ^{n+1}}→Sel_{λ^n} is induced by λ on coefficients, hence anti-equivariant. For the first Kummer map P↦δ_λ(P), applying c changes it to −δ_λ(cP), and at level n the sign is (-1)^n. Equivalently, regardless of which side of the exact sequence supplies the cyclic Selmer module, c is semilinear on R with λ↦−λ, and compatibility under the transitions fixes the sign on a generator modulo λ at level n: (-1)^(n−1) times the sign of η.

Choose in level n a generator lifting the previous generator and average it to the required c-sign (2 is invertible). Its image is unchanged under averaging because of anti-equivariance. The chosen bases are compatible under projection. Hence in both alternatives the full finite tower carries isomorphic R-module, transition, and c-sign registers, including the marked first class. A lift of η to every higher λ-Selmer group is not a certificate that η is the Kummer of an actual rational point: the divisible Sha alternative has precisely the same liftability.

For n even, λ^n differs from a power of 3 only by a unit, so this also identifies the underlying 3-power Selmer towers. The difference lies in the connecting map to actual rational points, or equivalently the quotient by the divisible subgroup, not in the measured ranks or sign patterns. This gives a concrete warning against trying to extract a PR rational-point bound merely from repeated finite higher descent; it does not prove an impossibility for a different arithmetic construction.

The finiteness input of the cubic decision theorem rules out the hypothetical divisible case and proves existence. A PR witness bound still needs a way to find the actual non-torsion point with bounded height, rather than a higher finite cocycle representing its class.

Source: [Astra cubic surfaces, equations (31)–(39) and §11.4](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex). This uses the classical Cassels–Tate duality on the quotient by the divisible part and its same functorial signs; the finite-module argument is exactly the source's skew-adjoint lemma.
