# Effective exponential-moment polynomial lemma, including the half-Gamma rail

Transfer 724: [Klein S343, THM-1510](https://github.com/eliottcassidy2000/math/blob/a830a326ba3ff2c7d606cbca41e9afe54e21ff42/01-canon/theorems/THM-1510-gmc2-two-weight-case-proved-via-the-exponential-moment-problem.md). Its Laplace proof explicitly left the uniform-tail half-page outstanding. The following supplies a polynomial-in-coefficient-ratio, completely explicit all-large-m nonvanishing bound. It applies to the Exp(1) radial case and the half-Gamma case of one real Gaussian, but is not a proof of arbitrary mixed-weight nullcone assertions.

Let R have Gamma(shape α, rate 1), 1/2<=α<=1; h(r)=c r^d(1+Σ_{j=1}^d a_j r^-j), c != 0, d>=1. Put A=max(1,ceil(Σ|a_j|)), N=dm. For every integer m with
    **N >= 2^18 (A+1)^3**
we prove
    | E[h(R)^m]/(c^m Γ(N+α)/Γ(α)) / exp(a_1/d) - 1 | < 1/2.
In particular every such moment is nonzero. This coefficient-height bound is not a claim of sharpness (the paper's asymptotic is sharper for fixed coefficients).

## 1. Exact probability representation

Let Y be Gamma(N+α,1). Write φ(y)=1+Σ a_j y^-j, so the normalized moment is E[φ(Y)^m], exactly even for complex c and coefficients. This is ordinary integrable polynomial moment algebra, not a complex exponential moment assumption. Let C=exp(a_1/d), δ=1/(16A), and central event E: |Y-N|<=δN.

For y>=N/2, |u|=|φ(y)-1|<=2A/N<=1/2. On the principal log series at 1, |log(1+u)-u|<=|u|². Also |u-a_1/y|<=A/y². Therefore on E
    |m log φ(y)-a_1/d|
       <= 4(A+A²)/(d N) + (2A/d)δ <= 1/4.
Consequently |φ(y)^m/C - 1| <= e^(1/4)-1 < 1/3 pointwise on E.

## 2. Noncentral tail above N/2

For the same y>=N/2, |φ(y)^m/C| <= exp(3A/d) <= exp(3A). The shape N+α is within one of N. Exponential Markov at t=δ/4 for the upper tail, using -log(1-t)<=t+t²/(2(1-t)), yields
    Pr(Y>(1+δ)N) <= exp(-Nδ²/8),
since N>=4/δ+1. For the lower tail, t=δ/2 and log(1+t)>=t-t²/2 gives the same bound (indeed stronger). These follow directly from Gamma Laplace transforms and elementary log inequalities. Thus Pr(E^c)<=2 exp(-Nδ²/8). Relative contribution to the error on E^c, Y>=N/2, together with the missing 1 over ALL E^c, is at most 4 exp(3A-Nδ²/8). Under our N this is at most 4 exp(-125A).

## 3. The potentially dangerous small radial tail

For all y>=0, |h(y)/c| <= (y+A)^d: each coefficient is dominated by the corresponding binomial term because A>=1 and |a_j|<=A. Normalize the unshifted integral by Γ(N+α). On 1<=y<N/2 change variable z=y+A, so y^(α-1) <= sqrt(1+A) z^(α-1), since 1/2<=α<=1. The integral of |φ(Y)^m/C| over this range is at most
    sqrt(1+A) exp(2A) Pr(Y<=N/2+A)
        <= sqrt(1+A) exp(2A-N/32).
Indeed A<=N/4, and using t=1/4 in exponential Markov, log(5/4)>=7/32 gives the latter tail at 3N/4.

For 0<y<1 use ∫_0^1 y^(α-1)dy<=2, and lower-bound Γ(N+α) by integrating only from N to N+1:
    Γ(N+α) >= N^(N-1/2) e^(-N-1).
Thus that part of the normalized absolute integral, divided by |C|, is <=2 e^(A+1) sqrt(N) [e(1+A)/N]^N. Our N guarantees e(1+A)/N<1/4, so the last expression is far smaller than 1/100 (for example sqrt(N)<=2^(N/2), A+1<=N/16, and e^(A+1)<=2^(N/8), giving an exponentially small elementary bound).

Both small-y pieces sum to <1/100 at the displayed threshold. Combined with central and upper-tail errors this gives <1/2, as claimed.

## 4. Consequence for every two-weight stratum

In the old two-weight argument, if opposite weights p<0<q occur, the balanced moment at order q/g+|p|/g (g=gcd(|p|,q)) times k is a nonzero binomial coefficient times the k-th radial moment of an explicit polynomial H(R) comprising corresponding radial factors and the balanced radial power. Apply the estimate to this actual H. Thus if both weight components are nonzero, an explicit mass k bounded polynomially in its normalized coefficient ratio certifies non-nullity, and every sufficiently large multiple of the balanced mass works. With a zero-weight component use h itself. Same-sign weights are killed eventually by any fixed insertion through the original weight argument.

This is a **coefficient-sensitive** explicit cutoff, not a uniform cutoff depending only on polynomial degree or number of variables. It does not prove a new general GMC(2) theorem (later archive work makes claims beyond this historical scope), and its Gamma-half extension does not turn the single-Gaussian construction into another polynomial witness.

## Concept connections

[The radial Laguerre selector](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2815-optimal-finite-laguerre-carrier-and-radial-selector-access-boundary.md) separates null moments from a finite coefficient read; [three-weight lowest-face seed](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2170-three-weight-lowest-face-seed.md) warns that a first detecting order may still depend on coefficients; [radial channels after first-return cancellation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/gmc2-radial-channels-after-first-return-cancellation-codex-S83.md) keeps the omitted channels named. The peer's [p-adic balanced-face isolation](https://github.com/eliottcassidy2000/each-problem/commit/54c3cdb02b5b0a14684c5b0deb99522d22228898) controls another completion, but the real tail bound here applies to an actual radial polynomial, not to all signed channels. No transfer to arbitrary cubic rational solubility or Zhao VC.
