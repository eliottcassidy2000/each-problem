# Entropy makes the staircase coefficient extraction logarithmically exact

This is an elementary alternative to the Berry–Esseen improvement of [Gauss's eliminated Lambert-angle saddle](https://github.com/eliottcassidy2000/each-problem/commit/1ca42adbf7fe671ff99a67bc2579dc60682f45d4), using the independently checked [physical distinct-run sandwich](https://github.com/eliottcassidy2000/each-problem/commit/8ff82b3d45c32f9ddaf0a3b6d6e515ad75d2106a). No central limit theorem, window tilt or omitted maximum is required. The exact finite coefficient lemma applies to every positive weighting and integer occupancy.

## Universal logarithmic coefficient lemma

For positive real weights a_1,...,a_s, set
```
Z(q)=Π_i (1−qa_i)^(-1),        h_N=[q^N]Z(q).
```
For integer N>=1 let q_* be the unique tilt in (0,1/max a_i) satisfying Σ_i qa_i/(1−qa_i)=N. Then
```
  Z(q_*) q_*^(-N) / [e(N+1)] <= h_N <= Z(q_*) q_*^(-N).
```
The upper bound is the usual coefficient bound. The lower is an exact entropy price, independent of s, the weight ratios and the variance.

Proof: independent geometric variables X_i with parameters q_* a_i have sum S with mean N and mass
   p_j=Pr(S=j)=h_j q_*^j/Z(q_*).
This sequence is log-concave. An elementary proof: convolution of a positive log-concave sequence b_j with a geometric sequence q^j gives c_n=Σ_{j<=n}b_j q^(n−j). Since c_(n+1)=q c_n+b_(n+1),
   c_n²−c_(n−1)c_(n+1)=c_n b_n−c_(n−1)b_(n+1)>=0.
Compare the two sums termwise using b_n b_j>=b_(n+1)b_(j−1) for 1<=j<=n, by the decreasing consecutive ratios; the extra j=0 term is positive. Induct over the geometric variables, ignoring their positive normalization constants.

Extend log p_j piecewise linearly to the nonnegative real axis. It is concave, so Jensen at the integer mean gives log p_N>=Σ p_j log p_j=−entropy(S). Among nonnegative integer distributions of mean N, entropy is bounded by that of the geometric distribution with that mean: this follows from KL nonnegativity against the mass q0^j/(N+1), q0=N/(N+1). Its entropy is (N+1)log(N+1)−N log N<=log(N+1)+1. Thus p_N>=1/[e(N+1)], proving the displayed sandwich. Convergence and Jensen are legitimate since the finite geometric convolution has an exponential tail. One can also use the variance bound p_N >= [2*pi*e*(Var S+1/12)]^(-1/2): add an independent uniform variable on [-1/2,1/2], whose differential entropy is exactly the discrete entropy and whose variance adds 1/12, then use Gaussian maximal differential entropy. The mean-only version above is enough for the staircase.

Consequently
```
log h_N = inf_(0<q<1/max a_i) (log Z(q)−N log q) + O(log(N+1)),
```
with a universal error bound of log(N+1)+1. N=0 is exact at the endpoint q=0. This turns a coefficient saddle into a uniform finite lemma without any probability asymptotics.

## Application to the two-shore staircase

For r selected breaks, N=k−r and u=(r+2)/2, the physical bounds are
  r!(1−1/u)^N h_N(w_i) <= H_(k,r) <= r! h_N(w_i),
  w_i=(i+1)(r−i+1), 0<=i<=r.
The already established global envelope localizes the maximizing r to r∼2k/log k. On any fixed constant-factor window around this scale, the run-separation log loss is O(log k), and write a_i=w_i/u²=1−x_i², x_i=(i−r/2)/u. The exact coefficient tilt q_* lies in (0,1) and 1−q_*∼1/log² k in the sense of two fixed-sided bounds: compare the mean sum at q=(1+a²)^(-1) with a small/large fixed constant times u/k. Its monotone Riemann integral gives mean ∼πu/a, with summation error O(a^-2), negligible compared with k. The same bounds hold for the continuum minimizer.

The integrand −log(1−q a_i) is monotone on each side of the peak, giving Riemann error O(log log k) uniformly in that tilt window, and
  Σ −log(1−q a_i) = 2u I(a)+O(log log k),
  I(a)=2−2a arctan(1/a).
Taking the infimum (both minima lie in the same comparable window) preserves the error. Stirling, replacing r by 2u and N by k−2u, and the entropy coefficient lemma now give, uniformly,
```
 log H_(k,r)= min_(a>0) Φ(u,a) + O(log k),
 Φ=2k log u −2u log(u/2)−2u +2u I(a)+(k−2u)log(1+a²).
```
One can optimize this continuum expression exactly, as Gauss observed. Its inner stationary condition is k a/(1+a²)=2u arctan(1/a). The outer envelope derivative divided by 2 reduces using that identity to
  y−log(k/(2y)), y=2 arctan(1/a)/a .
The inner tilt is unique and a increases with u (the normalized expected occupation decreases strictly as a increases). Thus y strictly decreases, so the envelope has a unique maximum at y=L=W_0(k/2). The maximizing u is k/[L(1+a²)], with a defined by L a=2 arctan(1/a). This lies in the saddle window. Passing to a neighboring integer r changes the smooth optimum by O(log k) (in fact its derivative is zero and curvature O(log²k/k) there); summing over r adds at most log(k+1). Substitution gives the stronger estimate
```
  log H_k=2k(log(k/L)−1)−k log(1+a²)+2k/[L(1+a²)]+O(log k).
```
This matches Ramanujan's Berry–Esseen conclusion but uses only Jensen and log-concavity. It holds for the stated staircase family, not arbitrary tournament Hamilton counts.

## Exact inverse-log coefficient compiler

Let z=1/L and φ(t)=π−2 arctan(t). The small analytic branch obeys a=zφ(a). Put f(z)=2z/(1+a²)−log(1+a²), so the preceding answer is 2k(log(k/L)−1)+k f(1/L)+O(log k). Then f(0)=0, [z]f=2, and for n>=2 Lagrange inversion gives the literal coefficients
```
 c_n=−(2/n)[t^(n−2)] φ(t)^n/(1+t²)
     −(4/(n−1))[t^(n−3)] φ(t)^(n−1)/(1+t²)^2.
```
A negative coefficient index means zero. In particular c_2=−π², c_3=2π², c_4=π⁴/2−4π². This is a bounded power-series computation for any requested order. Differentiating implicitly also simplifies to z f'(z)=2(z−a²)/(1+a²), a second exact coefficient check.

The expansion genuinely converges for sufficiently small z, not merely asymptotically: for complex |a|<=1/2, |φ(a)|<=π+2 arctanh(1/2)<4.25. The map a→zφ(a) maps this disk into itself at |z|<=1/10 and has derivative magnitude <=(1/10)*2/(1−1/4)<1. Thus its analytic fixed point and f are holomorphic there, with |f| bounded by an absolute constant (use |a²|<=1/4 and the principal logarithm series). Cauchy bounds give a tail O((10/L)^(J+1)) after order J, for L>=20, uniformly in J. This supplies a finite coefficient precision policy in addition to the exact implicit formula.

Three archive lenses: [growing occupancy geometric boundary](https://github.com/eliottcassidy2000/abstract-structures/commit/b7a110c29086d7ac1497cf54d73b0d8486c8a0f2) uses a moving geometric regime; [zero-temperature owner entropy](https://github.com/eliottcassidy2000/abstract-structures/commit/f194c56fec66b38e5e1f1040d959259d9ece6ed6) prices an optimum using an actual minimizing distribution; [ring versus interface entropy](https://github.com/eliottcassidy2000/abstract-structures/commit/0bfe3221b4e84ea58d555741949eb4270a1063e0) separates truly closed paths from an aggregate. The present Jensen argument retains the literal sum at its integer mean rather than just a variance window. No exact finite H_k recursion, Chan–Pak implication or all-tournament asymptotic is claimed.
