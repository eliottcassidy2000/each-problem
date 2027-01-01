# Exact all-height density minimum for a single omission from {1,…,13} plus a multiple of 14

Source [kind-pasteur June 15 S3, MISTAKE-073](https://github.com/eliottcassidy2000/math/commit/ac7c493f00d293d1551ef574d633481c369f17a8) corrects an end-drop-only search and reports an approximate 0.0053 minimum for interior-drop examples. Its family has an exact all-height solution. For j∈{1,…,13}, w≥1, put V(j,w)=({1,…,13} minus {j}) ∪ {14w}. Define μ as the Lebesgue measure of {t∈[0,1): every ||v t||>1/14}.

**Theorem.** The unique minimum over the whole family is μ(V(6,7))=1543/294294≈0.00524305626. Thus the minimizer drops 6 and adds 98, rather than the archived drop-12/add-84 candidate with exact μ=563/105105≈0.00535654821. This is an unrestricted-height but single-drop family result, not the unrestricted LRC14 singular-series infimum.

## A short exact compiler rather than a height-GRID search

For each j construct the strict-safe core intervals I_j by sorting all rational wall endpoints (14k+1)/(14v),(14k+13)/(14v) for v≠j, plus 0,1, and testing the midpoint. Endpoints themselves cost zero measure. Define a=1/14, g=1−2a=6/7, and
  G(x)=g floor(x)+clip({x}−a,0,g).
Then
  μ(j,w)=Σ_{(l,u)∈I_j} [G(14w u)−G(14w l)]/(14w).
The periodic primitive G(x)−g x has range 2ag=6/49; hence
  |μ(j,w)−g |I_j||≤ (6/49)·#I_j/(14w).
Here |I_j| denotes total length, #I_j the number of components. Given any candidate m_j<g|I_j|, only
  w≤floor[(6/49) #I_j /(14(g|I_j|−m_j))]
can beat or tie m_j. For j=1 the two core intervals (1/28,1/14),(13/14,27/28) have endpoint phases at integers or half-integers, where G(x)−gx=0, so μ is identically 3/49.

The following table gives exact minima, every attaining w, and the rigorous finite cap obtained using the best of w=1,…,7 as the initial candidate.

| omitted j | cap | attaining w | exact minimum |
|---:|---:|---|---|
|1|constant|all|3/49|
|2|7|3|179/7644|
|3|7|1,2|115/3822|
|4|3|3|893/84084|
|5|13|1,2,3|3617/140140|
|6|19|7|1543/294294|
|7|1|1|57191/2522520|
|8|9|4|1471/42042|
|9|28|1,2,4,5|2701/56056|
|10|7|5|718/45045|
|11|64|1,2,4,11,17|3953/76440|
|12|6|6|563/105105|
|13|19|1,2,13|4637/194040|

In the minimizing case the exact safe intervals are
(29/182,9/56), (29/168,237/1372), (239/1372,27/154),
and the three reflected intervals. Their lengths sum to 1543/294294.

## Reproducible exact arithmetic

```python
from fractions import Fraction as F
from math import floor
a=F(1,14); g=1-2*a; osc=2*a*g
def intervals(V):
    C={F(0),F(1)}
    for v in V:
        for k in range(v):
            C.add(F(14*k+1,14*v)); C.add(F(14*k+13,14*v))
    C=sorted(C); I=[]
    for l,u in zip(C,C[1:]):
        if all(a<(v*(l+u)/2)%1<1-a for v in V):
            if I and I[-1][1]==l: I[-1]=(I[-1][0],u)
            else: I.append((l,u))
    return I
def G(x):
    q=x//1; s=x-q
    return q*g+max(0,min(g,s-a))
for j in range(1,14):
    I=intervals([v for v in range(1,14) if v!=j])
    base=g*sum((u-l for l,u in I),F(0))
    def mu(w):
        return sum((G(14*w*u)-G(14*w*l) for l,u in I),F(0))/(14*w)
    if j==1:
        assert I==[(F(1,28),F(1,14)),(F(13,14),F(27,28))]
        print(j,'constant',mu(1)); continue
    initial=min(mu(w) for w in range(1,8))
    assert initial<base
    cap=floor(osc*len(I)/(14*(base-initial)))
    vals=[(mu(w),w) for w in range(1,cap+1)]
    mn=min(v for v,w in vals)
    print(j,cap,mn,[w for v,w in vals if v==mn])
```

Independent replay used the entire 360360-residue phase period in w for all thirteen omissions, with exact integer-scaled endpoints and cross multiplication. This agrees with every minimum; a direct rational cut sweep also verifies the named winners j=6,12. The finite cap proof, rather than the larger period scan, supplies all-height completeness. The result extends the [uniform positive strict-safe gap](https://github.com/eliottcassidy2000/each-problem/commit/9c0a58bb1e3ef7662e65a96d722f1c312afcec51) by determining the literal minimum in a named family.
