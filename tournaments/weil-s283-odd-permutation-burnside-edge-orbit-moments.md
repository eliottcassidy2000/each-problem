# S283 / transfer 653 — first two asymptotic moments of the odd-permutation edge-orbit register

Source stable S249, November 10, chronological index5300 (653/5415), frozen source pin 7aa86d85a019c1b5744e217af7c38e608234b470. Read [whole synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/SYNTHESIS.md) and [connected Burnside compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sequence_gf_20261110/burnside/README.md). The source expands the A000568 Burnside series at q=1, where permutations with odd cycles are uniform. We keep that ensemble, not the q=2 tournament-class bias.

## Theorem

For a uniformly random permutation of n names all of whose cycles have odd length, let K be its cycle count and L_i its cycle lengths. The edge-orbit count is
E_n=(n-K)/2 + S, S=sum_(i<j) gcd(L_i,L_j).
Then
* E[E_n]= n/2 + (log n)^3/(6π²)+O(log² n);
* Var(E_n) ~ n/2;
* nevertheless (E_n-n/2)/sqrt(n) → 0 in probability.

Thus the variance on its sqrt(n) scale is nonzero while the centered law degenerates: rare large common cycle divisors carry the quadratic mass. This is an exact obstruction to inferring a Gaussian from the first two q=1 marking layers. It is not a statement about uniform random tournaments, Hamilton counts, q=2 Burnside weighting, or prime-gap asymptotics.

## 1. Factorial moment ledger

Let m=floor(n/2), a_n=[x^n]sqrt((1+x)/(1-x))=c_m=binom(2m,m)/4^m. By the cycle-index exponential formula, any ordered collection of distinct named cycles of lengths l_1,...,l_t (odd) has aggregated expectation a_(n-s)/(a_n prod l_i), where s=sum lengths and coefficient zero if s>n. This also applies when lengths coincide, because one is counting ordered distinct cycles, not distinct lengths.

Write H_o(k)=sum_{i=1}^k 1/(2i-1). The two odd-length convolution is sum_{u+v=2k,u,v odd}1/(uv)=H_o(k)/k. Divisor expansion gcd(a,b)=sum_{d|a,b} φ(d) gives
E S = (1/2) sum_{d<=m,d odd} φ(d)/d² sum_{k<=m/d} (H_o(k)/k) c_(m-dk)/c_m.
This is the source's first connected edge contribution after convolution.

## 2. Mean, including the coefficient of log³

Elementary central-binomial estimates give r_m(j)=c_(m-j)/c_m <=C sqrt(m/(m-j+1)), and for j<=m/2, r_m(j)-1=O(j/m). The latter also follows by taking logarithms of the product of m/(m-1/2) successive ratios. Put
W_j=(1/j) sum_{d|j,d odd} [φ(d)/d] H_o(j/d)=O(log(2j) τ(j)/j).
Then replacing all r_m(j) by 1 in the mean costs O(log² m). Indeed for j<=m/2 the error is bounded by O((log m)/m sum_{j<=m} τ(j))=O(log² m). For j>m/2 use W_j=O((log m)τ(j)/m). The standard elementary divisor hyperbola split gives sum of τ(j) on any interval of length H inside [1,m] at most O(H log m+sqrt m), by counting divisors <=sqrt m and their paired divisors. On dyadic bands m-j+1 in [2^l,2^(l+1)), summing τ(j) r_m(j) by that estimate gives O(m log m). Multiplying back by log m/m gives O(log² m).

The remaining unweighted sum is
(1/8) sum_{d odd<=m} φ(d)/d² log²(m/d)+O(log² m),
because H_o(k)=1/2 log k+O(1). By φ(d)/d=sum_{c|d} μ(c)/c and the odd harmonic sum,
sum_{d odd<=x} φ(d)/d²=(4/π²)log x+O(1).
The coefficient is (1/2)sum_{c odd} μ(c)/c²=(1/2)(1-1/4)^(-1)/ζ(2). Partial summation now gives E S=(log m)^3/(6π²)+O(log² m). Replacing m by n inside log has only the permitted O(log² n) effect. The cycle-count expectation is O(log n): split the lengths at n/2 and use the same central-binomial ratio bound on the remaining harmonic sum. This proves the stated mean.

## 3. Variance: the repeated physical cycle pair dominates

Squaring S separates identical indexed cycle pairs, pairs sharing exactly one cycle, and disjoint pairs. The identical-pair contribution is
T_n=(1/2) sum_{d odd<=m} J_2(d)/d² sum_{k<=m/d} (H_o(k)/k) r_m(dk),
where J_2(d)=d² prod_{p|d}(1-p^-2) and gcd²=sum J_2. The other terms are o(n), as shown below. This is literal overlap accounting, not independence of the cycle counts.

