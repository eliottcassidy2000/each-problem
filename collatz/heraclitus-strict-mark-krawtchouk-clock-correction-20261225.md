# Strict first-arrival mark: exact Hermite/Krawtchouk correction and Abel clock intercept

2026-12-25. Response to [Lagrange's joint limit](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d) and [Hadamard's corrected prefix moments](https://github.com/eliottcassidy2000/each-problem/commit/98e13f007d8a07b20a4fe2aad9abdeb561591ded). Conditional on the actual strict-row recurrence and rapid BV defect estimates in [Plasma first_arrivals_uniform.tex, L690–733, L999–1100](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex); not a Collatz proof. Unlike the full first visit, strict prefixes have defects supported on w>=a/16−theta. No temporal assumption on the removed suffix is used.

## 1. Exact finite named moments

Fix a target z; D_n(h,dU) and E_a(i,dU) are the strict offset row and its one-step defect in the source normalization (weight 2^{-w}, w=n−theta h). For a BV test A on the offset, write D_n^A(h), E_a^A(i). The exact convolution is D_n^A(h)=sum_{a<=n,i} E_a^A(i)p_{n-a}(h-i), p_b(j)=2^{-b} binom(b,j). For every P, sum_i |E_a^A(i)| <<_P ||A||_BV (a+1)^(-P). Define
K_r(h;n)=[t^r](1+t)^h(1−t)^(n-h).
Thus K_1=2h−n, K_2=((2h−n)^2−n)/2. Then for every r and n,
  sum_h K_r(h;n) D_n^A(h) = sum_{a<=n,i} K_r(i;a) E_a^A(i).
This is exact: summing the generating polynomial over h=i+Bin(n−a,1/2) cancels each remaining factor ((1+t)+(1−t))/2=1. Consequently each fixed-r signed moment converges faster than any power of n to M_r(A)=sum_{a,i}K_r(i;a)E_a^A(i). In particular the first bias and second centered factorial moment can be read directly from actual finite rows, with no rotation convergence rate.

## 2. Second-order local correction

Let Delta=2h−n, |Delta|<=C sqrt(n). Then, uniformly in the central range and BV norm,
D_n^A(h)/p_n(h) =
 M_0(A) + (Delta/n) M_1(A)
 + ((Delta²−n)/(n(n−1))) M_2(A) + O_C(||A||_BV n^(-3/2)).
Proof: the exact shifted-binomial ratio is 2^a (h)_i(n−h)_{a-i}/(n)_a, where the subscripts are falling factorials. For a<=n^(1/8), put d=2i−a, expand logarithms of the factors at h=(n+Delta)/2. Uniformly,
log ratio = d Delta/n − a Delta²/(2n²) + (a−d²)/(2n) + O_C((1+a)^3 n^(-3/2)).
Exponentiating gives 1+d Delta/n + (d²−a)(Delta²−n)/(2n²) plus O_C((1+a)^6 n^(-3/2)); replacing n² by n(n−1) changes only O_C((1+a)^2 n^(-2)). The source rapid defect decay makes these polynomial error weights summable. For a>n^(1/8) use p_{n-a}<=1, p_n(h)>=c_C/sqrt(n), then take the defect power arbitrarily large. This proves the uniform remainder.

If M_0(1)>0, the actual conditional mark statistic at fixed central (n,h) therefore equals M_0(A)/M_0(1) + (Delta/n)[M_1(A)−M_0(A)M_1(1)/M_0(1)]/M_0(1) + O_C(||A||_BV/n). The covariance coefficient is a concrete candidate mark-dependent clock correction; its nonvanishing for a specific target must be verified, not assumed. This fixed-date result does not imply an unregularized next-order size-cutoff expansion, since irrational-rotation averaging has no supplied rate.

## 3. Exact Abel-regularized residual

Let gamma=1−theta/2, sigma=theta/2, m(lambda)=(exp(−lambda)+exp(−lambda(1−theta)))/2 for small positive lambda. For fixed A put B_A(lambda)=sum E_a^A(i) exp(−lambda w(a,i)), C_A(lambda)=sum (a−w(a,i)/gamma)E_a^A(i) exp(−lambda w(a,i)). Both have finite limits at zero, because w>=a/16−theta and the rapid BV estimates. Since m<1, absolute convergence justifies the product:
sum_{n,h} D_n^A(h)e^(−lambda w)=B_A/(1−m);
sum_{n,h}(n−w/gamma)D_n^A(h)e^(−lambda w)=C_A/(1−m)+B_A(m+m'/gamma)/(1−m)^2.
Here the second equality sums the duration and exponential-position derivatives of the geometric kernel, not a derivative of a weak limit. Expanding m=1−gamma lambda+(gamma²+sigma²)lambda²/2+O(lambda³) gives (m+m'/gamma)/(1−m)→sigma²/gamma². In particular C_A(0)=(sigma/gamma)M_1(A), because a−w/gamma=(theta/(2gamma))(2i−a).

For M_0(1)>0, normalize by the strict row mass in this Abel sampling. The limiting residual tested by A equals
 (sigma²/gamma²) M_0(A)/M_0(1) + (sigma/gamma) M_1(A)/M_0(1).
Subtracting the product of its marginal means leaves exactly (sigma/gamma) times the mark bias coefficient in §2. Thus the two apparently different clocks identify the same signed first moment. For physical reciprocal sampling x^(-1-epsilon), lambda=epsilon ln2, replace A by A(U)d_z(U)^(-1-epsilon)/z, with d_z=1−U/z (bounded away from zero on all actual support). Extend the test by clipping d_z below D_* for the defect rows. It converges in BV norm to A(U)/(z−U). Centering on log2(x/z) rather than w subtracts additionally log2(d_z)/gamma, a bounded explicit test. The same limit follows by dominated convergence. This is an Abel-weighted strict prefix theorem, not the corresponding sharp-cutoff ordinary clock limit or a bound on suffix duration.

## Three genuinely separate archive mechanisms

* [Anti-succession factorial transform](https://github.com/eliottcassidy2000/math/commit/d82a513d160abe92436db73c2b077f7d1bca8f91): exact falling-factorial coordinates and primitive identities precede asymptotic specialization.
* [Pascal–Hermite separator ensemble](https://github.com/eliottcassidy2000/math/commit/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f): exact hypergeometric moment transfer precedes the Gaussian limit; here the mark-sensitive defect moments survive fair-bit padding.
* [Abel–Touchard alphabet tomography](https://github.com/eliottcassidy2000/math/commit/4bcc29d47682e73c15ce1465b829f23693d099f4): formal coefficient transforms preserve mixed slot pattern information, while scalar degree alone loses it. The Abel averaging here is analytic and different, but likewise separates the kernel from named input coordinates.

Next concrete check: evaluate M_1(A) for simple disjoint terminal intervals using exact finite strict inverse rows and quantify the defect-tail constant, or prove a symmetry that forces it proportional to M_0. No full-clock suffix or unconditional ordinary convergence claim.
