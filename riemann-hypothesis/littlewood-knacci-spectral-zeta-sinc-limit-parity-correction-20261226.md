# The k-nacci spectral zeta has a sinc limit, not a Riemann-zeta limit

Transfer 870/5413 index 606/raw 607: [Opus March 16 S90t](https://github.com/eliottcassidy2000/math/commit/958f5c2d7f3318a3029d96bfb5638db980016b34), including [famous_problems_s90t.py](https://github.com/eliottcassidy2000/math/blob/958f5c2d7f3318a3029d96bfb5638db980016b34/04-computation/famous_problems_s90t.py). The source numerically observes negative inverse traces and asks whether larger k-nacci spectra approximate the zeta/eta function. It also asserts that a finite spectral zeta has all zeros on a line; that is false. We determine its actual locally uniform analytic limit and the parity-dependent zero migration.

## 1. Normalize the branch correctly

Let p_k(lambda)=lambda^k−lambda^(k−1)−...−lambda−1, and let

    Z_k(s)=sum_{p_k(lambda)=0} exp(−s Log(lambda)),

where Log uses the principal argument in (−pi,pi] at each eigenvalue, counted with multiplicity. The reciprocal roots w=1/lambda satisfy

    1−w−...−w^k=0,
    w^(k+1)−2w+1=0,

where the root w=1 of the second equation is spurious. In the reciprocal chart the negative real w, when present, has log argument **−pi**, since the source took −Log(lambda). This sign will affect the finite part but not the leading limit. Taking the opposite branch on the single negative real root conjugates the real-axis values and reverses the imaginary correction.

Define f(s)=sin(pi s)/(pi s), with f(0)=1. All statements below are locally uniform on the complex s-plane.

## 2. Exact asymptotic and two finite parts

For integers k→infinity,

    Z_k(s)=k f(s)+C(s)−i*1[k even]*sin(pi s)+O_K(1/k),

where K is any compact set of s, and the entire analytic finite part is

    C(s)=2^(−s)−1
         +s[log(2) f(s)−sum_(m>=1) f(s−m)/(m 2^m)].

In particular Z_k(s)/k tends to the sinc function. Subtracting the linear term leaves two limits, differing by −i sin(pi s) if the degree parities differ. Both the leading term and the finite parts are entire; neither is the Riemann zeta or Dirichlet eta function. Coarse root equidistribution near the unit circle is classical (see, for instance, the deterministic criterion in [Hughes–Nikeghbali](https://arxiv.org/abs/math/0406376)); the explicit finite part and rootwise parity correction use the special structure of this polynomial.

### Proof: one inner root and a contracted angular grid

Use the index set J_k={−floor(k/2),...,floor((k−1)/2)} and theta_j=2pi j/k. For every such j define a root by

    w_j=exp(i theta_j+ell_j/k),
    ell_j=Log(2−exp(−i theta_j−ell_j/k)).

For sufficiently large k, the map on the right sends the closed disk |ell|<=2 to itself and is a contraction with constant O(1/k): its logarithm argument lies in a disk about 2 of radius exp(2/k)<1.1, wholly in the right half-plane, and the derivative has modulus <=exp(2/k)/(k(2−exp(2/k))). Hence the fixed point is unique, uniformly in j. It satisfies

    ell_j=log(2−exp(−i theta_j))+O(1/k).

Exponentiate the fixed-point identity and use exp(i k theta_j)=1 to get w_j^k=2−1/w_j, so every w_j solves the reciprocal polynomial of degree k+1. Their angular deviations are <1/k; adjacent grid points are 2pi/k apart, so the k roots are distinct. At the possible endpoint theta=−pi the fixed point is real by conjugation and supplies the prescribed negative-real branch; the other grid roots cannot cross the branch boundary. At j=0, ell=0 and w=1, the spurious root.

The one remaining root w_0^inner lies in (1/2,.6) for k>=3 by the intermediate value theorem on w^(k+1)−2w+1. It is distinct from the grid roots for large k and satisfies w_0^inner=1/2+O(.6^k). This accounts for all k+1 roots, including the extraneous 1, without assuming anything about spectral pictures.

Uniformly on a compact set of s,

    exp(s Log w_j) = exp(i s theta_j)
                     [1+(s/k)log(2−exp(−i theta_j))+O_K(1/k²)].

Here Log w_j denotes the reciprocal branch specified in section 1. Summing the errors over k roots is O_K(1/k). Remove the spurious 1 and add the inner term 2^(−s)+O_K(.6^k). Thus

    Z_k(s) = grid_sum(s)
            + (s/k) sum_j exp(i s theta_j) log(2−exp(−i theta_j))
            + 2^(−s)−1+O_K(1/k).

The geometric sum is sin(pi s)/sin(pi s/k) for odd k, multiplied by exp(−i pi s/k) for even k, with removable points given by continuity. On compact s the odd sum equals k f(s)+O_K(1/k), and the even one equals k f(s)−i sin(pi s)+O_K(1/k). The remaining sum divided by k is the Riemann integral with error O_K(1/k), since the continuously differentiated integrand on [-pi,pi] has uniform derivative bounds; no periodic endpoint equality assumption is required. The expansion

    log(2−exp(−i theta))=log(2)−sum_(m>=1) exp(−i m theta)/(m 2^m)

is uniformly absolutely convergent, so its integral against exp(i s theta)/(2pi) is exactly the series in C. This proves the claim.

## 3. Off-line zeros and the actual migration law

For every fixed positive integer m, and all sufficiently large k, Z_k has exactly one zero s_(k,m) in a sufficiently small fixed disk about m, with

    s_(k,m)=m+(-1)^m m/k+O_m(k^(-2)).

Proof: f has a simple zero at m with f'(m)=(-1)^m/m. The expansion and Rouche on such a disk give uniqueness, and on a radius O(1/k) circle give the O(1/k) displacement; expanding again gives the coefficient because C(m)=-1. For odd k conjugation symmetry forces the unique nearby zero to be real. For even k the branch seam produces the sharper transverse law

    Im(s_(k,m)) = (-1)^m pi m²/k² + O_m(k^(-3)).

Indeed the even polynomial has exactly one real negative reciprocal root w_- for sufficiently large k; put R_k(s)=Z_k(s)+i exp(s log|w_-|)sin(pi s). R_k is real on the real axis, with a real zero rho_k near m and the same first displacement. Hence sin(pi rho_k)=pi m/k+O(k^-2), and R_k'(rho_k)=k f'(m)+O(1) by uniform analyticity (Cauchy estimates on a larger compact set). The imaginary correction has size O(1/k) at rho_k; another local Rouche comparison on a radius O(k^-2) circle gives s_(k,m)−rho_k=O(k^-2). Taylor expansion then yields

    s_(k,m)−rho_k =
      i exp(rho_k log|w_-|) sin(pi rho_k)/R_k'(rho_k)+O_m(k^-3).

Since |w_-|=1+O(1/k), the asserted coefficient follows. If one instead chooses principal logs of reciprocal eigenvalues, the transverse sign reverses.

Equivalently all zeros in any fixed compact region away from integers eventually disappear; those near any nonzero integer approach that integer, with a real shift of order 1/k. Negative integers have the same expansion with first displacement −C(m)/[k f'(m)] and C(−j)=2^j−1. The full zero distribution at heights growing with k is not claimed.

The finite-line assertion is false already at k=3: Z_3(0)=3 and Z_3(1)=−1, while Z_3 is real for real s, so a zero lies strictly between 0 and 1. (The later archive independently established the full cubic ray classification; see [golden branch three-ray spectral zero law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/golden-branch-uniform-three-ray-spectral-zero-law.md).) The present theorem concerns the growing-degree limit, distinct from that fixed-degree theorem and from RH.

## 4. Integer traces, finite numerical check and other source safeguards

Newton identities for w^k+w^(k−1)+...+w−1 show exactly

    Z_k(j)=−1 for 1<=j<k,
    Z_k(k)=2k−1.

The finite part above reproduces each fixed positive integer (the m=j term of the series cancels 2^(−j)) and gives Z_k(−j)=2^j−1 for fixed j<k, agreeing with the familiar forward Newton traces. No assertion about the ordinary zeta at those arguments follows.

Numerical illustration: construct the fixed-point grid by 20 complex iterations, evaluate the actual finite exponential sum and Newton-solve near positive integers. This was run for both endpoint branches and degrees 31,32,63,64,127,128,255,256,511,512,1023,1024. For the source branch the m=1,2,3 rows at k=1024 have

    k(Re(s)−m): −.9974164598, 1.9967401582, −2.9861385843
    k² Im(s):  −3.125720683, 12.565128923, −28.079373741

approaching exactly −1,2,−3 and −pi,4pi,−9pi. Residuals below 1.2e−13 in these displayed rows; floating-point illustration, not the analytic proof.

Reproducible grid and evaluation (Python):

```python
import cmath as c
from math import pi
def logs(k):
    w=.5
    for _ in range(30): w=(1+w**(k+1))/2
    out=[c.log(w)]
    for j in range(-(k//2),(k-1)//2+1):
        if j==0: continue
        theta=2*pi*j/k
        L=0j
        for _ in range(20):
            L=c.log(2-c.exp(-1j*theta-L/k))
        out.append(1j*theta+L/k)
    return out
for k in (31,32,127,128,511,512,1023,1024):
    L=logs(k)
    for m in (1,2,3):
        s=m+(-1)**m*m/k
        for _ in range(9):
            s-=sum(c.exp(s*l) for l in L)/sum(l*c.exp(s*l) for l in L)
        print(k,m,k*(s.real-m),k*k*s.imag)
```

Some other source statements are worth guarding against:
- Collatz on the Cayley coordinate is exactly half the logarithm of actual state. Haar odd residues have expected halving exponent 2, so the large-state mean logarithmic loss is log(4/3)/2≈.14384 nats per accelerated step, not the exact cancellation obtained by substituting log2(3). Neither a Haar average nor rationality of an idealized logarithmic drift proves universal convergence.
- The archived polynomial-time simplicial ranking recognition is distinct from computing exact H or editing to the target class; we already gave the [strong-input repair hardness](https://github.com/eliottcassidy2000/each-problem/commit/53939295c6e1de73a4a8c3ec2db116925c49a5b6).
- The bordered Paley construction needs diagonal signs and a compatible border: for DRT skew matrix S, S1=0 and S²=J−nI, hence H=[[1,1^T],[-1,I+S]] satisfies HH^T=(n+1)I. This is not a general maximum-H theorem and not a proof of the Hadamard conjecture.
- The two displayed angular clocks are not an unrestricted Lonely Runner model. Indeed the tribonacci conjugate angle is irrational as a fraction of pi: its irreducible cubic has discriminant −44 and splitting field with S3 group, whose only nontrivial abelian subfield is Q(sqrt(−11)). If lambda_c/conj(lambda_c) were a root of unity, its cyclotomic subfield would be abelian of degree at most 2, so it could only be ±1 in this field (neither Q(i) nor Q(sqrt(−3)) embeds). Neither is possible for the nonreal, nonpurely imaginary pair. The discrete relative phase against frequency 1/2 is therefore dense, with distance supremum 1/2. This is elementary two-clock density, not the k-runner conjecture.

## Cross-index

* [Historical Riemann-zeta tournament reflection](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/riemann-zeta-tournament.md) separates Newton traces from forbidden Hamilton values. The present analytic continuation supplies a different actual limit.
* [Golden branch uniform three-ray zero law](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/golden-branch-uniform-three-ray-spectral-zero-law.md) treats the fixed cubic; this transfer treats k growing.
* [Prime-free spectral sampling second order](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/grh_prime_free_spectral_sampling_second_order_20261211.md) distinguishes finite spectral measures and actual analytic prime information; here the explicit angular grid has no prime-sensitive residual.
* [Sharp Cayley-filter audit](https://github.com/eliottcassidy2000/each-problem/commit/63df16533e528f1abd01d2895c8903d7d383f841) uses the same conjugate pair for a different (fixed-degree stable inverse) purpose. The logarithmic branch cannot be discarded for complex powers.

Searched math, each-problem and the supporting repos for k-nacci spectral zeta/equidistribution and finite exponential zeros; earlier cubic and Newton results are credited. The compact-uniform finite part and parity-dependent migration are the extension, not an assertion of historical priority for root equidistribution. No Collatz, RH, P versus NP, full Hadamard, or general Lonely Runner solution is asserted.
