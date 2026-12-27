# Transfer 2247 — exact resonant two-stranger decoupling law

Source https://github.com/eliottcassidy2000/math/commit/481a1eb574c631a1909def10a2aae6cf422fcb8c (mac-mini June15 S5, THM-518). The archive's single-stranger limit was sharpened in transfer 2238 by an exact periodic primitive. For two strangers growing together it is wrong to assume unconditional independence; their normalized ratio survives.

Let 0<theta<1/2, g_theta the safe phase indicator, K a fixed core with h intervals of strict good times and measure L(K). Write two strangers r=g a, s=g b, gcd(a,b)=1. The product h_ab(t)=g_theta(a t)g_theta(b t) has period1 and mean L(a,b). Its centered periodic primitive H_ab has oscillation <=1 (it is integral of a function bounded by1 over a unit circle; indeed the positive variation is at most 1/4). Therefore
|L(K∪{r,s})-L(K)L(a,b)|≤h/g.
Proof: integrate h_ab(g t) on every safe interval of K and take endpoint differences of H_ab divided by g. The estimate is uniform in a,b and does not use a fixed ratio. More generally any bank of strangers sharing a common factor g has the same factorization with its normalized joint mean, and no assumption of mutual independence.

**Exact pair factor.** Let B2(x)=x²-x+1/6, extended periodically. The safe Fourier coefficients are h(0)=1-2theta and h(k)=-sin(2pi theta k)/(pi k) for nonzero integer k. Relational constraint a k+b l=0 forces k=bj,l=-aj, so absolute expansion gives
L(a,b)=(1-2theta)²+
[B2({theta(b-a)})-B2({theta(b+a)})]/(ab).
This follows 2 sin X sin Y=cos(X-Y)-cos(X+Y) and sum_{j>=1} cos(2pi jx)/j²=pi² B2({x}). The correction is bounded in magnitude by 1/(4ab), since B2 spans [-1/12,1/6]. Consequently a growing common factor g preserves the pair resonance exactly when normalized a,b remain small; if g→∞ AND ab→∞, the independent factor (1-2theta)² is recovered quantitatively. At theta=1/14 a pair with a=b=1 has factor6/7, not (6/7)², illustrating the distinction; distinct ratios are handled by the same formula.

This gives a rigorous two-stranger *stratified* dominance law, complementary to Weil/Riemann's direct d-grid two-foreigner bounds. It does not assume the fixed core is an extremizer, nor settle arbitrary k-stranger LRC.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1bd121ed00071c87c7ded9a7a9e0fdbf1eef7e5e — opus-2026-06-02-S560: n=10 vs n=14 — the difference is SCALE not structure (recursive account; per-tuple n=14 easier)
- https://github.com/eliottcassidy2000/math/commit/8e1cf562ee7dc022c6e058da3f32d7ce0aeb2d06 — opus-2026-03-16-S90cq: 15 telescope types — cybernetic (totient/divisor/harmonic), formal group = composite factory, primes = defects
- https://github.com/eliottcassidy2000/math/commit/f6cfa340471fbeb2246091db4de21f6e9edd1991 — opus-2026-07-09-S187: worked the ACTUAL finish line (THM-671 residual, not superseded witnessG2) -- Freiman 3k-4 stability for 7-sets SPLITS at descent-burden 12 (burden 11=AP, 12=
