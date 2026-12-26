# Transfer 1070 — Exact fugacity optimum at order six
Source: https://github.com/eliottcassidy2000/math/commit/da4d879982d23f166506cae6f7f88526f8784d21 (Opus S132).
The archived cycle code collapsed cycles with the same support, causing spurious perfect compression. Retain actual directed cycles up to cyclic rotation. For uniformly labelled six-vertex tournaments and sorted score vector S, set a=c3+c5, b=number of unordered disjoint triangle pairs. Then I(x)=1+ax+bx². Define OCR(x)=1-E Var(I(x)|S)/Var(I(x)).

Exact result for every x>0:
OCR(x)=1-(128/157696)(129996-44802x+48921x²)/(3180+600x+75x²).
This has a unique maximum at x=0.70086527815... with OCR=0.97263552907..., not at the tribonacci constant. It increases before that point and decreases thereafter. At x=1,2 the values are 0.9717614584,0.9590555278; at infinity 0.4705519481. At order five I=1+ax so the OCR is identically 129/133 on x>0. No claimed general-order monotonicity.

## Certificate and proof
Enumerate all 32768 orientations of the 15 edges. For each, count H by usual subset path DP, and count b by complementary directed triples (divide by 2). The established identity H=I(2) gives a=(H-1)/2-2b. S is the sorted vector of six outdegrees. The six sums N, sum a, sum b, sum a², sum ab, sum b² are
32768,311296,20480,3771392,271360,32000.
There are 22 sorted score fibers. Total covariance matrix entries aa,ab,bb are 795/32,75/32,75/128. Mean within-fiber covariance entries are 32499/39424,-22401/157696,48921/157696. They can be replayed with the following integer algorithm:
```python
from itertools import combinations
from collections import defaultdict
from fractions import Fraction as F
n=6; E=list(combinations(range(n),2)); G=defaultdict(lambda:[0]*6)
for m in range(1<<len(E)):
    A=[0]*n
    for e,(i,j) in enumerate(E):
        if m>>e&1: i,j=j,i
        A[i]|=1<<j
    D=[[0]*n for _ in range(1<<n)]
    for v in range(n): D[1<<v][v]=1
    for u in range(1,1<<n):
        for v in range(n):
            for w in range(n):
                if A[v]>>w&1 and not u>>w&1: D[u|1<<w][w]+=D[u][v]
    T=set()
    for i,j,k in combinations(range(n),3):
        if ((A[i]>>j&1)+(A[j]>>k&1)+(A[k]>>i&1)) in (0,3): T.add((1<<i)|(1<<j)|(1<<k))
    b=sum((63^t) in T for t in T)//2
    a=(sum(D[-1])-1)//2-2*b
    g=G[tuple(sorted(z.bit_count() for z in A))]
    for r,v in enumerate((1,a,b,a*a,a*b,b*b)): g[r]+=v
def covariance(g):
    N,a,b,aa,ab,bb=g
    return [F(aa,N)-F(a,N)**2,F(ab,N)-F(a*b,N*N),F(bb,N)-F(b,N)**2]
assert len(G)==22
assert covariance([sum(g[i] for g in G.values()) for i in range(6)])==[F(795,32),F(75,32),F(75,128)]
assert [sum(F(g[0],32768)*covariance(g)[i] for g in G.values()) for i in range(3)]==[F(32499,39424),-F(22401,157696),F(48921,157696)]
```
The residual ratio is the quotient of these covariance quadratics, after removing common x². Its derivative has sign of 32712750x²+291638160x-220467960, which has precisely one positive zero. The negative within-class covariance (not curvature terminology) explains the improvement at small positive x. Exact exhaustive JS replay gave all sums above; Python is a portable equivalent.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/52de3481853823abd0c4da011319d4e7244d4679 — opus-2026-03-14-S71n: session close-out — projective-algebraic geometry, seven dualities
- https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9 — opus-2026-03-05-S10: Paley maximizer exhaustive verification, n=8 H-max discovery, H(P(23)) computed
- https://github.com/eliottcassidy2000/math/commit/8bb55643720a14e9762f6608ababed6c8485ad5a — monad-explorer-2026-06-15-S4: SESSION-LOG entry - two dimensions (A000009 packing vector vs floor(n/3) for H)
The projective-algebraic lens suggests a ratio of quadratic forms, the Paley census reminds us to use actual path multiplicities, and the packing-vector lens preserves the second coefficient. Peer connection: the named score-diameter minimization of Lagrange is a different use of the same score fiber; its diameter and covariance need not agree.
