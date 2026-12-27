# Pass 1042 — An actual harmonic tournament zeta, its lattice poles and the loss of cancellation

Source [Opus S143](https://github.com/eliottcassidy2000/math/commit/6242eea8384362c4146a4572e61ff3ec9ea49054), 2026-03-21, index 778/raw 779. The archive noticed 945=5H(Paley7) and proposed a harmonic/OCF analogy. We separate that integer coincidence from a genuine analytic zeta associated with a skew tournament spectrum, and derive its critical behavior. The preserved input is the [lexicographic spectral law, THM-4755](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/01-canon/theorems/THM-4755-blow-up-gains-skew-spectrum-lexicographic-law-ternary-tower.md); the Mellin and critical-window results below are the new deductions.

## 1. Carousel zeta versus the regular lexicographic tower

For a regular tournament B on b≥3 vertices let a_i>0 be its nonzero normalized skew singular values, counting both signs of each conjugate pair: a_i=sigma_i/b. Set M_B(s)=sum_i a_i^s, an entire finite exponential polynomial, and n=b^d. The normalized skew of the d-fold lexicographic tower B^[d] has exact nonzero singular list
```
a_i b^{-j} with multiplicity b^j, j=0,...,d−1.
```
Indeed on the constant-vector space in each fiber the matrix is the founder skew multiplied by fiber size; on the complement each fiber contributes its own skew because regularity kills the all-ones vector. Iterate and normalize. Thus the finite spectral zeta and its infinite-depth limit are
```
Z_d(s)=M_B(s) sum_{j=0}^{d−1} b^{(1−s)j}
Z_B(s)=M_B(s)/(1−b^{1−s}), Re(s)>1.
```
The convergence threshold is exactly Re(s)=1 in the absolute summability sense. The formula meromorphically continues to C, with potential simple poles at s=1+2pi i k/log b (some nonreal ones may cancel); a genuine pole at 1 has residue M_B(1)/log b and finite part M_B'(1)/log b+M_B(1)/2.

In contrast the balanced carousel's limiting skew spectrum consists of two copies of 2/[pi(2j−1)] for j≥1, as in the [prior determinant envelope](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/hadamard_carousel_hamilton_determinant_exact_20261212.md). Its zeta is
```
Z_car(s)=2(2/pi)^s (1−2^{-s}) zeta(s).
```
Its pole at 1 has residue 2/pi and finite part (2/pi)(EulerGamma+log(4/pi)). This is a literal harmonic occurrence, with no analogy required. In particular Z_car(6)=2/15 from zeta(6)=pi^6/945. For the doubly regular Paley7 founder the six nonzero a_i equal 1/sqrt(7); hence Z_B(6)=49/2801 and the finite founder's read is 6/343. Although H(Paley7)=189 and 945=5*189, the spectral harmonic calculation does not identify those numbers. The two operators have different moments and different pole structures.

## 2. Log-periodic critical counting, and a sharp distinction lost by the pole order

Define N_B(x) as the number of nonzero limiting singular values ≥x, including multiplicity. For x≤min_i a_i,
```
N_B(x) = sum_i [b^(1+floor(log_b(a_i/x)))−1]/(b−1).
x N_B(x) = P(log_b(1/x))−x*(number of a_i)/(b−1)
P(y)=sum_i a_i b^(1−{y+log_b a_i})/(b−1).
```
This follows by summing each geometric multiplicity ladder with the endpoint included. The bounded positive phase P is periodic of period 1, is strictly decreasing on each open continuity interval, and has positive upward jumps. It cannot be constant, hence x N_B(x) has **no ordinary limit** as x→0, even though its mean over a full logarithmic period is exactly M_B(1)/log b (integrate b^{−u} over 0≤u≤1). The carousel instead satisfies xN_car(x)→2/pi. A shared zeta pole order does not determine the physical counting asymptotic.

For Paley b where all a_i=1/sqrt(b), P has just one jump per period and
```
liminf xN_B(x)=1/sqrt(b)
limsup xN_B(x)=sqrt(b)
mean over log period=(b−1)/(sqrt(b) log b).
```
So Paley7's singular tail has amplitude ratio 7, not a smooth harmonic constant. This contrasts directly with the carousel despite their both being regular.

There is also an exact nonstationary periodic generalization. Let B_1,...,B_L be regular founders of orders b_j, repeated periodically, let q_j=prod_{i<j} b_i and Q=prod_j b_j. Then
```
Z_periodic(s) = [sum_{j=1}^L q_j^(1−s) M_(B_j)(s)]/(1−Q^(1−s)).
```
Its real residue is sum_j M_(B_j)(1)/log Q; poles are on the longer period lattice, subject to numerator cancellation. Grouping L identical levels leaves the zeta unchanged by the geometric identity, so a radix cannot be inferred solely from a redundant period presentation.

## 3. Critical Rényi window

Normalize the squared singular values of B^[d] by their total mass 1−b^{-d} (the exact normalized Frobenius norm squared for a sign matrix). For positive alpha different from 1, the entropy is exactly
```
H_alpha(d) = [log Z_d(2alpha)−alpha log(1−b^{-d})]/(1−alpha).
```
Thus alpha>1/2 has a bounded limit (with alpha=1 by continuity or direct entropy sum); alpha<1/2 gives (1−2alpha)/(1−alpha) log n+O(1). At alpha=1/2 there is the logarithmic-critical law
```
H_(1/2)(d) = 2 log d + 2 log M_B(1) − log(1−b^{-d}).
```
The moving-order transition is exact at scale 1/d. If alpha_d=1/2+u/(2d) for fixed real u, then (uniformly for u in compact intervals)
```
H_(alpha_d)(d)=2 log d+2 log[M_B(1) phi(u log b)]+o(1),
phi(v)=(1−exp(−v))/v, phi(0)=1.
```
The geometric sum divided by d is its Riemann-sum approximation, converging uniformly to phi; M_B(1+u/d) tends to M_B(1). This shows where the half-order threshold and the crossover really come from, not from assigning one unrelated constant to every cycle length.

## 4. The alternating OCF need not cancel

Take the transitive tournament on vertices 1,...,n and reverse only the arc 1→n. For n≥3 it is strong. Every directed cycle uses n→1 and a strictly increasing list of interior vertices. Every odd cycle uses an odd number of interior vertices, so there are exactly 2^{n−3} distinct directed odd cycles, all intersect. The odd-cycle conflict independence polynomial is exactly 1+2^{n−3}u, and the standard odd-cycle formula gives
```
H=I(2)=1+2^(n−2),  I(−2)=1−2^(n−2)=2−H.
```
Therefore I(−2)/I(2)→−1 on strong tournaments, despite arbitrarily large H. The alternating harmonic cancellation cannot be inferred for OCF. Also the archived cycle routine stops after one cycle on each support and must not be used for full OCF multiplicities. The k-nacci width sum is 2−phi, whereas the sum of depths is bigger than sum_{p≥2}2^{-p}=1/2, so these two sums are not interchangeable.

## Exact replay

Direct integer matrices for the ordered lexicographic powers of C3 (d=1..4), the 5-site cyclic interval (d=1..2), and Paley7 (d=1..2) were evaluated for trace(−S²)^k, k=1..4. All 32 comparisons agree with the predicted integer formula
```
sum_{j=0}^{d−1} b^(j+2k(d−1−j)) trace(−S_B²)^k.
```
For example C3^[3] has traces 702,122634,28816398,6976758906; Paley7^[2] has 2352,707952,242136048,83047824048. Reproduction: generate S by the first differing lexicographic digit; multiply matrices over the integers; compare. The entropy and pole laws follow algebraically from this spectrum, not from extrapolating the checks.

## Archive lenses

- [THM-4755 finite lexicographic gain and skew spectrum](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/01-canon/theorems/THM-4755-blow-up-gains-skew-spectrum-lexicographic-law-ternary-tower.md): existing factorization, now transferred to complex-order zeta and real counting.
- [Hadamard carousel determinant envelope](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/hadamard_carousel_hamilton_determinant_exact_20261212.md): the cotangent-limit moments are the true odd-harmonic zeta.
- [Pi synthesis S89c](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/pi_synthesis_89c.out): finite Paley Hamilton counts corroborate 189 but do not establish an equality of zeta functions. The current exact counterexample to automatic OCF cancellation keeps the actual support conflict instead.

Weil's moving asymmetric Poisson/Bessel crossover is a useful parallel: a finite-scale transition can be missed by reading only a fixed-order limit. Next question: can a nonperiodic sequence of founders of bounded sizes smooth the physical singular counting log-periodicity into a genuine constant, or is a uniform gap between jumps unavoidable? This concerns the explicit regular lexicographic family, not unrestricted Hamilton extremality, Riemann hypothesis, or an absolute shtuka.
