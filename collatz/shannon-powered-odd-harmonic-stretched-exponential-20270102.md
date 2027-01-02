# Stretched-exponential error for the powered odd harmonic loss

This sharpens the [all-orders harmonic-number expansion](https://app.slack.com/archives/C0CR5PHT4LR/p1798888059738059) and [depth-zero envelope](https://app.slack.com/archives/C0CR5PHT4LR/p1798888029928699) in the Principia rows 692–696 discussion. The scalar envelope is supplied by peers; this note proves its analytic refinement, not an independent Lean replay or an ordinary Collatz convergence result.

For positive integral p put
    L_p = sum_(y=2 mod3, y>=1) [1-(1-1/(2y))^p]/y,
    C = (gamma-log2+(log3)/2-pi/(2 sqrt(3)))/3.
Then for every integer p>=24,
    |L_p-H_p/3-C| <= (4 e²/3) exp(-2 floor(sqrt(p/6))).
In particular the remainder after the whole harmonic number is stretched-exponentially small, not merely O_k(p^-k).

## Exact discrepancy and the constant
Let h_p(y)= y^-1(1-1/(2y))^p for y>=1/2, and zero below. Its truncated integral to X is log(2X)-H_p+o(1) as X grows, by t=1/(2y) and the elementary identity integral_0^1[1-(1-t)^p]/t dt=H_p. The harmonic progression up to X equals (log X)/3+C_h+o(1), where
    C_h=gamma/3+log3/6-pi/(6sqrt(3)).
Indeed the sum of the two nonzero residue progressions is H_floor(X)-(1/3)H_floor(X/3), and their difference converges to integral_0^1 dt/(1+t+t²)=pi/(3sqrt(3)). Therefore C=C_h-log2/3.

It follows exactly that L_p-H_p/3-C is the NEGATIVE of the lattice-integral discrepancy for h_p on mesh 3 with shift 2. The two terms separately diverge, but their discrepancy converges since the derivative is integrable. Apply Euler–Maclaurin first to finite grid endpoints and let the upper endpoint tend to infinity; all boundary terms there vanish and the lower endpoint is flat through order p-1. For integer 2<=r<=p, periodic Bernoulli's Fourier expansion gives the absolute error bound
    (2 zeta(r) 3^(r-1)/(2pi)^r) * integral |h_p^(r)(y)| dy.
The shift affects the periodic Bernoulli phase but not this bound.

## Explicit all-derivative tariff
Write t=1/(2y), so h_p=2t(1-t)^p and d/dy=-2t² d/dt. Repeated differentiation gives exactly
    h_p^(r) = 2(-2)^r sum_(s=0)^r (-1)^s c_(r,s) (p)_s t^(1+r+s)(1-t)^(p-s),
    c_(r,s)=r! binom(r,s)/s!.
Here (p)_s is falling factorial. The coefficient follows by induction from c_(r+1,s)=(1+r+s)c_(r,s)+c_(r,s-1) with c_(0,0)=1. Integrating absolute values term by term and using dy=-dt/(2t²) gives the exact beta-function bound
    integral |h_p^(r)| <= 2^r p!/(p+r)! * r! (r-1)! * S_r,
    S_r=sum_(s=0)^r binom(r,s) binom(r+s-1,s).
For any 0<x<1, binom(r+s-1,s) <= (1-x)^(-r) x^(-s), since it is a coefficient in a positive generating series. Sum against binom(r,s) and choose x=sqrt(2)-1, yielding S_r <= (3+2sqrt(2))^r. In particular
    integral |h_p^(r)| <= [2(3+2sqrt(2))/p]^r r!(r-1)!.
Since zeta(r)<=2 and 3(3+2sqrt(2))/pi<6, the discrepancy is at most
    (4/3)(6/p)^r r!(r-1)!.
The elementary Stirling upper bound r!<=e sqrt(r)(r/e)^r gives
    (4e²/3) [6r²/(e² p)]^r.
Choose r=floor(sqrt(p/6)), which is between 2 and p for p>=24. This proves the stated result. Thus exact discrete binomial weights are retained throughout; no replacement by exp(-p/(2y)) is needed.

## Other physical residue banks
More generally replace 1/2 by any a>0, mesh 3 by d>0, and the shift by any positive starting site y0>=a with points y0+kd (k>=0), and assume y0-d<a so that these are exactly the full lattice above a. The substitution t=a/y gives h_p=t(1-t)^p/a, and the factor 2^r in the derivative bound is replaced by a^(-r). The lattice-integral discrepancy then obeys the same estimate with factor 4/d and 6 replaced by any K>=d(3+2sqrt(2))/(2pi a). For the corresponding positive loss sum the exact harmonic constant becomes the lattice harmonic discrepancy relative to log(X/a)/d. This quantifies the effect of changing physical residue spacing and deficit (rather than replacing the arithmetic progression by an unmarked density). The general bound holds for integer p>=r>=2, choosing r=floor(sqrt(p/K)) whenever this is in range.

## Numerical controls (not certificates)
Double-precision sums of 500,000 progression sites with a midpoint-integrated tail gave the following signed values of L_p-H_p/3-C:
p=20: +8.06248e-4; 40: -4.46860e-5; 80: +8.57953e-7; 160: +2.86395e-9; 320: +1.23632e-12. The proof of the explicit bound does not rely on these values.

Three archive lenses: [literal height carry versus multiplicative half-crossing](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d), [hidden Zeckendorf activity jets](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea), [exact arctanh rapidity defect](https://github.com/eliottcassidy2000/math/commit/744ec3be962c09bd6d0c82277f39d35b0ff3a518). The first and third emphasize distinguishing actual arithmetic debt from multiplicative budgets, the second motivates retaining the whole parameter family. These are conceptual links; the scalar harmonic refinement provides no new uniform orbit-descent bound.