For fixed k, the odd restricted mean of f(d)=J_2(d)/d² is
sum_{d odd<=Y} f(d)=4Y/(7ζ(3))+O(1).
Proof: f(d)=sum_{c|d} μ(c)/c², count odd multiples of odd c to obtain Y/2 sum_{c odd} μ(c)/c³+O(1). Partial summation (or a Riemann sum away from the endpoint) therefore yields
(1/m) sum_{d odd<=m/k} f(d) r_m(dk) → 8/(7ζ(3) k).
The endpoint singularity is harmless: f<=1, and the last epsilon fraction of the sum contributes O(sqrt(epsilon)/k +1/sqrt m), by comparison with an integral plus the last term O(sqrt m). The same estimate gives a uniform bound O(1/k+1/sqrt m) for the normalized full sum. Since H_o(k)=O(log(2k)), the tail after truncating at k>K is O(log K/K+log² m/sqrt m). Thus
T_n/n → 2/(7ζ(3)) sum_{k>=1} H_o(k)/k² = 1/2.

For self-contained evaluation of the sum, integration of the geometric series gives
sum H_o(k)/k² = integral_0^1 (ζ(2)-Li_2(x²))/(1-x²) dx
= integral_0^1 [log²(1-x)-log²(1+x)] dx/x.
Integration by parts gives the second equality. Put I_- and I_+ for these two log-square integrals. Substitute x=1-exp(-t) in I_- to get 2ζ(3). For I_+-I_-, integrate the analytic function log²(1+z)/z along the upper unit semicircle (use inward limiting radii/indent at -1; endpoint logarithmic singularity is integrable). Taking the real part of minus the arc integral yields
I_+-I_- = integral_0^π θ log(2 cos(θ/2)) dθ
= sum_{j>=1} [(-1)^j-1]/j³ = -(7/4)ζ(3).
The Fourier expansion log(2 cos(θ/2))=sum (-1)^(j-1) cos(jθ)/j may be Abel-regularized inside the circle; integrate θ cos(jθ) explicitly before taking the limit. Hence the needed sum is 7ζ(3)/4.

To bound the distinct pair contributions, use the universal ratio a_(n-s)/a_n<=C sqrt(n). The unrestricted (without total-length restriction) weighted pair-mark sum is O(log³ n) by the mean calculation with the ratio replaced by one. Disjoint pairs thus contribute O(sqrt(n) log^6 n). For pairs sharing one cycle, use two divisor labels d,e; the shared cycle length is divisible by lcm(d,e). Their weighted sum before the ratio is at most
O(log³ n) sum_{d,e<=n} 1/lcm(d,e)=O(log^6 n),
since sum gcd(d,e)/(de)=sum_{f<=n} φ(f)/f² (sum_{u<=n/f}1/u)^2=O(log³ n). The same ratio bound proves o(n). All omitted orientation/multiplicity constants are absolute because only the three indicated overlap types occur.

(E S)^2=O(log^6 n)=o(n), hence Var S~T_n~n/2. Also E[K²]=O(sqrt(n)log² n)=o(n) by the factorial cycle formula and the same ratio bound. Cauchy–Schwarz bounds Cov(S,K)=o(n). Consequently Var E_n~n/2. Finally E|E_n-n/2|<=E S+E K/2=O(log³ n), so Markov implies convergence to zero after sqrt(n) scaling. There is no contradiction: the squared scaled deviations are not uniformly integrable.

## Numerical replay (not used for proof)

Using the exact coefficient formula above with floating-point central-binomial ratios and integer totient/Jordan sieve; n upto65536:
[
  {
    "n": 128,
    "crossMean": 9.868427252467669,
    "logCubicRatio": 0.08639277831979986,
    "samePairSecond": 59.14004908953249,
    "secondOverN": 0.4620316335119726
  },
  {
    "n": 1024,
    "crossMean": 20.070810697504655,
    "logCubicRatio": 0.06026824313946541,
    "samePairSecond": 495.4003626485669,
    "secondOverN": 0.4837894166489911
  },
  {
    "n": 8192,
    "crossMean": 35.43044649502497,
    "logCubicRatio": 0.04842506198507783,
    "samePairSecond": 4080.7905669821102,
    "secondOverN": 0.4981433797585584
  },
  {
    "n": 65536,
    "crossMean": 56.2092830322884,
    "logCubicRatio": 0.041207068030390044,
    "samePairSecond": 32629.25347906354,
    "secondOverN": 0.4978828961038748
  }
]
The cross mean converges slowly on the cubic log scale; the second repeated-pair coefficient approaches 1/2 already here. The proof is independent of the fitted numerical values.

Three archived lenses: [the variance vs local counts ledger](https://github.com/eliottcassidy2000/math/commit/45ed1ca5fd8324ebcdd4b3a31d69c9192aad8252), [the connected overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [the moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301). The peer's [named cyclic homogeneous path polynomial](https://github.com/eliottcassidy2000/each-problem/commit/b49d1900424242b3e331df9f967fd5ebf751d921) illustrates why the repeated-pair register is separate from a global count. A sharper next project: probability tail at gcd magnitude x and its dependence on x/n, or a typical rather than mean normalization. No claim of literature priority or global Burnside count shortcut.
