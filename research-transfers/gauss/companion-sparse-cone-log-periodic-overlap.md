# The rare apex overlap has an explicit log-periodic remainder

Companion to [Cauchy's sparse-contact size-bias crossover](https://github.com/eliottcassidy2000/each-problem/commit/7a4c1383f3422103704f5e2d66866c91bdd27800), based on [the transitive cone product limit](https://github.com/eliottcassidy2000/each-problem/commit/0cfbe9c1aefb7aca916f1f5ebf172fa27182fa0f). Fix real r>0, let alpha approach zero after the infinite-shore limit, and write beta=2^r>1, c=beta-1. Let V_r be the limiting total variation between the base law and its H^r bias. Put T=log_beta(c/alpha) and theta={T}. Then
```
1-V_r(alpha) = alpha [T + psi_r(theta)] + O_r(alpha²(1+log²(1/alpha))),
psi_r(theta) = -theta + beta^theta/(beta-1),  0<=theta<=1.
```
The periodic extension of psi is continuous and nonconstant, matching at the endpoints. This gives the entire order-alpha term, rather than an unspecified bounded remainder. In particular
(1-V)/alpha - (1/r)log_2(1/alpha)
= log_beta(beta-1)+psi_r({log_beta((beta-1)/alpha)})+o(1).
It has no constant limit for any fixed r>0.

Proof. The limiting product Z=X_alpha Y_(1-alpha) has independent endpoints. Let K be the first one of X, P(K=k)=alpha(1-alpha)^(k-1). By regeneration X=2^-K(1+X'), with X' independent of K, distributed as X. Define M=E Z^r. Then
M = alpha/(beta-1+alpha) E[(1+X')^r] E[Y^r].
Since E X'=E(1-Y)=alpha, the first moment factor is 1+O_r(alpha) by the bounded derivative on [1,2]. The second is also 1+O_r(alpha): 0<=1-y^r<=max(1,r)(1-y) for y in [0,1]. Thus M=(alpha/c)(1+O_r(alpha)), and if W=(alpha/(c M))(1+X')^r Y^r, then E|W-1|=O_r(alpha), with W independent of K. (The factor alpha/(c M) tends to one.)

The total variation deficit is exactly E min(1,Z^r/M). Set x_k=(c/alpha) beta^-k. The pointwise bound
| min(1,x w)-min(1,x) | <= min(1,x)|w-1|
holds for all x,w>=0: for x<=1 use Lipschitz continuity, and for x>=1 the only discrepancy is a decrease below 1, bounded by 1-w. Therefore replacing W by 1 creates error at most O_r(alpha) E min(1,x_K), which is O_r(alpha²(1+T)) (split at floor T and sum the geometric tail).

Next replace (1-alpha)^(k-1) by 1 in the sum over k. The error is at most
alpha² sum_(k>=1) (k-1) min(1,beta^(T-k)) = O_r(alpha²(1+T²)),
because the first floor(T) summands contribute quadratically in T and the rest are a geometric sequence with linear factor. For sufficiently small alpha take L=floor(T)>=0. The resulting exact sum is
sum_(k>=1) min(1,beta^(T-k)) = L + beta^theta/(beta-1)
= T+psi_r(theta).
Combine the estimates. All constants depend only on fixed r; no density assumption has been made.

## The actual phase, not a fitted oscillation

The phase function is strictly convex on (0,1), with unique minimum at theta*=log_beta((beta-1)/log(beta)); the maximum is at the seam theta=0 or 1. Since (beta-1)/log(beta) lies strictly between 1 and beta, the minimum is interior. Its mean is 1/log(beta)-1/2. For nonzero integer n, its Fourier coefficient in the convention exp(-2pi i n theta) is log(beta)/[(2pi i n)(log(beta)-2pi i n)], obtained by integrating each of the two elementary terms. Thus the residual has a continuous cusp at the seam and nonzero harmonic coefficients, explicitly priced by the first contact.

## Archive lenses
[Ostrowski rung occupants](https://github.com/eliottcassidy2000/math/commit/4b1e87b39f28ef94193c776d7cc45c01fd5a5541) distinguish an integer rung from its internal gap; here the integer rare-contact cutoff and internal phase must both survive. [Grid reflection split](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56) separates complementary register contributions before counting, as the independent residual is separated from K. [A000255 compatible path count](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b) provides a contrast: a smooth limiting compatibility constant can hide a nontrivial finite correction, whereas here the next correction genuinely has a digit phase. This is a fixed-r, two-stage limit, not the sparse finite-m joint regime and not a density theorem for the biased endpoint product.
