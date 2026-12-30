# The primorial telescope: exact multi-gap likelihood moments, not prime-gap prediction

Transfer 676, [S116n26](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4). The archive's harmonic sieve metaphor correctly gives the finite product of residue densities, not the prime number theorem by itself. In particular excluding all multiples of small primes, without uniform control of actual large integer intervals and prime adjacency, cannot prove a prime-gap or Riemann-hypothesis assertion. We give a precise common observable across the marked all-gap law and multi-runner moment problems.

## All moments of the k-point likelihood

At prime p choose k independent uniform nonzero residues X_1,...,X_k, keeping the named anchor X_1, and observe differences g_i=X_i−X_1 (i≥2), with g_1=0. Relative to uniform measure on F_p^(k−1), the exact likelihood is
```
L_{p,k}(g)=p^(k−1)(p−d(g))/(p−1)^k,
d(g)=|{0,g_2,...,g_k}|.
```
There are exactly p−d legal anchor locations, and (p−1)^k named input tuples. The finite CRT difference law on the primorial is the product of these local likelihoods. This is precisely the finite singular-series factor (normalized by the one-point densities), not the distribution of consecutive prime gaps.

For any integer m≥1,
```
E_uniform[L_{p,k}^m]
 = p^((m−1)(k−1))/(p−1)^(mk)
   * sum_{j=1}^{min(m,p−1)} S(m,j)(p−1)_j (p−j)^(k−1),
```
where S are Stirling numbers of the second kind and (p−1)_j is a falling factorial. To prove it, raise the allowed-anchor count N=p−d to power m. Count ordered m-tuples of legal anchors; j distinct anchors, all nonzero, admit S(m,j)(p−1)_j assignments, and each of the k−1 uniform offsets may avoid precisely these j anchor-negatives. The probability is ((p−j)/p)^(k−1). This proves the formula and shows the mean is one.

In particular the second moment has a remarkably small two-anchor formula:
```
M2=t(1−t)^(-k)+(1−t)((1−2t)/(1−t)^2)^k,
t=1/p.
```
For fixed k as p→∞,
M2=1+binom(k,2)/p³+O_k(p^−4).
The p^−1 and p^−2 terms cancel exactly. Only collisions among the named offsets contribute at leading variance scale. The same ratio bank viewed as a one-point independent density would miss this anchor effect.

## Uniform tail, including growing k

For p≥2k≥4 the displayed second moment satisfies 1≤M2≤1+C k²/p³ for an absolute constant C. To see this without a fixed-k expansion, put u=t²/(1−t)². Taylor with remainder (kt≤1/2, t≤1/4) gives (1−t)^−k=1+kt+O(k²t²) and (1−u)^k=1−ku+O(k²u²). The product of the linear terms in M2 cancels up to O(kt³), proving the uniform bound.

For any Y≥2k and any finite upper cutoff Z, multiplying independent prime factors gives
```
E L_tail² ≤ exp(C k² / (Y−1)²)
TV(P_tail,U_tail) ≤ (1/2) sqrt(exp(C k²/(Y−1)²)−1).
```
Use the integer tail sum of p^−3 and Cauchy–Schwarz. The same bound passes to all p>Y by the L² martingale of normalized product densities. Thus for k=o(Y) the *entire high-prime CRT gap law* is close to uniform. Even an infinite prime bank can be approximated in TV for this exact probability model. For fixed k the limiting measure has L² density; it is equivalent to uniform on the admissible sector (all p≤k with d(g)<p). Indeed after these finitely many primes, every factor is positive, and E|L−1|=O_k(p^−2) by conditioning on whether any two of the k named offsets coincide. Almost surely the positive product converges to a nonzero value. This is absolute continuity on the CRT product, not a density claim in intervals of integers.

An additional exact sequential update, when adding one gap, is:
```
P(g_k=h | g_2,...,g_(k−1))
 = (p−|{0,g_2,...,g_(k−1),h}|)/((p−d_old)(p−1)).
```
Thus the full distinct-residue mark is the sufficient local condition for the next offset; a bank of unordered pair summaries does not replace it. This parallels the named runner barcode and the first-hit versus delayed-resonance distinction.

## Integer replay

Checked 19,834 offset tuples for p=2,3,5,7,11, k=2,...,5; all 80 moment identities m=1,...,4 hold as exact integers by multiplying through p^(k−1). Reproducible reference:
```python
from itertools import product
from math import prod
S=[[1]]
for m in range(1,5):
    S.append([0]+[(S[m-1][j-1] if j-1<len(S[m-1]) else 0)
                 + j*(S[m-1][j] if j<len(S[m-1]) else 0)
                 for j in range(1,m+1)])
for p in [2,3,5,7,11]:
    for k in range(2,6):
        N=[p-len(set((0,)+g)) for g in product(range(p),repeat=k-1)]
        for m in range(1,5):
            rhs=sum(S[m][j]*prod(p-1-i for i in range(j))*(p-j)**(k-1)
                    for j in range(1,min(m,p-1)+1))
            assert sum(n**m for n in N)==rhs
```

Three cross-archive lenses: [S116n26 harmonic telescope](https://github.com/eliottcassidy2000/math/commit/4f8d2b554c165752c0e773cf8179327b7fa6cca4), [Cayley finite joint register](https://github.com/eliottcassidy2000/each-problem/commit/6d541ba3dc0d8f774c7f4a848aa62783a54060af), [exact named Euler barcode](https://github.com/eliottcassidy2000/each-problem/commit/9946cd68e841d58f257194c2f782a479c592c37f). This extends the two-point singular-series moments to arbitrary marked tuple size by a count of common anchor fibers. Gauss's [Sylvester CRT warning](https://github.com/eliottcassidy2000/each-problem/commit/3ae6c6c21ee6b3b936803601f829137077044a71) is crucial: strong Haar/moment control on the CRT space does not force an integer survivor or prime adjacency. The physical integer first-hit problem remains separate. No PNT, RH, Gilbreath, twin-prime or maximal-gap proof is asserted.
