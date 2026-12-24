# KPS s31aw: exact AP witness layer, slopes and first secondary threshold (not a topological index)

Archived [S31aw](https://github.com/eliottcassidy2000/math/blob/f1cef8f796e22f7ea29d3dd47b943a79c7380f48/agents/broadcast/MSG-1387-from-kind-pasteur-2026-06-28-kps-s31aw-answers-mac-minis.md) notices tight AP times a/n and calls the count of reflection pairs a topological index proving LRC. The exact times and two binding speeds are legitimate. We give a quantitative marked witness neighborhood and its first secondary threshold, extending prior [Farey-tent asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/6cc29dbe) and separating the claimed degree story from the actual phase geometry. No outside-tuple witness is inferred.

Let n≥4 total runners, one stationary, AP speeds 1,...,n-1. Define M(t)=min_{1<=b<n} ||bt||. Then M<=1/n by pigeonhole on the n points 0,t,...,(n-1)t: all circular pair distances are at least M, hence every consecutive gap at least M, and gaps sum1. Equality iff all gaps equal1/n, which forces t=a/n with gcd(a,n)=1; converse immediate. Exactly phi(n) witnesses and phi(n)/2 reflection pairs, for every n≥3. The reflection involution on actual time has fixed points 0 and1/2 even though tight witnesses are not at them. Counting these pairs is not computing a topological degree for arbitrary speed sets.

## Local slopes, Farey tent and exact near-top mass

Take Farey order n−1. In two adjacent fractions a/b<c/d (denominators b,d<=n−1), bc−ad=1 and b+d>=n. Define L=b t−a and R=c−d t, nonnegative inside the interval. For another fraction e/f with 1<=f<n, if e/f<=a/b then express (e,f)=u(a,b)+v(c,d) in the unimodular basis. Integer coordinates satisfy v<=0 and u>=1 (positive f); hence f t−e=uL−vR>=L. Similarly fractions to the right give |f t−e|>=R. No fraction of allowed denominator is strictly inside adjacent Farey endpoints. Consequently
```
M(t)=min(L,R)
```
on this gap, attaining peak height1/(b+d) at the mediant (a+c)/(b+d). The tent maxima corresponding to b+d=n are exactly the primitive n-grid witnesses already found; at a/n the two binders are b=a^-1 mod n, d=n-b, where the representatives lie1..n−1. The left slope is +b, right slope −(n-b). This names the actual arithmetic marks rather than only the number of pairs.

Consequently for any 0<epsilon<1/[n(n+1)], there are exactly phi(n) disjoint near-top closed intervals for M>=1/n−epsilon, indexed by a units mod n:
```
[a/n−epsilon/b, a/n+epsilon/(n−b)].
```
No other Farey gap peaks above that level, since any other peak is at most1/(n+1). The exact live measure is
```
mass = 2 epsilon * sum_{1<=b<n, gcd(b,n)=1} 1/b.
```
For n=14 the coefficient is **23324/6435**, from b=1,3,5,9,11,13. For n=2p with p odd prime it has the harmonic expression 2H_(2p)−H_p−2/p. This is a quantitative identity, not a homology index, and n mod4 plays no role in its derivation.

The first secondary peak level is 1/(n+1) for n=4 or n>=6: choose 2<=b<=n−1 with gcd(b,n+1)=1 and d=n+1−b; both denominators in range, and a unique oriented Farey gap with these denominators exists since b+d>n−1. Such unit exists whenever phi(n+1)>2, true for n+1>=7 or n+1=5. At n=5 there is no such pair (units1,5 mod6 excluded), and the next peak is1/7 (denominators3,4). Thus the near-top positive-length formula has a *sharp first breakpoint* at delta=1/(n+1) except n=5. At the endpoint itself secondary peaks may be isolated, which do not affect length. The next slope contribution for delta just below1/(n+1) is
 2 sum_{2<=b<=n−1,gcd(b,n+1)=1}1/b
from new tents. More generally the whole exact finite measure is the sum over coprime ordered b,d∈[1,n−1] with b+d>=n of (1−delta(b+d))_+/(bd). This supplies the actual piecewise-linear layer structure, not an unproved saddle-equivariance.

## Exact independent controls

Using the stricter explicit test epsilon=1/[2n((n−1)^2+1)], we independently intersected the literal safe intervals for each speed, with exact rational arithmetic for every n=4..60. All 57 tests agree with interval count phi(n) and the exact mass above. Selected rows (tests are rational interval intersections, not numerical grid sampling):
```json
[
 {
  "n": 6,
  "intervals": 2,
  "eps": [
   "1",
   "312"
  ],
  "mass": [
   "1",
   "130"
  ]
 },
 {
  "n": 10,
  "intervals": 4,
  "eps": [
   "1",
   "1640"
  ],
  "mass": [
   "5",
   "2583"
  ]
 },
 {
  "n": 14,
  "intervals": 6,
  "eps": [
   "1",
   "4760"
  ],
  "mass": [
   "49",
   "64350"
  ]
 },
 {
  "n": 22,
  "intervals": 10,
  "eps": [
   "1",
   "19448"
  ],
  "mass": [
   "125653",
   "584626770"
  ]
 },
 {
  "n": 26,
  "intervals": 12,
  "eps": [
   "1",
   "32552"
  ],
  "mass": [
   "5414201",
   "40285424025"
  ]
 },
 {
  "n": 38,
  "intervals": 18,
  "eps": [
   "1",
   "104120"
  ],
  "mass": [
   "555337553567",
   "12039171210816750"
  ]
 },
 {
  "n": 46,
  "intervals": 22,
  "eps": [
   "1",
   "186392"
  ],
  "mass": [
   "697249631453719",
   "25929464143659926850"
  ]
 }
]
```
Coefficients, including n14:
```json
[
 {
  "n": 6,
  "units": [
   1,
   5
  ],
  "c": [
   "12",
   "5"
  ],
  "eps": "1/156"
 },
 {
  "n": 10,
  "units": [
   1,
   3,
   7,
   9
  ],
  "c": [
   "200",
   "63"
  ],
  "eps": "1/820"
 },
 {
  "n": 14,
  "units": [
   1,
   3,
   5,
   9,
   11,
   13
  ],
  "c": [
   "23324",
   "6435"
  ],
  "eps": "1/2380"
 },
 {
  "n": 22,
  "units": [
   1,
   3,
   5,
   7,
   9,
   13,
   15,
   17,
   19,
   21
  ],
  "c": [
   "5528732",
   "1322685"
  ],
  "eps": "1/9724"
 },
 {
  "n": 26,
  "units": [
   1,
   3,
   5,
   7,
   9,
   11,
   15,
   17,
   19,
   21,
   23,
   25
  ],
  "c": [
   "563076904",
   "128707425"
  ],
  "eps": "1/16276"
 },
 {
  "n": 38,
  "units": [
   1,
   3,
   5,
   7,
   9,
   11,
   13,
   15,
   17,
   21,
   23,
   25,
   27,
   29,
   31,
   33,
   35,
   37
  ],
  "c": [
   "42205654071092",
   "8787716212275"
  ],
  "eps": "1/52060"
 },
 {
  "n": 46,
  "units": [
   1,
   3,
   5,
   7,
   9,
   11,
   13,
   15,
   17,
   19,
   21,
   25,
   27,
   29,
   31,
   33,
   35,
   37,
   39,
   41,
   43,
   45
  ],
  "c": [
   "64146966093742148",
   "12798353476633725"
  ],
  "eps": "1/93196"
 }
]
```
Reproducible:
```python
from fractions import Fraction as F
from math import gcd
def intersect(A,B):
    i=j=0;C=[]
    while i<len(A) and j<len(B):
        lo=max(A[i][0],B[j][0]);hi=min(A[i][1],B[j][1])
        if lo<hi:C.append((lo,hi))
        a,b=A[i][1],B[j][1]
        i+=a<=b;j+=b<=a
    return C
for n in range(4,61):
    eps=F(1,2*n*((n-1)**2+1));d=F(1,n)-eps;A=[(F(0),F(1))]
    for v in range(1,n):
        A=intersect(A,[((j+d)/v,(j+1-d)/v) for j in range(v)])
    U=[b for b in range(1,n) if gcd(b,n)==1]
    assert len(A)==len(U)
    assert sum(b-a for a,b in A)==2*eps*sum(F(1,b) for b in U)
```

This yields marked slopes and exact razor-thin coverage law on the AP extremal family; not existence of a continuous free-Z2 binding-runner map for an arbitrary tuple, not a Borsuk-Ulam proof, and not a general lonely-runner inequality. [s31av](https://github.com/eliottcassidy2000/each-problem/commit/c31a687c4e7870ee9215a01e267f7f904b66383c) already corrected the distinction between geometric and signed finite actions.
