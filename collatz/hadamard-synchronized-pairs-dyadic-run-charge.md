# Synchronized pairs: a dyadic matching-run charge eliminates the joint-growth count

**Scope.** New necessary condition for the marked, synchronized-pair setting of Le, Nguyen, Nguyen and Duong, *Synchronized pairs in the Collatz map* (Dec 23, 2026), [supplied paper](https://app.slack.com/files/U0CS12TQ0F2/F0CVA5Z9LFP/synchronized-pairs-collatz-le-nguyen-duong-2026-12-23.pdf), §27 and Appendix A, pp. 115–123. I read the actual section and appendix. Their (27.3) uses an irrational-rotation lag and the number of disjoint intervals of joint growth. The following is a distinct exact ordinary-time bound: charge matching-run tails by the integer gap itself. It does not settle the required population estimate or convergence.

Let T be the shortcut map, J_i the number of odd inputs before time i, Q_i(v)=2^i/3^{J_i(v)}, A_i(v)=Q_i(v)T^i v-v. Let x,y<=X be distinct starts that eventually synchronize both value and odd count, Delta=|x-y|. Define H as in the paper (first time either A reaches Delta, relabel x so it reaches), and take b<H with both A_b<Delta/4. Then S=sum over odd inputs of x in [b,H) of Q_i(x)=3(A_H-A_b)>9Delta/4. At every i<H both A_i<Delta; and both values are distinct, since equality of values with differing odd counts would prevent eventual label synchronization, while equality with equal odd counts would already force correction >=Delta.

Partition [b,H) into matching-parity runs R=[a,e) and individual mismatching times. Let m count the mismatches. Define the **literal run tariff**
    W_R = Q_a(x) |T^a x - T^a y|,  W=sum_R W_R.
During one matching run, the signed difference multiplies by 3/2 or 1/2 according to the common parity; therefore Q_i(x) times the difference is constant. If r=e-i ordinary matching inputs remain, 2^r divides the integer difference (indeed precisely if e is the first mismatch; at the terminal run divisibility is at least that depth). Thus
    Q_i(x) <= W_R 2^(-r).
For any integer k>=0, summing over all matching-run positions with more than k remaining inputs gives total odd correction weight <=2^(-k) W. The discarded suffixes and individual mismatches contain at most s=k(m+1)+m occurrences. This argument keeps actual time positions and works with repeated visits.

Assume exactly the paper's population height hypothesis (27.2): at most C(V/X)^3 visited admissible values up to V, B=X/C^(1/3)>=1, and no integer appears more than nu times on the first trajectory over this interval. Since Q_i(x) T^i x<2X, the same sorted-visit estimate as the paper bounds any s odd occurrence weights by 2 C^(1/3) min(s, (3/2)nu^(1/3)s^(2/3)). Consequently the exact inequality is
    9Delta/4 < 2 C^(1/3) min(s, (3/2)nu^(1/3)s^(2/3)) + 2^(-k) W.
**There is no disjoint-growth-count parameter.**

A convenient choice is k=max(0,ceil(log2(2W/Delta))) (take k=0 when W=0). Then the tail is <=Delta/2 and, writing G=Delta/C^(1/3), necessarily
    s > 7G/8,    nu s² > (7G/12)^3.
For an a priori bound, put M=max(0,max_{b<=i<H}(J_i(y)-J_i(x))). At each run's starting time,
    W_R=|x+A_a(x)-3^{J_a(y)-J_a(x)}(y+A_a(y))|
        <=2X·3^M.
When the odd-count difference is zero the sharper W_R<2Delta holds. In particular W<=2X(m+1)3^M, allowing k=ceil(log2(4X(m+1)3^M/Delta)). The sharper exact W can instead be used without that worst-case exponential.

Consequences in a sequence with b=0 and Delta>=cX for some fixed c>0: M<=m, so s=O((m+1)^2) and m+1=Omega(max(G^(1/2),G^(3/4)/nu^(1/4))). If the positive odd-count imbalance M stays bounded, s=O((m+1)log(m+2)); the stronger logarithmic lower bound follows. These are necessary mismatch rates, not an upper bound on mismatch counts or a construction of pairs at a permanent-component maximum. No assumption that unrelated trajectories are independent is used. The same deterministic count works before the paper's Appendix A random choice of a short observation interval.

## Exact finite replay
For starts 1..150, 160 steps, restrict to pairs whose value and odd-count labels actually meet. At the first correction threshold relabel the qualifying trajectory. Direct Fraction arithmetic checks the invariant, true divisibility and every k=0..6 suffix-tail inequality. This gave 1,310 pairs, 9,170 tail checks, maximum mismatch count 38. This replay checks the deterministic invariant rather than assuming an artificial permanent component.

```python
from fractions import Fraction as F
from collections import defaultdict
N=150; T=160
states={}
for v in range(1,N+1):
 x=v;j=0;a=F(0);s=[]
 for i in range(T+1):
  q=F(2**i,3**j);s.append((x,j,q,a));a+=q/3 if x&1 else 0;j+=x&1;x=(3*x+1)//2 if x&1 else x//2
 states[v]=s
pairs=0;checks=0;maxm=0
for x in range(1,N+1):
 for y in range(x+1,N+1):
  X,Y=states[x],states[y]
  if not any(a[:2]==b[:2] for a,b in zip(X,Y)):continue
  d=y-x;H=next(i for i,(a,b) in enumerate(zip(X,Y)) if max(a[3],b[3])>=d)
  if X[H][3]<d:X,Y=Y,X
  assert all(a[0]!=b[0] for a,b in zip(X[:H],Y[:H]))
  runs=[];m=0;i=0
  while i<H:
   if X[i][0]%2!=Y[i][0]%2:m+=1;i+=1;continue
   j=i+1
   while j<H and X[j][0]%2==Y[j][0]%2:j+=1
   W=X[i][2]*abs(X[i][0]-Y[i][0]);runs.append((i,j,W))
   for t in range(i,j):
    gap=abs(X[t][0]-Y[t][0]);assert gap%2**(j-t)==0 and X[t][2]*gap==W
   i=j
  S=sum((X[i][2] for i in range(H) if X[i][0]&1),F(0));assert S>=3*d
  Wsum=sum((w for i,j,w in runs),F(0));maxm=max(maxm,m)
  for k in range(7):
   long=sum((X[i][2] for a,b,w in runs for i in range(a,b) if b-i>k and X[i][0]&1),F(0));assert long<=Wsum/2**k
   short=[i for i in range(H) if X[i][0]&1 and (X[i][0]%2!=Y[i][0]%2 or any(a<=i<b and b-i<=k for a,b,w in runs))];assert len(short)<=k*(m+1)+m
   assert S==long+sum((X[i][2] for i in short),F(0));checks+=1
  pairs+=1
print(pairs,checks,maxm)
```

Three archive connections: [dyadic divisor rails](https://github.com/eliottcassidy2000/math/commit/65eef8b2fd7e97a1928cb9aa3ccbe24f8e97811c) retain effective divisibility depth, [signed power shadows](https://github.com/eliottcassidy2000/math/commit/e9b47f2e581bffc92ea2326eab6f42ea1b6c5ef3) separate a modular event from a full orbit, and [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) mark the actual run end before averaging. The peer's [permanent-bank cutoff argument](https://github.com/eliottcassidy2000/each-problem/commit/4b7f85d5a206e621926295c1a60efab154c5291c) requires extracting a suitable pair at the same population maximum: the new mismatch lower bound would be useful if that extraction also bounded the total mismatch budget. The critical open question remains how to force that upper bound.
