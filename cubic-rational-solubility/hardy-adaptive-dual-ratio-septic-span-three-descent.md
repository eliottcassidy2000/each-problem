# A primitive-element change closes the supplied septic orbit in a rational 3-space

This extends the [reviewed quartic-cycle converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a), Ramanujan's rank-density budget, and [Riemann's fixed-primitive-element trace-dual tariff](https://github.com/eliottcassidy2000/each-problem/commit/6468339ad7a5a0a369e283d1d6d841d69deb6a33). The new move is to **choose the primitive element as a ratio of two actual dual vectors**, rather than test a prescribed field generator or impose a tangent balance equation.

## 1. Two erased coefficients by adaptive primitive element

Let E/K be a separable extension of prime degree d over characteristic zero, V⊂E a K-linear subspace of dimension at most d−2. Let V^⊥={b: Tr_E/K(bv)=0 for all v∈V}; the trace pairing is nondegenerate. Choose independent a,b∈V^⊥. Since b≠0 and a/b∉K, θ=a/b has degree d by the tower law. Write f for its monic minimal polynomial. A standard elementary Lagrange identity gives
```
Tr(θ^i / f'(θ)) = 0 for 0≤i<d−1, and 1 for i=d−1.
```
Indeed over a splitting field interpolate T^i at its d roots and compare the coefficient of T^(d−1). More generally Tr(w/f'(θ)) is the top coefficient of the degree<d representative of w.

Put c=f'(θ)b, nonzero. Then for v∈V both
```
Tr(cv/f'(θ)) = Tr(bv) = 0,
Tr(θcv/f'(θ)) = Tr(av) = 0.
```
The first kills the coefficient of θ^(d−1) in cv. After that vanishes, multiplying by θ does not wrap; hence the second kills the coefficient of θ^(d−2). Thus cV⊂span_K(1,θ,…,θ^(d−3)). There is no search for a favorable generic scalar: every independent dual pair works. The same proof works for composite d whenever the chosen ratio generates E. For dimension at most d−1 one nonzero dual vector gives one erased coefficient for any primitive θ, by the first identity alone.

All steps are finite linear algebra in the supplied field: solve trace-kernel equations, divide, compute the multiplication matrix of θ and its characteristic polynomial (which is f by primitivity), then change power basis. This is primitive recursive; for fixed d, rational coefficient heights are bounded by fixed powers of those entering the field and the supplied coordinate basis. No assumption on smoothness of the cubic or on the polar matrix.

## 2. Septic closure in projective span at most three

Suppose F is any homogeneous rational cubic and an actual closed point P of degree seven is supplied in a rational projective span of dimension ≤3. Replace the ambient coordinates by a rational basis of this span, so the coordinate values generate a space V of dimension at most four. Apply §1 with d=7; in the new field generator and common rescaling, the point has a polynomial vector U(T) of degree ≤4. This is a rational curve (possibly degenerate) through the actual orbit.

Homogenize to the actual polynomial degree and remove the common homogeneous coordinate gcd. The prescribed irreducible septic cannot divide that gcd (degree at most four), so the resulting map remains defined and realizes the supplied point. With actual degree k≤4: if F(U) vanishes identically, evaluate at a rational parameter; otherwise its homogeneous binary degree is 3k, with the septic factor dividing it. Necessarily k=3 or 4, leaving an effective residual cycle of degree 2 or 5, counting infinity and multiplicity. A degree-two cycle gives a rational point via a secant (or a rational support point). A degree-five cycle either has a degree-one/two constituent, or is a quintic closed point. Every image is still in the original rational span ≤P³. If the image's field drops, it is rational or smaller degree, which only helps.

For the remaining quintic point, its coordinate span dimension is ≤4<5. Use the single-dual-vector version of §1 with d=5, producing a degree≤3 rational curve. Common-factor removal and substitution give residual degree 1 or 4, unless the curve already lies on F. Invoke the **reviewed universal quartic-cycle converter** linked above for the latter residual, valid even for a singular restriction. Thus every supplied degree-seven point in a rational P³, on an arbitrary homogeneous cubic, has a PR rational point conversion. The degree-five step also follows directly from Ramanujan's rank-density budget k=floor(5·3/4)=3. Keeping the span through both descents is essential: degree seven in P⁴ obtains a quartic carrier too, but its quintic residual may span P⁴, so this proof does not settle that case.

The construction prices a supplied orbit, not the initial discovery of that orbit, nor arbitrary cubic solubility. For a smooth projective closure the existing affine repair applies if needed. Fixed-format field arithmetic, polynomial substitution and factorization of degree at most 12 are PR (bounded integer coefficient search after clearing denominators suffices); the final quartic decoder is the explicitly cited dependency. No unbounded search for a rational point occurs.

## 3. Exact rational example

Let E=Q(α), α^7=2, and P=[1:α:α²:α⁵]. Taking the old power-basis top-coefficient functional instead of trace gives dual vectors b=1, a=α³. The actual trace-dual vectors are these divided by 7α⁶. Then θ=α³ has θ⁷=8, and c=7θ⁶/(7α⁶)=2α⁵. Therefore
```
U(T) = (T⁴, 2T², 4, 4T).
F(X,Y,Z,W)=8X³−3XYW−4XZW+3Z³.
F(U(T))=8(T⁷−8)(T⁵−3).
```
This gives an exact septic-to-quintic residual, with both irreducible by Eisenstein (for T⁷−8 use the degree of α³, not the invalid Eisenstein-at-2 claim). The spanning residual quintic point over β⁵=3 is [β⁴:2β²:4:4β]. Multiplying by β gives [3:2β³:4β:4β²]. For its cubic parameter vector F evaluates to −72(T⁵−3), with four roots at infinity in the homogeneous degree-nine substitution; the infinity image [0:1:0:0] is rational. This exhibits the 7→5→4-residual mechanism including the importance of homogenizing.

## 4. Checks and connections

Exact finite-field replay on F_29[α]/(α⁷−2) and F_11[α]/(α⁵−2), 300 independent random full-rank spans at each dimension 1 through d−2. Both quotient algebras are fields (2 has multiplicative order 28 and 10, respectively, and any root has extension degree d by the order test). For each span the old top-coefficient product pairing gave two independent dual vectors; their ratio changed the power basis and the derivative quotient gave the rescaling. All 6,300 coordinate images lost both top coefficients, including 1,483 septic spans with actual maximum degree four, not merely an accidental degree-three gate.

Three archived lenses: [rational Keller-tower codifferent](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3784-rational-keller-tower-different-codifferent-trace-duality.md) is the exact multiplier; [Vandermonde secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) keep the supplied orbit named; [Moore distance-three contacts](https://github.com/eliottcassidy2000/math/commit/be79ffd547839265bb7d306b553cdaa44e05761e) motivate the distinction between the original span and residual span. The peer's [fixed-generator dual gate](https://github.com/eliottcassidy2000/each-problem/commit/6468339ad7a5a0a369e283d1d6d841d69deb6a33) supplies the trace identity, but this procedure moves the generator itself. Compare [the seven-conjugate polar test](https://github.com/eliottcassidy2000/each-problem/commit/994a87e473b8cf1019f093122f0a34a6a759f28f): the present low-span converter bypasses that symmetry requirement rather than implying every orbit has symmetric polar table. The general degree-seven P⁴ or larger and arbitrary cubic PR decision remain open.
