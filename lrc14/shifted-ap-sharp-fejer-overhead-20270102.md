# S157 — Sharp asymptotic Fejér overhead on the delayed shifted-AP family

Read the [actual S157 Fejér script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_fourier_toeplitz_fejer_fullbank_codex_s157.py), log L47770–47794. It uses geometric-phase, constant-amplitude vectors at the midpoint of the largest exact safe interval, not the optimal eigenvector. Its finite bank certificates are valid when their negative signs are certified. The [S156 result](https://github.com/eliottcassidy2000/each-problem/commit/7d50a159bdfc0d4c76d888c67da464a02975ed25) gives exact first negative Toeplitz degree N+11 on V_N={N+2,...,N+14}. We now calculate the intrinsic overhead of the *Fejér-vector restriction*, not just a numerical peak delay.

## 1. Exact one-unit bracket for the best Fejér phase

For N≥100 let M=N+8, c=6/7 and a=sin(π/7)/π. Define
```
alpha = 26a/(26a−c) = 1.3135463627...
C_N = sum_{s=−6}^6 cos(πs/M)
beta_N = 2a C_N/(2a C_N−c).
```
Let d_F(N) be the first degree with a negative normalized Fejér quadratic form at *some* center x (any center allowed). Then
```
floor(alpha M) ≤ d_F(N) ≤ floor(beta_N M)
0 < (beta_N−alpha)M < 32/M < 1.
```
The upper bracket comes from one explicit phase x=1/(2M), which is a strict-safe time.

**Proof.** Write n=d+1. The formula in the source is Q_n(x)=c+2Σ_{k<n}(1−k/n) hat F(k)cos(2πkx). In the first-harmonic range N+15≤n≤2(N+2), precisely the 13 frequencies N+2,...,N+14 contribute coefficient a. Therefore for every x,
```
Q_n(x) ≥ c−26a(1−M/n).
```
For n<N+15 no negative sign is possible at N≥100: the sum of the positive weights of the at most 13 contributing modes is ≤13·12/(N+14), so even taking all cosines −1 leaves the form positive using a<1/7. In the full first-harmonic range negativity requires n>alpha M, proving the lower bracket.

For x=1/(2M), cos(2π(M+s)x)=−cos(πs/M). Since the cosine is even and the odd weighted sum of s cancels exactly, the source quadratic form reduces to
```
Q_n(1/(2M)) = c−2a C_N(1−M/n).
```
Hence it is negative iff n>beta_N M. The proposed upper degree lies within the first-harmonic range: for N≥100, beta_N<1.4 by 0.137<a<0.139 and C_N≥13−91π²/M². The value at the proposed n is indeed negative.

To bound the bracket width, set b=26a and b_N=2a C_N. Since Σs²=182 and 1−cos u≤u²/2, 0<b−b_N≤182aπ²/M². Consequently
```
(beta_N−alpha) M = c(b−b_N)M/[(b−c)(b_N−c)] < 32/M
```
using 0.137<a<1/7, π<22/7, b−c>2.7 and b_N−c>2.6 for M≥108. This proves the one-unit bracket, with no floating eigenvalue comparison. The strict sign of the chosen coefficient vector is analytic, even though the source's finite bank used floating arithmetic.

In particular the ratio of the best Fejér degree to the true Toeplitz exit degree tends to alpha, about 1.31355. The limiting overhead is 31.35%, and its absolute cost grows linearly with N. For the covering subfamily N≡0 mod360360, qdiv remains exactly15.

## 2. The source's largest-safe-component midpoint has the same leading delay

The preceding upper bound uses a deliberately chosen center, not necessarily the midpoint selected in S157. Nevertheless the actual S157 strategy has the same asymptotic degree.

The first strict-safe interval includes (δ/(N+2),(1−δ)/(N+14)), of length
```
W_0=6(N+1)/[7(N+2)(N+14)].
```
Every component is contained in an individual safe interval for each speed v; such an interval has length (6/7)/v. Let a largest component have midpoint x_*. Its length is ≥W_0. Relative to the midpoint of the containing individual arc, the phase vx_* is displaced from 1/2 mod1 by at most (6/7−v W_0)/2. Since v≥N+2 this is ≤39/[7(N+14)]. Thus all 13 cosines at x_* are −1+O(N^−2), with a uniform explicit bound 1−cos(2π·39/[7(N+14)])≤2π²(39/[7(N+14)])². Substituting into the Fejér sum shows that once n exceeds alpha M+O(1/M), its quadratic form is negative, for all sufficiently large N. The lower bound from section1 applies to every x. Therefore the first degree at any largest-component midpoint is alpha M+O(1), not N+O(1).

Numerical display check (the rigorous result is the analytic bracket):
| N | true first negative Toeplitz degree | best Fejér degree bracket |
|---:|---:|---:|
|100|111|141–142|
|200|211|273|
|1,000|1,011|1,324|
|360,360|360,371|473,360|

The proof separates two phenomena that a finite Fejér scout conflates: moving Fourier support to high frequency causes a genuine degree delay for every vector, but insisting on constant amplitudes introduces an additional asymptotic factor. The 20-nonzero-coefficient rational vector from S156 removes this extra cost. A future uniform reduced-residual certificate might measure the number of marked bands or nonzero coefficients rather than their maximum index. This is a quantitative comparison of dual certificates, not a counterexample to LRC14 or a statement about all reduced covering residuals.
