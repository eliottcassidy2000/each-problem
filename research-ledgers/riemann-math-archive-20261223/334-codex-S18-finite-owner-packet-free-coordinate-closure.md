# Transfer 334/5047 — Codex S18: finite owner doubling closes on explicit short-relation-free strata

Source [historical S18](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7377-L7393), [HYP-7083](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/hypotheses/HYP-7083-finite-t-owner-doubling-packet.md), [HYP-7084](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/05-knowledge/hypotheses/HYP-7084-owner-packet-parallel-class-current.md). The first duplicate owner tooth is already favorable; the second is the finite fourteen-half-sector packet. Later work isolates the synchronized and noncommon gcd-wall remainders but does not bound the latter uniformly. We close two broad strata of the literal finite packet, not merely its limiting value.

## Result

Let E={0,e1,...,e5}, t>max(E), F=E∪{t}. Call a coordinate of (e1,...,e5,t) K-free when every integer relation Σu_i e_i+u_6 t=0 with max|u_i|≤K has zero coefficient at that coordinate.

- If **the owner t is 898-free**, then |Δ_F(2t)|<0.093786.
- If **two designated slow coordinates are 2198-free**, even if t participates in short relations among the remaining coordinates, then |Δ_F(2t)|<0.095775.

Both are below the archived 0.097 propagation slack. These are effective sufficient conditions for infinite families. In particular t>898Σ e_i implies the first, but the relation test is sharper. A counterexample to the one finite packet bound must have a short relation involving t, and at least four slow coordinates involved in some short relation at the larger cutoff. Neither condition implies finitely many speeds. No claim about every multiplier w or the full LRC proof.

## Retain fourteen owner half-sectors, not a seven-sector marginal

Let S be five slow sectors, q=floor(14{tx}), c=floor(q/2), M={1,...,6} minus S and c. In units 1/7 the integer packet is

    K(S,q) = 7[q mod7 belongs to M]−1, if |M|=1; otherwise 0.

The finite correction is exactly E[K(S,q)]/7. Retain three slow coordinates with their actual joint law with t, and replace the two free slow coordinates by independent uniform phases, independent of the retained four variables. For a retained unordered multiset T of three slow sectors and the owner half-sector q, set

    f(T,q) = (1/343) Σ_(u,v in 0..6) K(T∪{u,v},q).

The 84×14 retained states are weighted by unknown real nonnegative masses. Their aggregate slow marginals count 3/7 per sector, and owner q is uniform 1/14. Their three slow pair projections belong to three times the original 22-vertex unordered pair-ray convex hull. Additionally the three mixed (slow,owner) pairs give a new **ordered 7×14 ray bank**. Keeping its half-sector and order is essential; a 7×7 symmetrized pair bank would not express the actual packet.

## Ordered mixed ray theorem

For positive coprime reduced speeds A<B, take the joint 14×14 cell law of ({Ax},{Bx}). In the Fourier expansion of a bin indicator, a nonzero frequency h has coefficient proportional to [exp(−2πihj/14)−exp(−2πih(j+1)/14)]/h. Integration on the line leaves frequency pairs (Bh,−Ah). Therefore multiplication of the deviation from independent uniform by AB makes every nonconstant term depend only on A,B mod14. The series is absolutely convergent along nonzero h. If either is zero mod14, all those terms vanish. Collapse adjacent cells in the first coordinate to get the ordered 7×14 law; this is linear and preserves the ray.

For any residues a,b in 1..13 with gcd(a,b,14)=1, choose the product-minimal positive coprime pair A<B with those residues. Such a pair exists: take A=a and choose B=b mod14 avoiding prime divisors of a not dividing 14 by CRT; the divisors of 14 already satisfy the compatibility criterion. Every actual pair with the key lies on the line segment from uniform to its endpoint (scale A_min B_min/(AB)≤1). There are 132 keys, plus uniform = 133 ray-bank vertices (not asserted all distinct or extreme). Construct the search bound by first finding one representative for each key; the maximum initial product is 520. Searching all ordered pairs below this product proves exact minima. This is a finite construction of a universal arithmetic law, not a bounded-speed assumption.

