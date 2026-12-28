# Transfer 918: the succession polynomial has a uniform complex Poisson asymptotic

Historical [S17](https://github.com/eliottcassidy2000/math/commit/e547aabea0be972f59929548f3ad3092837e025c) defines F_n(x) as the generating polynomial of unit ascents on permutations without unit descents. Its commit changes only session metadata, so the result below is an independent derivation from the stated definition rather than a purported replay of absent code.

## Theorem
Uniformly for x in every fixed compact subset of C,
```
F_n(x)/n! = exp(x−2) [1+x/n − (x−2)(x−1)/n² + O(n^-3)].
```
Consequently these polynomials have no zero on any given fixed compact set for all sufficiently large n. If X_n counts unit ascents conditional on no unit descents, then
```
E[x^X_n] = F_n(x)/F_n(1)
         = exp(x−1) [1+(x−1)/n − (x−1)²/n² + O(n^-3)].
```
The conditional law is asymptotically Poisson(1), and the first two factorial cumulants are 1+1/n+O(n^-3), −3/n²+O(n^-3). Analytic compact uniformity justifies derivatives by Cauchy's formula. In particular the variance is 1+1/n−3/n²+O(n^-3). At x=2 the n^-2 term vanishes exactly in this asymptotic; at x=0 even the n^-1 term vanishes. No tribonacci trace coincidence is needed to explain the convergence.

## Run compiler
For each reference adjacency expand its factor as 1+(x−1)I_+−I_-. On a selected contiguous run of l edges, both orientations are possible and the sum of weights is w_l=(x−1)^l+(-1)^l. For s selected edges and r runs define
```
P_{s,r} = sum_{l_1+...+l_r=s, each >=1} product w_{l_i}.
F_n(x)/n! = sum_{0<=s<n} sum_{r<=min(s,n-s)}
            P_{s,r} (n−s)_r / [r! (n)_s].
```
Use the empty run convention P_{0,0}=1 and zero otherwise. Here (a)_b is falling factorial. Contracted runs leave n−s ordered units and the gaps place the runs in binom(n−s,r) ways.

Put z=x−2, so w1=z, w2=z²+2z+2, w3=z³+3z²+3z. Sort by defect d=s−r. The d=0 ratio is
```
(n−s)_s/(n)_s=1−s²/n + s²(s−1)²/(2n²)+O(poly(s)/n³).
```
For d=1 the ratio is n^-1[1−(s−1)²/n+O(poly(s)/n²)], and for d=2 it is n^-2[1+O(poly(s)/n)]. Their run weights are respectively z^s, (s−1)w2 z^(s−2), and (s−2)w3 z^(s−3)+binom(s−2,2)w2² z^(s−4), omitting impossible terms. Summing against r! gives constant exp(z), first coefficient exp(z)[−z²−z+w2]=exp(z)x, and second coefficient exp(z) times
```
z⁴/2+2z³+z² − w2(z²+3z+1) + w3 + w2²/2
= −z(z+1).
```

## Uniform remainder
On a compact disk choose B≥1 so that |w_l|≤B^l. The entire selected-edge s term in absolute value is ≤B^s/s!, since there are binom(n−1,s) edge subsets and (n−s)!/n!≤1/(n)_s. Thus s>floor(log n) is O(n^-K) for every fixed K. For smaller s, the displayed ratio expansions follow by taking logarithms of products of 1−u/n; all error factors are bounded by absolute polynomials in s times the given power of n^-1 (Taylor remainder with s²/n small). After multiplication by the run weights and summing, the degree-fixed errors are O(n^-3), because exponential generating sums of polynomial multiples converge. For d≥3 use
```
(n−s)_r/(n)_s <= (2/n)^d
|P_{s,r}| <= B^s binom(s−1,d) <= (2B)^(r+d).
```
Sum over r≥1,d≥3 with r! denominator: O(n^-3). This establishes the compact-uniform statement without treating the formal fixed-defect expansion as a full tail bound.

## Exact controls
The following checks 72 evaluations through order 8, comparing each against independent direct enumeration of permutations:
```python
from itertools import permutations
from math import factorial, comb
def F(n,x):
    w=[(x-1)**l+(-1)**l for l in range(n)]
    P=[[0]*n for _ in range(n)]; P[0][0]=1
    for s in range(1,n):
        for r in range(1,s+1):
            P[s][r]=sum(w[l]*P[s-l][r-1] for l in range(1,s+1))
    return sum(P[s][r]*comb(n-s,r)*factorial(n-s)
               for s in range(n) for r in range(min(s,n-s)+1))
for n in range(1,9):
    c=[0]*n
    for p in permutations(range(n)):
        ds=[b-a for a,b in zip(p,p[1:])]
        if -1 not in ds: c[ds.count(1)]+=1
    for x in range(-3,6):
        assert F(n,x)==sum(v*x**j for j,v in enumerate(c))
```
The mathematical result concerns this succession polynomial and random tournament variance. It is not a bound on deterministic Hamilton counts or the Chan–Pak spectrum. It does provide an example of an endpoint evaluation where an all-defect majorant really is available, unlike the current deterministic Walsh high-tail problem.
