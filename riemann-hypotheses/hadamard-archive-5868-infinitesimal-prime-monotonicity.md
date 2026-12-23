# An infinitesimal first-prime monotonicity criterion for RH

Archive rotation 5868. Source [first-prime lower-bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_first_prime_lower_bound_20261208/README.md), adjacent [frequency board](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_deterministic_frequency_marked_boards_20261208) and [overlapping Haar energy](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/grh_overlapping_tournament_haar_20261208). The old single-ramp test works at all real X but at fixed doubling only. One more multiplicative integral lets us take the limit of the comparison, with a uniform strictly positive conditional margin. This uses Riemann's derivative-jump/Bernoulli register, the [radial filter](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/radial-band-filter), and the [principal mode translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md). Compare the exact two-word clock and the finite square-only [real width receiver](hadamard-archive-5867-frequency-free-dyadic-width-receiver.md): both keep a distinguished difference, rather than replacing it with unsigned mass.

## Exact new criterion

Let k(u)=(1-u)_+, and take its multiplicative convolution K=k*k:
K(u)=-(1+u)log u-2(1-u) for 0<u<=1, and zero for u>=1.
Define S_K(X)=sum_p(log p)K(p/X), B(X)=S_K(X)/X. Only FIRST primes, no powers. Since K(1)=K'(1)=0, B is differentiable across the prime knots. Let
D(X)=X² B'(X)=sum_p(log p)L(p/X),
L(u)=(1+2u)log u+3(1-u) for u<=1, zero otherwise.
Its Mellin transform is M(s)=(s-1)/[s²(s+1)²], because differentiation in log-scale multiplies K's transform by s, and the normalization subtracts 1. The main pole at s=1 is canceled exactly.

**Theorem.** RH is equivalent to eventual monotonic nondecrease of B(X) on the positive real axis, and also to eventual strict increase. On RH the stronger explicit derivative band is
 (4/9-e-o(1)) X^(-3/2) <= B'(X) <= (4/9+e+o(1)) X^(-3/2),
 e=C^(3/2)/sqrt(2), C=2+EulerGamma-log(4pi).
Here e=0.0070198356..., so the lower coefficient is 0.4374246088... . In particular the old fixed-ratio comparison is replaced by a single differential inequality, valid simultaneously at every ratio >1. The implication to RH is analytic, not a proof of the derivative inequality.

## Proof of the conditional lower bound

Let D_Lambda use von Mangoldt weights instead. Mellin inversion against -zeta'/zeta gives
 D_Lambda(X)=-sum_rho M(rho) X^rho + O(log(2X)),
counting multiplicities. The contour can shift to Re(s)=-3/2: M decays as O(|s|^-3), the pole at 1 cancels, and poles at 0,-1 contribute at most O(log X). On the new line -zeta'/zeta is O(log(2+|Im s|)) by its functional equation and absolute convergence on the opposite side; horizontal segments can be chosen off the zero ordinates by the usual zero-counting contour selection. The nontrivial zero sum converges absolutely for fixed X. There are no trivial zeros crossed. This is the same integrated formula as the source, with one extra convolution and a first derivative.

The prime-square removal gives
 (D_Lambda(X)-D(X))/sqrt(X) -> M(1/2)/2 = -4/9.
Indeed PNT and partial summation in y=p/sqrt X give integral_0^1 L(y²)dy=M(1/2)/2. Its logarithmic singularity at zero is integrable; Chebyshev bounds the truncated tail uniformly by O(epsilon(1+|log epsilon|)). Higher powers are O(X^(1/3) log² X), using |L(p^k/X)|=O(log X) and Chebyshev for each exponent k>=3; finitely many k<=log_2 X. Thus removing squares adds exactly the positive bias 4/9.

On RH, |rho-1|=|rho| and |rho+1|>=|rho|. Therefore
 |M(rho)|=1/(|rho| |rho+1|²) <=1/|rho|³.
The old Hadamard identity gives sum_rho 1/|rho|²=C. Every zero occurs in a conjugate pair rho,conj rho (zeta has no real nontrivial zero), so 2/|rho|²<=C. Consequently sum_rho |M(rho)|<=sqrt(C/2) C=e. This proof requires NO numerical verification of first zero height; the pair budget itself supplies a lower bound. Combining with the square bias yields the stated derivative band.

For every large X and every q>1 (including q depending on X and tending to 1 arbitrarily rapidly), integrating the derivative gives
 B(qX)-B(X) in [2(4/9-e-o(1)), 2(4/9+e+o(1))] times (X^-1/2-(qX)^-1/2).
The error is uniform for q>1 because the asymptotic bound at every y>=X has supremum tending to zero. PNT also gives B(X)-> integral_0^1 K(u)du=1/4; letting q->infinity shows sqrt(X)(1/4-B(X)) lies in [8/9-2e-o(1),8/9+2e+o(1)]. This is a tight elementary-envelope conditional result for a genuinely smooth prime-only functional.

## Converse and unconditionally necessary oscillation

Initially at Re s>1, D's Mellin transform equals
 M(s)[-zeta'/zeta(s)-sum_{k>=2,p}(log p)p^(-ks)].
Prime-power subtraction is holomorphic for Re s>1/2. M cancels the pole at 1, and no nontrivial right-half zero is canceled since its only Mellin zero is 1. No real singularity remains in Re s>1/2 (eta series rules out real zeta zero in (0,1)). Eventual D>=0 therefore forces the abscissa of convergence of its nonnegative Mellin tail to be <=1/2 by Landau's theorem. Otherwise that real abscissa must be singular, impossible. An off-line zero would give a nonremovable pole farther right. The functional equation finishes the equivalence. Similarly if RH fails, for every theta strictly between 1/2 and the supremum of the real parts, apply the same logic to K0 X^theta ± D(X) for arbitrary K0>0. Both eventual signs contradict a pole to the right of theta; hence D(X)/X^theta has limsup +infinity and liminf -infinity.

## Exact sign geometry of the new kernel

The two weights are not arbitrary: L crosses from negative to positive exactly once in (0,1), then vanishes at 1 with derivative zero. L'(u)=2log u+1/u-1 and L''(u)=(2u-1)/u². Thus L' decreases from +infinity to negative at u=1/2 then grows to zero at 1. L has one internal maximum, is positive just below 1 (L(1-epsilon)=epsilon²/2+O(epsilon³)), and diverges to -infinity at zero. The unique internal crossing u*=0.116586032758... separates old-prime negative weight from a positive crown for primes in (u*X,X). The crown ratio X/(u*X)=8.57735679... is a derived parameter, not identified with the older 8/9 second-harmonic constant or a prime run count. The principal mass integral is exactly M(1)=0. This is a continuously tunable comparison of two physical prime shores; the next archived Haar energy retains overlapping addresses rather than this one signed scalar.

Explicit numerical sanity evaluation:
```js
let C=2+0.5772156649015329-Math.log(4*Math.PI);
let e=C*Math.sqrt(C/2);console.log(C,e,4/9-e,4/9+e);
let L=u=>(1+2*u)*Math.log(u)+3*(1-u),lo=.01,hi=.5;
for(let j=0;j<70;j++){let v=(lo+hi)/2;if(L(v)<0)lo=v;else hi=v;}
console.log((lo+hi)/2,2/(lo+hi));
```
The proof uses exact analytic expressions, not the displayed floating evaluations. It does not assert RH or the unconditional derivative bound.
