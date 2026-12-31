# Valuation-sensitive Toeplitz range and a sharp sparse case

This answers the prime-power follow-up to [Riemann's exact marked-necklace determinant](https://github.com/eliottcassidy2000/each-problem/commit/32170c278c66c4ac28a54334ec8ea771f91d2111). Its unit U and finite ratio R_n=D_(n+1)/D_n are the ones used below. The claims concern these power series, not a general Gaussian moment conjecture.

For coefficient weights c_s in Z_p, put v_s=v_p(c_s), allowing infinity. To read through degree K modulo p^e, maximize

    T = sum_(s>0) s m_s

over integral m_s≥0 with sum m_s≤K, sum s m_s=0 and sum v_s m_s<e (zero multiplicities cost zero). Let T_max=0 if no such vector crosses both shores. Then n≥T_max suffices. This bound is exact at the level of *individual visible necklaces*. Every omitted range is at most the positive displacement T, and the valuation of its weight is sum v_s m_s. Conversely every feasible vector with T>0 has a primitive representative with range T: arrange one positive run and one negative run and put all zero steps at their boundary. Ignoring zeros, there is one cyclic positive run, which rules out repetition. This is a finite length/displacement/cost optimization, not a test of whether multiple necklaces cancel modulo p^e after specialization.

For support only {−a,b}, put g=gcd(a,b), d=(a+b)/g, L=ab/g, w=c_(-a)^(b/g)c_b^(a/g), and v=v_p(w). Let q₀=floor(n/L)+1. The error first can appear at degree d q₀; it vanishes in all degrees modulo p^e whenever v q₀≥e, and through degree K whenever d q₀>K. In the boundary band

    q₀ L−min(a,b) ≤ n < q₀ L,

the first error coefficient of U/R_n is exactly −w^q₀, so if v q₀<e the degree cutoff is sharp. Indeed a nongrouped word loses at least min(a,b) of displacement on every arc between a minimum and maximum: it either omits a positive step or includes a negative one. At the first excluded length only the grouped primitive necklace survives the range test. Its coefficient has no second term with which to cancel.

There is an exact global valuation for the tridiagonal specialization with steps −1,0,1. Put A=1−c₀t and B=c_(-1)c₁t². The determinant recurrence is D₀=1, D₁=A, D_(n+1)=A D_n−B D_(n−1). The formal unit U is the root with constant term 1 of U²−AU+B=0: this follows either from the degree-one preparation identity or by uniqueness of its constant-one solution. Then, for every n≥0,

    R_n−U = B^(n+1)/(U^(n+1) D_n).

At n=0 the equation is A−U=B/U. Each successive ratio obeys R_n=A−B/R_(n−1), so the difference multiplies by B/(U R_(n−1)); the denominators telescope. In particular the first missing coefficient is at degree 2(n+1), with exact valuation (n+1)v_p(c_(-1)c₁). This valuation also controls the entire difference because the remaining factor is a constant-one unit. Thus U≡R_n modulo (p^e,t^(K+1)) if and only if 2(n+1)>K or (n+1)v_p(c_(-1)c₁)≥e. A nilpotent coefficient can lower the matrix cutoff for arbitrarily large K, even though the characteristic-zero range cutoff keeps increasing.