In the LP write p_{T,q} for retained masses, λ for slow pair mixtures, and η for mixed pair mixtures (all normalized to sum one). Impose the 28 slow pair constraints and 98 ordered mixed pair constraints

    Σ p_{T,q} n_ij(T) = 3 Σ λ_k P^k_ij,
    Σ_T p_{T,q} m_i(T) = 3 Σ η_k Q^k_iq.

All actual retained joint laws satisfy these equalities and the marginal constraints. The two candidate surrogate objectives are ±f(T,q). With x=(p,λ,η), Ax=b, x≥0, replay gives explicit rational dual vectors y satisfying y^TA≥c^T and y^Tb equal to

    positive: 2148739/28000000 (<0.077),
    negative: 1628341/42000000 (<0.039).

The exact check has 1176+22+133=1331 columns per sign, 2662 inequalities. It is solver-independent; LP was only used to discover the rational witnesses. The model bound is thus far below the slack. It does not claim pair data reconstruct the complete physical three-slow/owner distribution.

## Transfer to the actual finite orbit

Use the positive squared Fejér/Jackson density J_m with Fourier support |k|≤2m−2 from [transfer 333](https://github.com/eliottcassidy2000/each-problem/commit/a4e721a68d9c03ef69c52bacb5f71290b2d6c59c). Convolve actual and surrogate joint law with independent copies on **all six coordinates**. Under the stated short-relation-free promise their Fourier coefficients agree on the full cube, so smoothed measures are equal.

The integer packet takes only −1,0,6: one adjacent change in any coordinate alters it by at most seven, i.e. normalized change at most one. Each slow marginal is uniform; translation by signed distance z crosses on average 7|z| sector boundaries. The owner marginal crosses on average 14|z| half-sector boundaries. Applying the triangle inequality successively to six coordinates on each of the two measures gives

    |Δ_actual−Δ_model| ≤ 2(5·7+14) E||Z|| = 98 τ_m.

This bound deliberately retains the owner's extra bit. No independence between original physical coordinates is assumed. For b_k=(m−|k|)_+ and a_k=(b*b)_k/Σ b_j²,

    τ_m=1/4−(2/π²) Σ_(odd k≤2m−2) a_k/k².

Use π<355/113 (exact Machin formula alternating-series check included), giving a rational upper bound. With m=1100, τ<0.000191581; 0.077+98τ <0.095775. The frequency cutoff is 2198. This proves the two-free theorem.

For an owner-free coordinate, replace just t's phase by independent uniform while retaining all five slow phases jointly. Its model is exactly the microcell limit C_2(E) from THM-891, for which −20/441≤C_2≤115/2401. The same six-coordinate transfer bound holds. With m=450, τ<0.000468252; 115/2401+98τ <0.093786, giving cutoff 898. Thus the positive and negative inequalities are both strict, even at finite t, in these relation strata. We have not bounded the remaining highly linked finite t wall sum.

## Cross-archive transfer questions

- [THM-828 punctured reflection-syndrome join](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-828-n9-s2-parity-syndrome-join-reduction.md): retaining the actual half-layer mark before gluing recovers information lost in lower observations. The ordered pair bank here restores exactly the owner parity projection, not an entire tournament tiling.
- [Fourteen-rail V4 carry-anchor defect](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/01-canon/theorems/THM-2804-fourteen-rail-v4-configuration-completion-and-eleven-carry-anchor-defect.md): abstract symmetry can fail to transport physical capacity; here owner/slow roles cannot be swapped when computing ray minima.
- [Ordered-simplex factorial rays and Berggren Hessian gauge](https://github.com/eliottcassidy2000/math/blob/ab9b061e903d847a24d3eb38e3284c4d12dc4585/07-reflections/ordered-simplex-factorial-rays-and-berggren-hessian-gauge-codex-20260814.md): ordered ray decomposition keeps the coupling otherwise lost in moments; here explicit 7×14 constraints replace a scalar parity average.
- [Abstract-structures mechanism atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/README.md), in particular exact vs noisy traces, suggests proving equality of the convolved laws first. [Numerology fourteen](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md) records the characteristic-seven period-14 Hasse jets, a different exact local coordinate chart. [Translations signed triangle circulation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/triangle-circulation.md) keeps its principal register separately; our residue-free criterion similarly separates the owner mode and the actual joint phase. These are structural parallels, not proofs transferred across problems.
- Peer [modular marked-length strongification](https://github.com/eliottcassidy2000/each-problem/commit/180d9151accb3c8dae9fdb48ec00f75f5308acd2) requires both parity and literal size marks; here the exact 14-sector owner projection plays a related role. The peer's [CHORD shift covariance](https://github.com/eliottcassidy2000/each-problem/commit/c145248329c013974ebd21530ce471dde7691427) likewise changes when the arithmetic divisor condition is retained. Neither implies a prime adjacency law.

## Exact replay

741 ordered mixed ray comparisons through speed 39, 2662 exact signed dual inequalities, rational smoothing checks. Python standard library only for validation. No solver needed.

```python
from itertools import product,combinations,combinations_with_replacement
from fractions import Fraction as F
from collections import Counter
from math import gcd,lcm
def packet(S,q):
 M=set(range(1,7))-set(S)-{q//2}
 return 7*(q%7 in M)-1 if len(M)==1 else 0
def dist(a,b,n,m):
 P=lcm(n*a,m*b);wall=sorted({i*P//(n*a)for i in range(n*a+1)}|{i*P//(m*b)for i in range(m*b+1)})
 C=Counter()
 for x,y in zip(wall,wall[1:]):C[(n*a*x//P%n,m*b*x//P%m)]+=y-x
 return {k:F(v,P)for k,v in C.items()}
pairs=list(combinations_with_replacement(range(7),2));mixed=list(product(range(7),range(14)))
def olddist(a,b):
 Z=dist(a,b,7,7)
 return [Z.get((i,j),0)+(Z.get((j,i),0)if i!=j else 0)for i,j in pairs]
mins={}
for a,b in combinations(range(1,40),2):
 if gcd(a,b)==1 and a%7 and b%7:
  key=tuple(sorted((a%7,b%7)))
  if key not in mins or a*b<mins[key][0]*mins[key][1]:mins[key]=(a,b)
verts=[[F(1 if i==j else 2,49)for i,j in pairs]]+[olddist(*ab)for ab in mins.values()]
# ordered 14 ray representatives. all gcd-admissible keys, including zero (uniform).
mins14={}
for a,b in product(range(1,14),repeat=2):
 if gcd(a,b,14)!=1:continue
 B=b
 while B<=a or gcd(a,B)!=1:B+=14
 mins14[a,b]=(a,B)
cap=max(a*b for a,b in mins14.values())
for a in range(1,cap+1):
 for b in range(a+1,cap//a+1):
  if gcd(a,b)==1 and a%14 and b%14:
   key=(a%14,b%14)
   if a*b<mins14[key][0]*mins14[key][1]:mins14[key]=(a,b)
v14=[[F(1,98)]*98]
for ab in mins14.values():
 Z=dist(*ab,7,14)
 v14.append([Z.get(ij,0)for ij in mixed])
def build(v):
 states=list(product(combinations_with_replacement(range(7),v),range(14)))
 ns=len(states);nv=len(verts);nm=len(v14);pairnum=v*(v-1)//2
 A=[[F(1)]*ns+[F(0)]*(nv+nm),[F(0)]*ns+[F(1)]*nv+[F(0)]*nm,[F(0)]*(ns+nv)+[F(1)]*nm];B=[F(1)]*3
 for j in range(7):A.append([F(S.count(j))for S,q in states]+[F(0)]*(nv+nm));B.append(F(v,7))
 for j in range(14):A.append([F(q==j)for S,q in states]+[F(0)]*(nv+nm));B.append(F(1,14))
 for i,p in enumerate(pairs):
  A.append([F(sum((S[u],S[w])==p for u,w in combinations(range(v),2)))for S,q in states]+[-pairnum*V[i]for V in verts]+[F(0)]*nm);B.append(F(0))
 for i,(s,q0) in enumerate(mixed):
  A.append([F(S.count(s)if q==q0 else 0)for S,q in states]+[F(0)]*nv+[-v*V[i]for V in v14]);B.append(F(0))
 tail=list(product(range(7),repeat=5-v))
 obj=[F(sum(packet(S+T,q)for T in tail),7*len(tail))for S,q in states]+[F(0)]*(nv+nm)
 return A,B,obj,[range(ns),range(ns,ns+nv),range(ns+nv,ns+nv+nm)]
duals=[[3, 1, ['3/1000000', '-10293/500000', '3/28000000', '0', '0', '0', '0', '0', '0', '0', '37751/1000000', '36359/1000000', '50861/250000', '7879/31250', '89629/500000', '29287/200000', '0', '0', '225317/1000000', '14631/100000', '16941/125000', '0', '0', '0', '-4683/1000000', '-12767/1000000', '-2289/200000', '-16331/1000000', '-8267/500000', '-8089/500000', '-2869/200000', '3157/1000000', '-6511/500000', '51/100000', '-169/20000', '-136/15625', '151/31250', '-2927/250000', '-399/40000', '-2443/250000', '-633/62500', '-2927/500000', '-3971/1000000', '-2443/500000', '-1909/500000', '-397/200000', '-4377/1000000', '-4021/1000000', '-2189/1000000', '-733/200000', '-1833/1000000', '0', '0', '-1493/1000000', '-15783/250000', '-71357/1000000', '-47067/1000000', '-18063/500000', '28691/1000000', '28691/1000000', '-3121/50000', '-9397/250000', '-3297/200000', '28691/1000000', '28691/1000000', '28691/1000000', '0', '-883/1000000', '-11741/250000', '-79197/1000000', '-28571/1000000', '177/50000', '73053/1000000', '-3157/1000000', '-3513/50000', '547/125000', '13429/1000000', '19153/250000', '59213/1000000', '-3157/1000000', '0', '13/4000', '-6201/125000', '7939/500000', '-47067/1000000', '-17707/500000', '75799/1000000', '3283/250000', '3257/200000', '-18531/500000', '6359/250000', '48891/500000', '3551/50000', '2927/250000', '0', '3971/1000000', '4683/1000000', '-72069/1000000', '6307/1000000', '7019/1000000', '3971/1000000', '1079/200000', '6107/1000000', '6307/1000000', '-20603/500000', '40191/500000', '52603/1000000', '3971/1000000', '0', '4377/1000000', '5089/1000000', '-22357/500000', '-11843/250000', '8091/500000', '65121/1000000', '4377/1000000', '-27443/500000', '-4173/125000', '17199/1000000', '4377/1000000', '61359/1000000', '4377/1000000', '0', '733/200000', '-40141/1000000', '-39021/1000000', '1921/125000', '-37143/1000000', '43351/1000000', '733/200000', '-63437/1000000', '1921/125000', '-41511/1000000', '733/200000', '733/200000', '733/200000', '-4377/1000000', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'], '2148739/28000000'], [3, -1, ['1/500000', '120933/7000000', '1/42000000', '0', '0', '0', '0', '0', '0', '0', '-1371/250000', '0', '0', '2821/1000000', '26269/500000', '70817/1000000', '34139/250000', '21819/500000', '0', '0', '0', '0', '0', '0', '2889/500000', '-147/1000000', '229/1000000', '-147/1000000', '-147/1000000', '229/1000000', '2889/1000000', '2889/500000', '7847/1000000', '1607/200000', '1607/200000', '8223/1000000', '7309/1000000', '653/100000', '2197/250000', '1419/200000', '8411/1000000', '3937/500000', '2889/500000', '1607/200000', '7471/1000000', '7121/1000000', '12549/1000000', '7471/1000000', '7121/1000000', '653/100000', '6557/1000000', '0', '0', '-457/250000', '-457/250000', '-2769/1000000', '-19341/1000000', '-12717/500000', '-47347/1000000', '-8187/500000', '12091/1000000', '429/1000000', '-457/250000', '-457/250000', '-457/250000', '-2889/500000', '0', '-457/250000', '-457/250000', '-2769/1000000', '-129/50000', '-129/50000', '-47347/1000000', '-111/125000', '21751/500000', '-41/25000', '-457/250000', '-457/250000', '-457/250000', '1723/125000', '0', '-457/250000', '21093/500000', '-3521/1000000', '-20093/1000000', '-13093/500000', '-48099/1000000', '-41/25000', '-299/125000', '21469/500000', '-41/25000', '-511/1000000', '-129/50000', '12843/1000000', '0', '-457/250000', '-457/250000', '41057/1000000', '-41/25000', '-41/25000', '-47347/1000000', '-8187/500000', '-41/25000', '-457/250000', '21751/500000', '-41/25000', '-457/250000', '12843/1000000', '0', '-457/250000', '-27/200000', '-27/200000', '-8283/1000000', '-41/25000', '-23203/500000', '53/1000000', '-12173/1000000', '-3171/500000', '-41/25000', '21751/500000', '-323/1000000', '1817/125000', '0', '-129/50000', '-111/125000', '-111/125000', '-79/62500', '-13093/500000', '-47159/1000000', '-7/10000', '-363/250000', '-41/25000', '-129/50000', '-129/50000', '44067/1000000', '1723/125000', '457/250000', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'], '1628341/42000000']]
checks=0
for a,b in combinations(range(1,40),2):
 g=gcd(a,b);A=a//g;B=b//g
 Z=dist(a,b,7,14)
 if A%14==0 or B%14==0:
  want=[F(1,98)]*98
 else:
  u,v=mins14[A%14,B%14]; V=dist(u,v,7,14);ratio=F(u*v,A*B)
  want=[F(1,98)+ratio*(V.get(ij,0)-F(1,98))for ij in mixed]
 assert [Z.get(ij,0)for ij in mixed]==want
 checks+=1
print('mixed ordered ray comparisons',checks,'vertices',len(v14))
A,B,obj,groups=build(3)
n=0
for v,s,y,claimed in duals:
 c=[s*x for x in obj];y=list(map(F,y))
 assert all(sum(y[i]*A[i][j]for i in range(len(A)))>=c[j]for j in range(len(c)))
 bound=sum(y[i]*B[i]for i in range(len(B)))
 assert bound==F(claimed) and bound<F(77,1000)
 n+=len(c)
print('exact dual inequalities',n)
def atan_part(q,n):return sum(F((-1)**j,(2*j+1)*q**(2*j+1))for j in range(n))
assert 16*atan_part(5,5)-4*atan_part(239,2)<F(355,113)
def moment_upper(m):
 b={k:m-abs(k)for k in range(1-m,m)};norm=sum(v*v for v in b.values())
 s=sum(F(2*sum(v*b.get(k-i,0)for i,v in b.items()),norm*k*k)for k in range(1,2*m-1,2))
 return F(1,4)-s/F(355,113)**2
assert F(77,1000)+98*moment_upper(1100)<F(97,1000)
assert F(115,2401)+98*moment_upper(450)<F(97,1000)
print('two-free',float(F(77,1000)+98*moment_upper(1100)),'owner-free',float(F(115,2401)+98*moment_upper(450)))

```

Next: incorporate the joint law of three retained movers plus the owner into a smaller conditional certificate for just one free slow coordinate, or exploit the source's synchronized-deck subtraction on the fully linked cores. Pair-sector constraints alone did not certify a one-free model at the target (the numerical relaxation gives positive risk around 0.313; this is a relaxation value, not an actual counterexample).
