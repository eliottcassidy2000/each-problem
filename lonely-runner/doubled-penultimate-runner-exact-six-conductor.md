# The doubled penultimate runner has exact modulus-six tightness

Source: [S593](https://github.com/eliottcassidy2000/math/commit/cfbe6c97f78ecb7aeca89e2e9ead64786ac95771) identifies 12->24 in the n=14 initial AP, doubling shell {3,24} mod27. The mechanism persists infinitely, with a converse, not merely through a bounded search.

**Theorem.** For every n>=8, let D=n-2, V={1,...,D-1,D+1,2D}. Then M(V)=1/n iff n=2 mod6; otherwise M(V)>1/n. In the tight family 2n-1 is divisible by 3, the removed runner D is divisible by 6, and new runner 2D is -3 mod (2n-1). Thus the exact same nonunit double-shell/empty-shell mechanism occurs at every n=6k+2>=8.

Proof. At t=1/n every runner is nonzero mod n and clearance is 1/n, so M>=1/n. For strict >1/n, the first D-1 runners must be strictly safe. By the [full AP Farey tent theorem](https://github.com/eliottcassidy2000/each-problem/commit/8e3174d4fabe4ef060caa3ac5af24b457e691f38), the only candidate open intervals lie in cells of Farey order D-1 with parent denominators a,c satisfying a+c=D or D+1 (because a+c>=D and peak 1/(a+c)>1/n). Write s=a+c and mediant t0=j/s. The open safe sides have widths (1/s-1/n)/a and (1/s-1/n)/c.

If s=D+1=n-1, the added runner D+1 vanishes at t0 and its deviation anywhere on either open side is <1/(na) or <1/(nc), hence it blocks the whole interval.

If s=D=n-2, the added runner 2D vanishes at t0 and its deviation on either side is <4/(na) or <4/(nc). Thus it blocks every side having a parent denominator >=4. When D divisible6, the coprime parent denominators satisfy gcd(a,D)=gcd(c,D)=1, so each is either 1 or >=5. The only remaining left side with a=1 has t0=1/D and its left endpoint t=1/n. Throughout that interval (D+1)t ranges from 1-1/n to 1+1/D. The portion above 1+1/n is not necessarily blocked by D+1; it must be checked using 2D. At t=(n+1)/(n(n-1)), the distance 2D*t to nearest integer is 4/(n(n-1)) <1/n for n>=8. Since 2D*t<=2 at t0 and rises monotonically throughout the left interval, it stays within 1/n from 2 from that crossover through t0. Before the crossover D+1 is within 1/n of 1. This covers the whole side. Reflection covers c=1. Hence strict improvement is impossible.

Conversely if n odd, choose parent a=2 (coprime to odd D); if n even but D not divisible3, choose a=3. Put c=D-a>0. These are admissible parent denominators in Farey order D-1. The mediant has j satisfying aj=1 mod D and 0<j<D. At the left safe endpoint t*=j/D-2/(naD), runner 2D has clearance 4/(na)>1/n (and <=1/2). Runner D+1 has residue modulo 1 equal to j/D-2(D+1)/(naD), strictly between 1/n and 1-1/n: for a=2, j/D=(D+1)/(2D); for a=3, j/D=(kD+1)/(3D), k=1 or 2. The asserted inequalities follow directly for D>=6, n=D+2. Move a sufficiently small positive distance from t* toward t0: AP core is then strictly safe and both added runners remain strictly safe by continuity. So M>1/n. This proves the equivalence.

**All single replacements of the n=14 AP.** Independently, remove any u from {1,...,13}, compute each open core-safe component (l,r) at 1/14 via exact rational endpoints. A replacement w must have a single integer k with wr-1/14<=k<=wl+1/14 for each component; in particular w<=floor(2/(14 max(r-l))). The maximum ceiling across all thirteen deletions is 52; every deletion has a nonempty strict core. Exhausting this finite bank forces w=u, except u=12 allows w=24. Hence n=14's displayed sporadic is the *only* nontrivial single replacement at unbounded replacement height. The same replay n=3..30 yields only (n,u,w)=(3,1,4),(5,2,7),(6,2,9),(8,6,12),(14,12,24),(20,18,36),(26,24,48). Every listed maximum is exactly 1/n. This finite bank does not prove arbitrary multiple substitutions or the general LRC.

```python
from fractions import Fraction as F
from math import gcd
def dist(x):return min(x%1,1-x%1)
def safe(V,n):
    pts=sorted({F(0),F(1)}|{(F(k*n+s,n*v))%1 for v in V for k in range(v+1) for s in (-1,1)})
    raw=[(a,b) for a,b in zip(pts,pts[1:]) if min(dist(v*((a+b)/2)) for v in V)>F(1,n)]
    # All endpoints were genuine equality for some runner, so strict components cannot merge across them.
    return raw
def mex(V):
    best=F(0)
    for a in V:
      for b in V:
       if a>b:continue
       D=a+b
       for m in range(1,D):
        best=max(best,min(F(min(v*m%D,D-v*m%D),D) for v in V))
    return best
for n in range(3,31):
 AP=set(range(1,n));out=[];mx=0;missing=[]
 for u in sorted(AP):
  V=AP-{u};I=safe(V,n)
  if not I:missing.append(u);continue
  a,b=max(I,key=lambda x:x[1]-x[0]);W=int(F(2,n)/(b-a));mx=max(mx,W)
  for w in range(1,W+1):
   if w in AP:continue
   if all((w*r-F(1,n)).__ceil__()<=(w*l+F(1,n)).__floor__() for l,r in I):
    out.append((u,w,str(mex(sorted(V|{w})))))
 print(n,mx,missing,out,flush=True)

```
