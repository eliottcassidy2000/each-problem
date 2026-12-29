# Ghost-packing ceiling: exact high-clearance branches (transfer 579)

Source [opus July19 S406 THM-1292, complete proof and referee](https://github.com/eliottcassidy2000/math/commit/fa49a0f12014b87f36c1e946a365078fc3811026). It gave the ghost-packing ceiling and left equality rigidity unfinished. Here the entire high-level set is closed, not only its global maximum.

Let integers g>=2,K>=2 and S={1,...,g−1,Kg}. For every real M>1/(g+1), the phases having min_{v in S}||vt||>=M, modulo t↔1−t, are exactly

    t=(r−f)/g,  1<=r<g, gcd(r,g)=1, inverse u=r^(-1) mod g in [1,g−1],
    f in [(l+M)/K, min((l+1−M)/K,(1−gM)/u)], l=0,1,2,...

Nonempty interval iff M <= (K−u*l)/(Kg+u), and its high branch exists iff K>u[(g+1)l+1]. Thus it has exact maximum M_{u,l}=(K−u*l)/(Kg+u). This formula applies to arbitrary real M, with no height cutoff. In particular unique reflected global maxima t=K/(Kg+1) and 1−K/(Kg+1). Every other u>=2 or l>=1 peak <=K/(Kg+2); that alternate branch bound is attained at u=2,l=0 whenever g is odd (on the strict high band when K>2).

Proof. On the g+1 points jt, 0<=j<=g, every consecutive gap except possibly the pair {0,gt} has length >=M. The points are distinct since all core speeds and Kg have positive clearance. Since (g+1)M>1, the ghost pair is adjacent with a gap f<=1−gM<M. It is the shorter separation (f<1/g<=1/2). Reflect so gt=r−f mod g; then t=(r−f)/g, 1<=r<=g. If d=gcd(r,g)>1, speed g/d has distance f/d<M, contradiction. Therefore r is a unit and r<g.

For each 1<=j<g, let b_j be jr mod g in [1,g−1]. Its phase equals (b_j−jf)/g in (0,1). Since b_u=1, u is a core speed. For j!=u,
(b_j−jf)−(1−uf) >= 1−(g−1−u)f>0. On the other side, 1−(b_j−jf)/g>=1/g. The core minimum is therefore exactly (1−uf)/g (which is <=1/g; u's phase <=1/2). Far clearance equals ||Kf||. Thus the two simultaneous inequalities give precisely the stated interval. Conversely, each such f obeys f<=1−gM<M and the same argument proves all clearances >=M. Intervals of distinct l and reflected unit labels are distinct: f is uniquely the shorter ghost gap and the negative orientation selects a unique reflection representative. The nonemptiness condition is immediate for M<=1/2 and supplies the listed peak; at f=(l+M)/K the core and far constraints bind. For M>1/2 there are no intervals (the upper endpoint is below lower, irrespective of the peak formula); all displayed peaks <1/g<=1/2. This proves the claimed high branch classification. The primary u=1,l=0 has M=K/(Kg+1) >1/(g+1), witnessed directly, so global maximum unique up to reflection.

Specializing g=13,K=14 gives Q=183 and M=14/183 as archive. In the strict range M>14/184, the only high branch is u=1,l=0; for g>=3 and M>K/(Kg+2), (1−gM)<=(1−M)/K since K(g−3)+2>0. If M=K/Q−delta the exact reflected window is therefore [K/Q−delta,K/Q+delta/(Kg)]. For any superset V containing S, this is a necessary condition (a subset of the window). At equality, V may contain precisely any additional speed avoiding the danger classes 0, ±g, ±2g,..., ±(K−1)g mod Q, because K inverse mod Q is −g. This completes the archive's phase rigidity without asserting uniqueness of all arbitrary covering sets.

Note prior transfers' fixed prefix bounds are distinct. The classification uses the literal absent difference g in a block of g+1 points, not a general high-level spectrum.

## Replays
* 49,686 speed checks at primary phase for 2<=g<=50,2<=K<=40.
* 5,531,829 reduced reflected time comparisons at midpoint M=(K/Q+K/(Q+1))/2, g,K<=16, denominators<=4Q. Exact integer comparisons verified the high window formula including g=2 endpoint cap.
* 60,962 actual high-clearance reduced phases for g<=12,K<=18, denominators<=2Q. Direct core+far score agrees with inverse-u formula.

```python
from math import gcd
checks=0
for g in range(2,17):
 for K in range(2,17):
  Q=K*g+1; D=2*Q*(Q+1); P=K*(2*Q+1)
  V=list(range(1,g))+[K*g]
  for q in range(2,4*Q+1):
   for a in range(1,q//2+1):
    if gcd(a,q)!=1: continue
    actual=min(min(v*a%q,q-v*a%q) for v in V)*D>=P*q
    b=q-g*a
    predicted=(b>=0 and K*D*b>=P*q and D*b<=(D-g*P)*q and K*D*b<=(D-P)*q)
    assert actual==predicted
    checks+=1
print(checks) # 5531829
```

Cross-topic: keeping the one ghost interval as a marked port allows an exact inverse-rung decode. Analogous to [Erdos's mixed deletion threshold](https://github.com/eliottcassidy2000/each-problem/commit/bd6377d6cf609ce0618de1ebf5622c2d398311db), one physical deficit is not interchangeable with a count of deleted marks. No implication to general LRC, Collatz or Chan–Pak.
