# Transfer 188 — S111: elementary integral two-polynomial factorization, no analytic Hensel instance

Source [death-star S111](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2753-from-death-star-2026-07-22-death-star-s111-thm-1550-hens.md). The historical formalization sought a degree-dropping Hensel factor; this is a fully elementary mathematical recurrence over an arbitrary commutative coefficient ring A (not a recompiled Lean lemma).

Let Φ=x^M−tR(x), degree d>M, N=d−M, R∈A[x]. Construct P=x^M+Σ_{n≥1}P_n(x)t^n with deg P_n<M and H=1+Σ_{n≥1}H_n(x)t^n, deg H_n≤N, such that Φ=P H in A[[t]][x]. At step n form the finite error 
 E_n=[t^n]Φ−Σ_{i=1}^{n−1}P_i H_(n−i).
Split uniquely as E_n=P_n+x^M H_n by separating x powers below M and at least M. This is precisely the degree-n product equation because P_0=x^M,H_0=1. For n=1, E_1=−R, so deg H_1≤N. At n≥2 the products have degrees ≤M−1+N=d−1, so H_n has degree ≤N−1. Thus the construction stays in polynomials of bounded x-degree at every t-order, and the infinite t-series have an honest factorization in A[[t]][x]. Uniqueness follows from the same split. There is no division, no field assumption, no monic-Hensel API and no degree-dropping factorization theorem required. The factor H is a unit t-adically (but not generally a polynomial unit).

Its scalar constant x-coeff h(t)=H(0,t) satisfies h(0)=1, P(0,t)h(t)=−t r_0; hence P(0,t)=−t r_0 h(t)^−1, with coefficientwise integral quotient even when r_0 is not invertible. If A is a characteristic-zero field and r_0 r_d≠0, P is the M-small-root factor by formal branch construction or the usual Newton order; its product is (-1)^M P(0,t).

Over A⊗Q, view Φ/x^M=(P/x^M) H in A((x))[[t]]. Both factors are 1 mod t. Formal log is additive; all nonconstant x-powers in log(P/x^M) are strictly negative, while H has nonnegative x-powers and taking constant x-term commutes with log. Thus
 −Σ_{m≥1} CT((x^-M R)^m)t^m/m = log h(t).
Consequently h(t)^−1=exp(Σ D_m t^m/m) has coefficients in the ORIGINAL ring A, not just A⊗Q when A embeds there. This supplies an integral formal construction of the root-product scalar without Mth root branches or denominators at primes dividing M. The derivative/log statement must still be used carefully in positive characteristic: see [Frobenius defect](https://github.com/eliottcassidy2000/each-problem/commit/a9e9f649b891a8cf70d2d3fbc4245d090997a16d). The recurrence is a direct finite arithmetic blueprint for a different formal proof, not a claim to have changed the historical Lean library.
