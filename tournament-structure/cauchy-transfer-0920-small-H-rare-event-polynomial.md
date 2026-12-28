# Transfer 920: exact rare-event polynomials for small Hamilton counts

Historical [S17c](https://github.com/eliottcassidy2000/math/commit/7977e82ad6bb32e580ca647894ef9692d8a20af1) reports random samples at orders 9,10,11, but only session metadata changes in the commit. Its observed minimum 5 at 10 and 11 cannot be a spectrum boundary; transitive tournaments have H=1 at every order. The missing small values are quantitatively expected under uniform sampling.

## Exact fixed-H law
Every tournament is an ordinal sum of strongly connected components, uniquely ordered; its Hamilton path count is the product of the component counts. Every strong tournament on s>=3 has a directed Hamilton cycle (Camion's theorem), so at least s paths by cutting that cycle. Thus for any fixed H all nontrivial components have 3<=s<=H, their counts multiply to H, and their number r<=floor(log_3 H).

Let b_{s,h} be the number of labeled strong s-vertex tournaments with exactly h Hamilton paths. Write N_n(H) for the total labeled n-vertex tournaments with H paths. For every n>=H*floor(log_3 H), the following single polynomial in n is exact:
```
N_n(H)/n! =
  sum over ordered lists ((s_1,h_1),...,(s_r,h_r)), product h_i=H:
      binom(n−sum s_i+r,r) product (b_{s_i,h_i}/s_i!).
```
Only nontrivial components appear, and the empty list contributes 1 for H=1. The expression is also valid at smaller n if terms with sum s_i>n are omitted. Proof: choose the component label sets, internal labeled orientations, and distribute the remaining singleton components over r+1 gaps. A labeled singleton permutation is already included in the n! factor, and the gap placements give the binomial. Each coefficient in the sum is nonnegative. The degree equals the largest realizable r if H is attained at all; otherwise the polynomial is identically zero. This gives a finite decision procedure for a fixed H by enumerating strong tournaments through H vertices, although enumeration becomes prohibitive fast. It does not decide all H simultaneously.

## A complete small spectrum sampling check
Exact strong-core census through five vertices:
| s | H: labeled strong count |
|---:|---|
|1|1:1|
|2|none|
|3|3:2|
|4|5:24|
|5|9:240, 11:120, 13:120, 15:64|

Consequently
```
N_n(1) = n!
N_n(3) = n!(n−2)/3             (n>=3)
N_n(5) = n!(n−3)               (n>=4).
```
For H=3^a 5^b, the polynomial degree is exactly a+b: it cannot be higher by prime factor multiplicity, and is attained by stacking a triangles and b strong four-vertex components. The leading coefficient of N_n(H)/n! is 1/(3^a a! b!), since all lists of maximal length must use exactly these prime components. Lower-rank composite cores contribute strictly lower degree.

This is an explicit asymptotic sample complexity obstruction: for fixed attainable H, uniform sampling needs on the order of 2^(n(n−1)/2)/(n! n^r) draws even to hit that value with probability bounded away from zero. Exact absence after any finite number of random samples cannot certify a gap.

At n=10, the archive's two million independent uniform samples would miss H=1 with probability 0.8136106 and H=3 with probability 0.5769138; missing both has probability 0.4693831. At n=11, the one million independent samples would miss both with probability 0.99557815. These are binomial calculations conditional on independent uniform draws, not a claim about an unknown historical sampling implementation. The formulas are exact even if the old experiments were not uniform.

## Replay
```python
from itertools import combinations
from collections import Counter
from math import factorial, log1p, exp
def census(n):
    E=list(combinations(range(n),2)); c=Counter()
    for mask in range(1<<len(E)):
        out=[0]*n
        for j,(u,v) in enumerate(E):
            if not mask>>j&1: u,v=v,u
            out[u]|=1<<v
        good=True
        for u in range(n):
            reach=1<<u
            for _ in range(n):
                for v in range(n):
                    if reach>>v&1: reach|=out[v]
            if reach!=(1<<n)-1: good=False; break
        if not good: continue
        dp=[[0]*n for _ in range(1<<n)]
        for v in range(n): dp[1<<v][v]=1
        for s in range(1,1<<n):
            for v in range(n):
                for u in range(n):
                    if dp[s][v] and out[v]>>u&1 and not s>>u&1:
                        dp[s|1<<u][u]+=dp[s][v]
        c[sum(dp[-1])]+=1
    return c
assert [dict(census(n)) for n in range(1,6)]==[
    {1:1},{},{3:2},{5:24},{9:240,11:120,13:120,15:64}]
for n,R in [(9,5000000),(10,2000000),(11,1000000)]:
    p=factorial(n)/2**(n*(n-1)//2); q=p*(n-2)/3
    print(n,exp(R*log1p(-p)),exp(R*log1p(-q)),exp(R*log1p(-p-q)))
```
1,099 total labeled masks in this strong-core replay (including the singleton; 1+2+8+64+1024). A finite exact small-H theorem and a correction of the archive's sampled-gap inference, not a proof of unrestricted Chan–Pak. The fixed-H decision route suggests separating individual finite targets from the asymptotic universal spectrum question.
