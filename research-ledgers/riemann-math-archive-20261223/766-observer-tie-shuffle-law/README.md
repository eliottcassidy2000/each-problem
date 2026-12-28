# Transfer 766 — the observer triangle register has a tie gauge

Source [opus S407, HYP-8005](https://github.com/eliottcassidy2000/math/commit/841d75d204cd4954a0141b6c0e6e9e03418b36bc). The source finds correlation -0.926 on 13 selected maximizers and proposes tight => c3>=108 at order 14. Its comparator puts smaller label first at coincident and antipodal phases. That convention is essential: the proposed universal implication is false even for its own GW tight family. Here we recover the entire tie-order law, and prove an all-height regularity statement for a consecutive odd core.

## 1. Exact tie-order polynomial, arbitrary circular phase multiset

Let n named points P_i on R/Z define an arc i->j when the positive circular difference lies strictly between 0 and 1/2. At difference 0 or 1/2 use a common total order on the names. Let s_i=2*outdegree(i)-(n-1). The triangle identity is

    c3 = n(n^2-1)/24 - sum_i s_i^2/8.

This follows by subtracting sum binom(outdegree,2), the uniquely sourced transitive triples, from binom(n,3).

Group points by phase modulo 1/2. For a group g of size h=a+b, put a points at x in [0,1/2), b at x+1/2, and let sigma be the sum of strict comparisons from x to all points outside g (+1 for an outgoing arc, -1 for incoming). The strict scores of the two halves are sigma and -sigma, respectively, since antipodal shift reverses every strict comparison. Write I for the number of minus-before-plus pairs in the restricted total order; this is the inversion count of its binary shuffle. The tied comparisons form a transitive complete graph, so the tied score at rank r is h+1-2r. Their squared sum is h(h^2-1)/3, and the sum of these scores on the a plus sites is ab-2I (sum their ranks). Consequently

    sum_{i in g} s_i^2
      = h sigma^2 + h(h^2-1)/3 + 4 sigma (ab-2 I).

Thus c3 = C0 + sum_g sigma_g I_g, where C0 is the value with every plus preceding every minus. There is no interaction between distinct tied groups. Under a uniformly random total order their restrictions are independent uniform relative orders, and the binary shuffles are uniform among binom(h,a) choices. The complete probability Laurent polynomial is

    z^C0 * product_g ([h choose a]_{z^sigma_g} / binom(h,a)),

where the Gaussian binomial enumerates binary shuffles by I. This includes negative sigma and sigma=0 by continuity (ordinary binomial). A group with one empty half contributes no variability. Each I can take every integer 0..ab by adjacent swaps. The exact minimum and maximum are C0+sum min(0,sigma ab) and C0+sum max(0,sigma ab); the mean is C0+sum sigma ab/2. The variance is sum sigma^2 ab(h+1)/12, by the standard sampling-without-replacement variance of the ranks of the plus sites: each rank has variance (h^2-1)/12 and distinct ranks have covariance -(h+1)/12. No arbitrary relabeling of the physical clocks in the actual observer is assumed; this computes exactly the sensitivity to changing only the tie convention. The mean is label- and reflection-invariant, but need not be independent of the chosen maximizing phase.

## 2. The archived tight example itself refutes the all-maximizer bound

GW = {1,...,11,13,24}. The exact optimum is 1/14 and the maximizing phases are precisely a/14 for a=1,3,5,9,11,13. The finite check is rigorous: the piecewise linear lower envelope of the triangular waves has a maximum at a breakpoint of a single wave or an intersection of two waves, whose reduced denominator is <=2 max V=48. No active segment is horizontal (all speeds positive), so the same bank covers all maxima. The replay checks the entire grid exactly.

| a | c3 by original increasing speed tie rule | all tie-order min/max | mean |
|---|---:|---:|---:|
|1|108|108..112|110|
|3|106|100..112|106|
|5|108|104..112|108|
|9|108|104..112|108|
|11|106|100..112|106|
|13|112|108..112|110|

In particular even the original physical label ordering gives 106 at 3/14. Reflection alone changes 108 to 112 for 1/14 versus 13/14. Under all tie orders 100 is attainable at 3/14, while 112 is attainable at every optimum. Thus the cited 108 is a property of the source's first scanned maximizer, not a phase-independent invariant of the family. This does not disprove the weaker conjecture using the *maximum* c3 among all maximizers, nor the regularity of its first seven witnesses. The peer's [score-conditioned angle code](https://github.com/eliottcassidy2000/each-problem/commit/2e8294f6fb2116fc34e3bde254f29a121ca23472) counts obtuse pairs as binom(n,3)+2c3; the same physical GW optimum at 3/14 therefore has an exact width 24 in this scalar angle read solely from the tie order. Named angle recovery with a fixed score is a different question.

## 3. A surviving geometric theorem: odd separated core

Let q=2m+1>=3 core points be pairwise circular distance >1/(q+1). Their q cyclic consecutive gaps are all >1/(q+1). Any m+1 consecutive gaps sum to >1/2; any m gaps sum to <1/2 by applying this to their complement. Thus each core site has exactly m outgoing core arcs; the board is the regular carousel in cyclic point order. For any added point (even at a tie), every semicircle cut has either m or m+1 core points on its directed side: m+2 points in a closed semicircle would span m+1 core gaps, impossible. A tie may change membership but cannot violate the closed-semicircle bound in either direction. After adding any one point, all q+1 scores are ±1, the maximum possible triangle count.

More generally with r added points, each core skew score has absolute value <=r. Each added vertex has total score against the core equal to ±1, including any common tie order, and its internal score has absolute value <=r-1. Therefore the full triangle deficit from the maximum on N=q+r points is at most (N r^2-N*1[N even])/8. This is a spacing certificate, independent of how the extra clocks are coupled. It requires true pairwise spacing, not just their marginals. Compare the peer's [matching-flow envelope](https://github.com/eliottcassidy2000/each-problem/commit/3709eee95150e7133bb9e9bafae353601df5b6a1): named joint geometry can enforce a constraint that the marginal model alone cannot.

For a speed family [1..q-1] plus v>=q, q odd, the core points are 0,t,...,(q-1)t. Their pairwise distances are all >= the clearance. If q does not divide v then the maximum is 1/q: t=1/q realizes it, and q core points give the packing upper bound. If v=qK, K>=2, the [previous ghost theorem](https://github.com/eliottcassidy2000/each-problem/commit/4df96dc81807c55ecb2ffa93cd137dbfc42a7567) gives M=K/(qK+1)>1/(q+1). In both cases every maximizing phase satisfies strict odd-core spacing and the observer tournament on q+1 sites has maximal triangle count for *every* tie order. For v=q (the AP), M=1/(q+1), the q+1 points are exactly the uniform grid at each maximum, so every tie order again gives skew scores ±1 (one antipodal choice per vertex). This proves that all one-addition consecutive odd cores have the same maximal c3 irrespective of their exact gap. At q=13, c3=112 uniformly. The triangle statistic can certify this structure, not distinguish the actual clearance within it.

## 4. Ghost and sheet boundary correction

The source's delta(ghost)=1 statement should use the *smaller* of the two modular inverses: for reduced a/Q with Q>2, the canonical finite continued fraction ending in a partial quotient >=2 has previous denominator r<Q/2, and determinant gives ar=±1 mod Q. Since exactly two residues solve that sign condition, r=min(a^{-1} mod Q, Q-(a^{-1} mod Q)). The complementary solution is the previous denominator in the alternate terminal-1 expansion, and all lifts r+kQ also have delta=1. The three named archived ghosts are the smaller roots (13,12,30), so their conclusion survives the qualification. A phase shift or a new denominator must retain the root mark, rather than infer the canonical root from a folded distance alone.

## Archive transfer and supporting layers

- [Abstract structures: carousel center deletion distortion](https://github.com/eliottcassidy2000/abstract-structures/commit/3d9ede3bcbc6eb5df38ba07fab468ccbdacecba1): scores detect unbounded changes of center gauge; here a binary shuffle within a physical antipodal group gives every attainable scalar error.
- [Numerology: 496 Farey inversions versus Jordan pairs](https://github.com/eliottcassidy2000/numerology/commit/a01dcb6cf2ab0ea8fa85893d7de5bfc5689b55e8): inversion count must retain the actual two halves of each group, rather than a global count. The Gaussian binomial arises literally here.
- [Translations: score-preserving contacts and physical carry fence](https://github.com/eliottcassidy2000/translations/commit/55ee41323939d56d88ff3b52d10bfd2db363f24c): score-preserving triangle reversals versus named phase ties; changing a tie convention is not generally score-preserving. The cited dyadic phase lift is the exact modulo-half group address in this proof.

The numerical correlation was exploratory. A robust all-speed inequality involving the maximizing phase chosen canonically without tie artifacts remains open. The stronger geometric theorem above covers only the odd core, and does not prove unrestricted LRC.

## Reproducible exact Python

88,680 global permutations on 90 small phase multisets checked the full probability law. Separately 3,354 odd-core phase/extra choices passed. Exact GW optimum and all six tie laws printed by the same replay.

```python
from fractions import Fraction as F
from math import comb,gcd
from itertools import permutations,product
from collections import Counter
import random

def norm(x):
    z=x%1
    return min(z,1-z)
def score(P,order=None):
    if order is None: order=list(range(len(P)))
    r={v:i for i,v in enumerate(order)}
    s=[0]*len(P)
    for i in range(len(P)):
        for j in range(i+1,len(P)):
            d=(P[j]-P[i])%1
            z=(1 if r[i]<r[j] else -1) if d in (0,F(1,2)) else (1 if d<F(1,2) else -1)
            s[i]+=z;s[j]-=z
    return s
def count(s):
    n=len(s)
    return comb(n,3)-sum(comb((x+n-1)//2,2) for x in s)

def packet(P):
    G={}
    for i,p in enumerate(P):G.setdefault(p%F(1,2),[]).append(i)
    strict=[]
    for x in P:
        strict.append(sum(0 if (d:=(y-x)%1) in (0,F(1,2)) else 1 if d<F(1,2) else -1 for y in P))
    E=sum(x*x for x in strict)
    K=0; factors=[]
    for x,g in G.items():
        a=sum(P[i]==x for i in g);b=len(g)-a;h=a+b
        sigma=sum(0 if (d:=(y-x)%1) in (0,F(1,2)) else 1 if d<F(1,2) else -1 for y in P)
        E+=h*(h*h-1)//3
        K+=4*sigma*a*b
        weights=Counter()
        # enumerate binary shuffles, via label words
        from itertools import combinations
        for ix in combinations(range(h),a):
            I=sum(j-k for k,j in enumerate(ix))
            weights[sigma*I]+=1
        weights={k:F(v,comb(h,a)) for k,v in weights.items()}
        factors.append(weights)
    n=len(P)
    start=F(n*(n*n-1)-3*(E+K),24)
    assert start.denominator==1
    law={int(start):F(1)}
    for w in factors:
        D=Counter()
        for u,p in law.items():
            for v,r in w.items():D[u+v]+=p*r
        law=dict(D)
    return law

V=list(range(1,12))+[13,24]
ts={F(a,q) for q in range(1,2*max(V)+1) for a in range(q+1)}
best=max(min(norm(v*t) for v in V) for t in ts)
wits=sorted(t for t in ts if min(norm(v*t) for v in V)==best)
print('GW',best,wits)
for t in wits:
    P=[(v*t)%1 for v in [0]+V];law=packet(P)
    print(t,count(score(P)),sorted(law.items()),'mean',sum(x*p for x,p in law.items()))
# all small multisets random and exhaustive ordering replay
rng=random.Random(766);checks=0
for n in range(2,8):
    for _ in range(15):
        D=rng.randint(2,12);P=[F(rng.randrange(D),D) for _ in range(n)]
        law=packet(P);hist=Counter(count(score(P,o)) for o in permutations(range(n)))
        assert law=={k:F(v,sum(hist.values())) for k,v in hist.items()},(P,law,hist)
        checks+=sum(hist.values())
print('permutation replay',checks)
# odd core plus arbitrary last phase, using spacing test, include coincident/antipodal extras
checks=0
for q in range(3,24,2):
    for D in range(q,3*q+2):
        for a in range(1,D):
            if gcd(a,D)>1:continue
            t=F(a,D);P=[(i*t)%1 for i in range(q)]
            if min(norm(i*t) for i in range(1,q))<=F(1,q+1):continue
            for u in range(D):
                T=P+[F(u,D)];s=score(T)
                assert set(s)<= {-1,1},(q,D,a,u,s)
                checks+=1
print('strict odd-core checks',checks)

```
