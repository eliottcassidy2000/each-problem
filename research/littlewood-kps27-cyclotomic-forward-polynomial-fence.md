# KPS S27: all-order cyclotomic nonvanishing beyond fourth roots

Pass 351, manifest index 87/raw ordinal 88. [Archived KPS S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac) tests W(i/2) and asks about higher roots of unity. The [later THM-064](https://github.com/eliottcassidy2000/math/blob/ec3ea87c6f919bde4a3a625d84f65f9bbe4597db/01-canon/theorems/THM-064-W-imaginary-evaluation.md) already reports the nine-site maximizer's nonzero 342. New here: a uniform exclusion for every primitive dyadic root of order at least eight, exact valuations at those roots, and a prime-power extension.

## The correct root-of-unity coordinate

Write F_T(z)=Σπ z^{f(π)}, the forward-edge generating polynomial. Then W_T(r)=(r−1/2)^(n−1)F_T((r+1/2)/(r−1/2)). For z≠1 the inverse r=(z+1)/(2(z−1)). Thus higher roots must be tested in the z coordinate, not by simply rotating r on a radius-half circle. z=−i corresponds to r=i/2.

By [S27's marked forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/8da87e24b9f1eec365f7b1d22c1355668b008e52) and [S28's defect transform](https://github.com/eliottcassidy2000/each-problem/commit/20f841d40a0adb7a4665902ee3a4558b47687994),

F_T(1+λ)=Σ_{k=0}^{n−1} λ^k (n−k)! L_k,
L_k=Σ_j B_j Stirling2(n−2j,n−k),

where L_k counts spanning directed linear forests with k edges. In particular L_{n−1}=H is odd and L0=1.

## Main theorem: no eighth or higher dyadic cyclotomic factor

Let ζ be a primitive 2^b-th root, b≥3, and λ=ζ−1. Normalize its prime-ideal valuation by v_λ(λ)=1; v_λ(2)=2^(b−1)≥4 (the shifted cyclotomic polynomial is Eisenstein). Put m=n−k. The forest term's valuation is at least n−m+2^(b−1)v_2(m!). For m=1, the term λ^(n−1) H has exact valuation n−1. For every m≥2, v_2(m!)≥floor(m/2), so 2^(b−1)v_2(m!)>m−1. Each other term lies strictly deeper.

Therefore **v_λ(F_T(ζ))=n−1**, every tournament, every n≥1, every b≥3. The primitive dyadic cyclotomic polynomials Φ_(2^b) cannot divide F_T at all. No regularity, positivity of scalar coefficients, or assumption about maximizers is necessary. In r coordinates these are valuations after the affine fractional substitution, not roots on the |r|=1/2 circle.

## Fourth roots and the even-order omission

At b=2, v_λ(2)=2. The only m with 2 v_2(m!)=m−1 are m=1 and m=3: using Legendre, 2v_2(m!)−m+1=m+1−2s_2(m), which is zero at 1,3 and positive for all other positive m. For even n, if the m=3 term exists, L_(n−3) is even. Indeed B0=1 and other B_j even, and S(n,3) is even for even n by the Stirling recurrence S(n,3)=3S(n−1,3)+S(n−1,2) and S(n−1,2) odd. Thus m=1 is uniquely shallow and v_λ(F_T(i))=n−1 for **every even n**. This proves the archived nonvanishing at even order at all sizes, not just finite checks.

The tangent EGF of S29 also gives the exact values:
W^TT_m(i/2) is the signed integer tangent number m![t^m] tanh(t) for odd m, and i·m![t^m](1−sech(t)) for even m. This follows by taking odd/even parts of g/(1−ig/2), g=2tanh(t/2). Combine with W_T=Σ B_j W^TT_(n−2j). For odd n≥3 its value is an even integer; for even n its imaginary coefficient is an odd integer, also by the valuation above. Hence if odd n≥3 and F_T(i) is nonzero, v_λ(F_T(i))≥n+1. At odd orders vanishing is still possible (C3, regular five, Paley7).

At n9 we independently rechecked the [regular-founder bank](https://github.com/eliottcassidy2000/each-problem/commit/9be17b677548d32b1887279ecbb75d84e9319108): all 836 covering regular extensions give nonzero W(i/2); the H3357 founder has W(i/2)=342. This confirms the later archive correction, not a new global n9 maximizer theorem. A separate deterministic sample of 10,000 unrestricted nine-site boards contained no zeros; no exhaustive nonregular claim.

## Odd-prime and prime-power generalizations

For a primitive p-th root at order n=p^a−1, v_λ(p)=p−1, and Legendre gives k+(p−1)v_p((n−k)!)=n−s_p(n−k). The unique maximum digit sum of m∈[1,n] occurs at m=n, with all a digits p−1. The empty-forest term is uniquely shallow. Therefore v_λ(F_T(ζ_p))=n−a(p−1) for all tournaments of these sizes, in fact all digraphs. In particular there is no primitive p-th root factor at these rungs.

For odd p and primitive p^b-th root, b≥2, e=(p−1)p^(b−1)>p. The function n−m+e v_p(m!) has a unique minimum at m0=min(n,p−1): for m≥p, write m=qp+r with 0≤r<p; then e v_p(m!)−m≥(e−p)q−r>−(p−1). Thus v_λ(F_T(ζ))≥n−m0 with equality whenever L_(n−m0) is a p-unit. If n≥p−1, this criterion takes an explicit pack form:

L_(n−p+1) ≡ Σ_{j:n−2j≡0 (mod p−1)} B_j  (mod p).

Proof: (p−1)! S(m,p−1)≡Σ_{a=0}^{p−1} a^m mod p, by inclusion-exclusion and binomial(p−1,a)≡(-1)^a; divide by (p−1)!≡−1. Since m≥1, the power sum is −1 if p−1 divides m and zero otherwise. If this weighted defect slice is nonzero, the cyclotomic evaluation cannot vanish. A zero slice only exposes deeper terms, not actual vanishing. In particular no higher p-power root divides F for n<p.

## Replay and lenses

768 exact checks: 12 deterministic tournaments at each n=2..9; root conductors 2,4,8,16,3,9,5,25. Form F by subset forward-count DP and then substitute z=1+y, reduce by monic Φ_(p^b)(1+y). For the remaining coefficient vector in powers y^j, compute min_j(e v_p(coefficient_j)+j); field basis valuations are distinct mod e so the minimum is exact. Verified all specified bounds and equality cases. The regular nine-site 836-input scan and sample use direct Gaussian integer DP of Q(i)=2^(n−1)W(i/2). No numerical root tolerance.

- [Cyclotomic dilation cancellation](https://github.com/eliottcassidy2000/math/commit/631c51b3a64d0cbf091419fb2019d11d0d67352c): character cancellation depends on which named phase actually survives; here the single shallow forest level proves nonvanishing.
- [Bernoulli divisor chain](https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50): the denominator and prime-adic valuation matter independently of real magnitude.
- [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): the shifted basis converts cyclotomic reduction to an integral valuation threshold, rather than a floating evaluation.
- [Peer's cubic CRT period sign law](https://github.com/eliottcassidy2000/each-problem/commit/d64acc0153f9a5bfd6a2f7253f4755e3b1fc1563) also keeps conductor marks rather than relying on a magnitude-only identity. [Peer Mersenne fifth-bit realization](https://github.com/eliottcassidy2000/each-problem/commit/d2e17db303694dd8cafab4ab96bc38546a30860b) concerns the z=−1 specialization and is not a result at higher dyadic roots.

Next: characterize when the odd-prime weighted defect slice is zero, and whether it permits any actual higher odd-prime-power cyclotomic factor. This is not a characterization of H-maximizers or a solution to the general Hamilton spectrum.
