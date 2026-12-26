# Pass 509 — Exact multiplicity distribution of canonical first-gap spectra

Source [Death-star S59g, THM-1287](https://github.com/eliottcassidy2000/math/commit/c90c87fd8c810cbf9943c3d78bb6a4c35a86b287), manifest index 4220, confirms D=12 at N=9699691 by ghost scan and no off-progression D=9 instance among 1399 cases. The [canonical all-order gate](https://github.com/eliottcassidy2000/each-problem/commit/e23ac2adaea5b494491f773d9ce5cb0f088f9363) proves the D=9 necessity globally and also describes the other multipliers, not just slack-one rungs. The new result here counts all rungs at each order and across orders.

Let q=N-1>=3, p the first prime not dividing q, K(q) the number of integer D>=2 giving a strict first-gap value for {1,...,q-1,q+1,Dq}. By the canonical gate, 3D/2<p<2D. For p=2,3 there are no D>=2. For p>=5, p=6k±1 and the number of integers D in (p/2,2p/3) is exactly k, or floor((p+1)/6). Heights D/(Dq+p) are strictly increasing, so count distinct values. Define P_k=product of primes strictly less than 6k-1. Then for every k>=1
```
K(q)>=k  iff  p>=6k-1  iff  P_k divides q.
```
This is a nested primorial condition, even if 6k-1 is composite (no primality of that endpoint is required).

For integer X>=3, because q=1,2 contribute zero, the exact counts among 3<=q<=X are
```
#(K>=k)=floor(X/P_k)
#(K=k)=floor(X/P_k)-floor(X/P_(k+1))   (k>=1)
sum K = sum_(k>=1) floor(X/P_k).
```
Only finitely many summands are nonzero. The limiting density of orders with a canonical gap is 1/6, not a thinner band. Conditional on a nonempty canonical spectrum, the entire multiplicity tail is 6/P_k:
```
k     P_k                  conditional tail
1     6                    1
2     210                  1/35
3     30030                1/5005
4     9699690              1/1616615
5     223092870            1/37182145
6     200560490130         1/33426748355
```
In particular *exactly 34/35 in limiting proportion* of nonempty canonical orders have exactly one strict-gap value. More precisely at first missing prime 5, D=3 and density 2/15; at prime 7, D=4 and density 1/35. These account for 4/5 and 6/35 of the eligible orders respectively. The unconditional limit mean of K is sum 1/P_k (and conditional mean six times this). The series converges: grouping equal P_k by first missing prime p_j, each group has O(p_j) members, p_j<=2p_(j-1) by Bertrand's postulate, and p_j/P_k<=2/(product of primes preceding p_(j-1)). The latter is summable. This also justifies dominated passage from floor sums. No independent random-prime assumption.

For a fixed multiplier D, the density is the finite sum over primes 3D/2<p<2D of (1-1/p)/product_(ell<p) ell. This unifies the exact slack-one gate and the more general strict gap; if p=2D-1, that is the particular slack-one value, not a necessary condition for the multiplier D to have some first-gap value. E.g. D=10 opens at p=17 as well as p=19; q=30030 gives 10/300317. D=12 opens at p=19 or p=23. At the next archived rung p=29,q=223092870 the value 15/(15q+29)=15/3346393079 is exact by the canonical formula, correcting THM-1287's arithmetic typo 3346393064. No 3–6 hour ghost scan needed. D=15 also opens at p=23, as 15/145495373 on q=9699690.

## Replay
For q=3..1,000,000, compare first missing prime formula K with the five divisibility tests k=1..5: 4,999,990 exact tests with zero discrepancy. Histogram K=0,1,2,3 is 833332,161905,4728,33; weighted total 171460. Formula:
```python
from math import prod
pr=[2,3,5,7,11,13,17,19,23,29,31,37]
P=[prod(p for p in pr if p<6*k-1) for k in range(1,6)]
hist=[0]*8
for q in range(3,1000001):
    p=next(p for p in pr if q%p)
    K=max(0,(2*p-1)//3-p//2)
    hist[K]+=1
    assert all((K>=k)==(q%P[k-1]==0) for k in range(1,6))
assert hist[:4]==[833332,161905,4728,33]
```
Related [normalized gap quantiles](https://github.com/eliottcassidy2000/each-problem/commit/f8a38f208a42b731739ee6e00710981e5654ac22) weight D uniformly within a fixed order; the multiplicity law here instead weights orders, and so is generally not the same distribution. The new 1/35 conditional two-rung tail is an arithmetic consequence of the 5×7 primorial step, not a physical attention-model or tournament inference. Scope: canonical single-replacement class only; broader first-gap spectrum and unrestricted LRC remain open.
