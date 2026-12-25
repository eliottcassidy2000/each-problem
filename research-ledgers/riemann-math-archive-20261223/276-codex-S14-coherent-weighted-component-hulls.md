# Rotation 276 / 5,047 — codex S14: coherent weighted component hulls for ramified H6

Source [S14/S15 historical log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8868-L8967) and [THM-861, scale-two exact closure](https://github.com/eliottcassidy2000/math/blob/10c67c1291774bf42598c5f35845be38c94ca39d/01-canon/theorems/THM-861-scale-two-hamming-six-exact-closure.md). The archive's 64 contexts and 41,882,982 logical nodes already close c=2, the only covering terminal being the ordinary AP [12]. THM-860 reduces primitive ramification to c<=2,177,280; higher ramification remains the important application. This is a new pruning theorem and exact root fan audit, not a repeat or replacement of the archived terminal proof. Continuation of [transfer 274](https://github.com/eliottcassidy2000/each-problem/commit/a1318ab240bbc6adebf83edc8b0bd846f34fe91d).

## Exact finite convex relaxation of infinite physical residue rays

For strict safe components J_j=(A_j/d,B_j/d), use a shared integer denominator d, lengths L_j=B_j-A_j, and C_j(v)=T_d(v B_j mod d)-T_d(v A_j mod d), T_d(r)=min(13r,d)+max(0,13r-12d)-2r. Then 13d|J_j intersect D_v|=2L_j+C_j(v)/v, for D_v={t:||vt||<=1/13}. With s remaining replacement labels (s=6 at roots), the necessary simultaneous inequalities on a specific first candidate w of label r are
    C_j(w)/w + sum_(i!=r) C_j(v_i)/v_i >= (13-2s)L_j
for every j; each other v_i is from its own proper labelled ray with v_i>w.

For a ray with step h put P=d/gcd(d,h), and let v_(i,p) be the least allowed speed in its p-th periodic phase above w. Define the finite rational polytope
    H_i=conv({0} union { (C_j(v_(i,p))/v_(i,p))_j : p=0,...,P-1}).
This is literally the closed convex hull of all possible **joint** discrepancy vectors for that infinite ray. In a single phase the numerator vector is fixed; subsequent values are positive scalar multiples in the segment from the first vector to zero. Zero is a limit. Every listed first vector is attainable, so the converse inclusion follows. The sum of these finite hulls is the closed convex hull of all independent choices (not the set of literal jointly attainable values).

Let a=(C_j(w)/w-(13-2s)L_j)_j. If the Minkowski sum a+sum H_i does not meet the nonnegative orthant, the entire candidate branch is impossible. Equivalently, by strict separation of a compact convex set and a closed convex orthant, there exists a nonnegative rational weight vector lambda, normalized to sum 1, for which
    lambda.a + sum_(i!=r) max_(x in H_i) lambda.x < 0.
A separating normal must be nonnegative because otherwise its infimum on the orthant is minus infinity. Rationality follows by approximation under strict inequality, or rational LP. The finite convex-hull intersection is thus **exact for this relaxation** even though actual future speeds are unbounded. A feasible convex combination need not be a physical cover; no sufficiency for loneliness or nonloneliness is claimed.

For two components, set lambda=(t,1-t), 0<=t<=1. The left side is a convex piecewise-linear function. It attains a minimum at 0,1 or a breakpoint from an exposed edge of one ray polygon. Compute the rational hulls in the plane, add every valid t solving t(x1-y1)+(1-t)(x2-y2)=0 for consecutive hull vertices x,y, and test that finite set. This decides the entire continuum of two-component weights; a generic fixed rational menu is only a sufficient rejection bank.

## Fast exact shared-phase suffix maxima

Instead of re-enumerating a ray's P phases for each candidate w, let W=max candidate speed over the current root fan. Scan eligible v through W+hP. For any threshold u=w+1<=W+1, that bank contains the least legal v>=u of every phase, including the final threshold. In reverse order store the largest positive weighted numerator / v (or zero). Integer cross-products select maxima exactly. A threshold query is just a lower bound index plus one lookup. This proves the suffix method gives the same infinite-ray supremum, without approximation.

## Completed root fan census

Components taken as reflection-half representatives (a<1/2), with a crossing component kept whole. Order by decreasing length as in transfer 274. Reproduced all root counts and independent component filters. Then apply:
- equal weights (1,1) on the two longest components;
- also (1,2),(2,1),(1,3),(3,1) on that pair;
- then weights (1,1),(1,2),(2,1) on every other pair among the four longest components, when present.
All tests exact rational; no phase bank met the 20,000 phase safety skip threshold.

| c | contexts | old fan | separate components | equal longest pair | weighted longest pair | four-component pair menu | roots with empty fan |
|---:|---:|---:|---:|---:|---:|---:|---:|
|1|924|83,881|19,845|15,592|14,805|11,414|3|
|2|64|6,266|320|179|151|95|20|
|3|1,504|146,912|14,772|9,578|8,871|4,193|367|

The successive weighted tests discard 70.3% of the c=2 first edges that survived every individual component, and 71.6% at c=3. Both known equality paths retain the first move. These numbers do not assert closure of a new scale. More importantly, each test can be transported to higher-scale trees with exactly the same proof.

### Literal two-component certificate not detectable by separate components

c=2, R={1,2,3,4,7,8}, starts {1:15,2:17,3:19,4:21,7:1,8:3}, step 26. First label 8 with speed 3 passed the separate-component filter, then failed the pair J=(7/117,1/13), K=(11/26,103/234), shared denominator 234. On this pair the exact polygon minimum occurs at t=145/457. Use unnormalized weights (145,312); weighted length is 1828, first correction -3656. The other five suprema, in label order 1,2,3,4,7, are
    868, 9140/173, 4856/41, 23080/7, 67636/157
at speeds 41,173,123,21,157. After subtracting the weighted length the normalized deficit is -5587473424/3562409599<0. There is no height extrapolation. This explicit example uses nine phases per ray, because 234/gcd(234,26)=9. We have not completed an all-pairs/all-weights root census, so the table above reports the menu only.

## Replay
Reconstruct the base helpers gaps, contexts from the two Python blocks in [transfer 274](https://github.com/eliottcassidy2000/each-problem/commit/a1318ab240bbc6adebf83edc8b0bd846f34fe91d): save first block definitions before ss=Counter(), append second block definitions (omit its initial exec/import line and loop beginning for scale in [2,3]:), as riemann_h6base.py; ensure from itertools import product. Then run the following as riemann_h6weighted.py with arguments 2 1 3. All comparisons Python Fraction or integer. 
```python
from riemann_h6base import *
from time import monotonic
from bisect import bisect_left
import sys

def weighted(starts,step,Js,weights,cands,limit=20000):
 if not cands:return [],0
 d=lcm(*(v.denominator for J in Js for v in J))
 period=d//gcd(d,step);stride=step*period
 if period>limit:return cands,1
 AB=[(int(a*d),int(b*d),l) for (a,b),l in zip(Js,weights)]
 B=sum(l*(b-a) for a,b,l in AB)
 def T(r):return min(13*r,d)+max(0,13*r-12*d)-2*r
 def C(w):return sum(l*(T(w*b%d)-T(w*a%d)) for a,b,l in AB)
 cap=max(w for _,w in cands)
 banks={}
 for z,s in starts.items():
  # finite bank includes first representative of every phase above any u<=cap+1
  a=list(range(s,max(s,cap+stride)+1,step))
  best=(0,1);v=[]
  for w in reversed(a):
   c=C(w)
   if c*best[1]>best[0]*w:best=(c,w)
   v.append(best)
  banks[z]=(a,v[::-1])
 def sup(z,u):
  a,v=banks[z];j=bisect_left(a,u)
  m,n=v[j]
  return F(m,n)
 out=[]
 for z,w in cands:
  if F(C(w),w)+sum(sup(zz,w+1) for zz in starts if zz!=z)>=B:out.append((z,w))
 return out,0

for scale in map(int,sys.argv[1:] or ['2','1','3']):
 ss=Counter();t=monotonic();examples=[]
 for R in combinations(range(1,13),6):
  JJ=None
  for starts in ([{r:r+13 for r in R}] if scale==1 else contexts(scale,R)):
   ss['contexts']+=1
   if JJ is None:JJ=gaps([scale*x for x in range(1,13) if x not in R])
   J=JJ;a,b=J[0];cap=int(F(132,13)/(b-a));step=13*scale
   c=[(z,w) for z,s in starts.items() for w in range(s,cap+1,step)]
   ss['old']+=len(c)
   for j in J:
    c,_=weighted(starts,step,[j],[1],c)
    if not c:break
   ss['single']+=len(c)
   before=len(c);c0=c[:]
   if len(J)>=2:
    c,skip=weighted(starts,step,J[:2],(1,1),c);ss['skip_equal2']+=skip
   ss['equal2']+=len(c)
   if len(J)>=2:
    for wt in [(1,2),(2,1),(1,3),(3,1)]:
     c,skip=weighted(starts,step,J[:2],wt,c);ss['skip_weight2']+=skip
   ss['weight2']+=len(c)
   for i,j in combinations(range(min(4,len(J))),2):
    if i==0 and j==1:continue
    for wt in [(1,1),(1,2),(2,1)]:
     c,skip=weighted(starts,step,[J[i],J[j]],wt,c);ss['skip_pair4']+=skip
   ss['pair4']+=len(c);ss['empty']+=not c
   if before and len(c)<before and len(examples)<3:examples.append((R,before,len(c),next(iter(set(c0)-set(c)))))
   if scale==1 and R==(1,3,5,7,9,11):assert (1,14) in c
   if scale==2 and R==(7,8,9,10,11,12):assert (7,1) in c
 print(scale,ss,examples,'secs',monotonic()-t,flush=True)

```

## Three fresh archive lenses and a peer

- [Pentagonal bipyramid optimum](https://github.com/eliottcassidy2000/math/commit/5035640dc9a031aa068b756f46611615e71d81d7): unequal spoke/rim weights beat equal weights in the tree determinant. Our rational pair menu similarly gains beyond equal weights, but the present objective is a convex support function, not a tree polynomial.
- [Weighted Ford divisor readout](https://github.com/eliottcassidy2000/math/commit/7983535e48c76c462bf02cc9044cd265feaa9eb8): distinct underlying rows can project onto the same unweighted Ford-circle set. Keep the signed endpoints and their phase denominator, not just interval lengths, for the exact supremum.
- [Multi-tower CRT weighted projection fibers](https://github.com/eliottcassidy2000/math/commit/56b3e72bac53af69071f6c0c51cc16e15b5dd5d2): weighted covers control union mass under a support hypothesis. Here the finite convex hull retains one common phase per actual labelled speed, no independence assumption across its components.
- [Peer's signless pair observer](https://github.com/eliottcassidy2000/each-problem/commit/1b98006a5763e1bc76e039db3e95abebeb08da7f) distinguishes literal joint reads from unmarked individual parameters. Our analog is joint residue-vector support rather than summed coordinate maxima; neither constitutes an exact physical synthesis theorem.

Consulted abstract-structures (partial perspectives and exact missing budget), translations (reversible versus lossy physical carrier), numerology (literal 13 and 26 clocks; no inference from their numerical echoes). Next: exact all-pair weight minimization in the c=2 surviving fan, then LP for more components; separately transport to higher scales. Unrestricted Lonely Runner remains open.
