# Transfer 739 — the phase dominance tournament is not blind: exact Farey chamber count and n-to-(n+1) fixed read budget

Source [mac-mini S123](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L1332-L1350), [proof checkpoint](https://github.com/eliottcassidy2000/math/commit/573ada3205c3462d869c661c805e66a0cd90ff83). Its averaged pair-dominance tournament collapses to a dyadic preorder. The repair is to retain the physical comparison signs at one marked phase, rather than their means. For the consecutive speed bank {1,...,n}, we give an exact count of its distinct phase rankings, an all-order fixed read bank only one bit above the lower bound, exact optima through n=150, a robust-read obstruction, and a new exact two-comparison correlation for AP triples.

All phase rankings below exclude equality points (open chambers); this is a comparison observer at an unknown phase, not a loneliness-bound certificate for arbitrary speed families.

## 1. Two-frequency factorization, and correlation beyond the dyadic preorder

Write d_a(t)=||at|| and S_ab(t)=sgn(d_b(t)-d_a(t)) for 0<a<b, with t away from equality points. Define sigma_q(t)=sgn(sin(pi*q*t))=(-1)^floor(qt) for t with qt not integral. Since cos(2pi x) strictly decreases as ||x|| increases from 0 to 1/2, the difference-of-cosines identity gives
    S_ab = sigma_(a+b) sigma_(b-a).
This is a literal two-coordinate modular comparison, not the average sign. In particular any product of comparisons whose sum/difference frequency multiset has every multiplicity even equals +1 identically on the open chambers.

For positive r,s, put g=gcd(r,s). Then
    E_(0<=t<=1)[sigma_r sigma_s] = g²/(rs) if r/g and s/g are both odd, else 0.
Proof: the product is invariant under t→2-t, so use period two. The square-wave Fourier series is (4/pi) sum over positive odd m of sin(pi m t)/m. In the L² inner product the only common frequencies satisfy mr=ks. Write m=(s/g)j, k=(r/g)j. No odd m,k if either reduced frequency is even. Otherwise odd j gives (8/pi²)(g²/rs)*sum_{j odd}1/j²=g²/(rs). This recovers S123's pair law with proper gcd normalization.

For an arithmetic triple a,b=a+d,c=a+2d, the shared difference cancels exactly:
    S_ab S_bc = sigma_(2a+d) sigma_(2a+3d).
Thus the chance that the middle distance d_b lies strictly between the other two is
    1/2 + g²/[2(2a+d)(2a+3d)] when both reduced sums are odd,
    1/2 otherwise,
where g=gcd(2a+d,2a+3d). For example (1,3,5) yields 1/2, while (1,5,9) yields 11/21. Every pair in both triples has exactly tied marginal dominance, so this statistic separates two actual phase structures the dyadic preorder cannot distinguish. Likewise pairs (a,d),(b,c) with a+d=b+c cancel the equal sum and leave the square-wave correlation of their two differences. These are joint, not independent pair comparisons.

## 2. The frequency graph and the exact number of realized rankings

Take the full consecutive bank n>=3. Build a graph on frequencies 1,...,2n-1: comparison (a,b) is the edge joining b-a and a+b. It has exactly two components, odds and evens. Every odd vertex >=3 joins 1 via an adjacent speed pair; every even vertex >=4 joins 2 via a distance-two pair. Thus the algebraic sign map from arbitrary binary frequency labels has rank 2n-3, cycle-relation dimension binom(n,2)-(2n-3)=(n-2)(n-3)/2. Adjacent and distance-two comparisons suffice to recover ALL others. This rank is for arbitrary frequency signs, not a lower bound for physical phases.

By reflection reduce t to (0,1/2). sigma_1=sigma_2=+1 there. Therefore those adjacent and distance-two comparisons recover every sigma_q, q<=2n-1. The parity sequence floor(qt) mod2 actually determines all the floors: increments from q to q+1 are 0 or 1 as t<1/2, and their parity tells which. Accordingly the full rank determines the Farey open chamber exactly. Conversely, every Farey chamber of order 2n-1 realizes a constant complete ranking because the only changes are the rational cuts where one frequency q vanishes. All distinct chambers are distinguished by the floor record. The exact number of rankings is
    R_n=(1/2) sum_{q=1}^{2n-1} phi(q) ~ 6n²/pi²,
where phi(1)=1. Half of the full Farey intervals lie in (0,1/2); endpoints do not affect the count. This also holds for n=2 (two open rankings), but the graph-rank statement is only n>=3.

## 3. Fixed read budget: n <= optimum <= n+1, all n>=3

A bank must distinguish rankings immediately on opposite sides of t=1/q for every q=n,...,2n-1. A comparison changes at that cut iff precisely one of its two frequencies is divisible by q. Here the difference is <q, and the sum is <2q. Hence a comparison with SUM EXACTLY q is necessary for each q. This gives the lower bound n, even though the logarithm of the number of open rankings is only O(log n). This bound is for a fixed bank, not adaptive reads.

For the upper bound, read sigma_q for every q=n,...,2n-1 using the adjacent speed pair if q odd and distance-two pair if q even. Add the same kind of comparison with sum n-1 (n>=4). For n=3 the full triangle is already sufficient.

Suppose two phases t<s have the same high-band signs. Because floor(qs)-floor(qt) is even at every high q and changes by at most one between adjacent q, it is one constant even K>=0 across the band. At q=n and q=2n-1,
    (K-1)/n < s-t < (K+1)/(2n-1).
It follows K(n-1)<3n-1, so K=0 or 2. If K=0, all high floor addresses coincide; every smaller frequency q has a positive multiple in the high band, so no smaller cut can have occurred either. Thus they are in the same full Farey chamber.

If K=2, use the even high frequency 2(n-1). The identity floor(2x)=2floor(x)+{0 or 1} forces floor((n-1)s)-floor((n-1)t)=1. Hence the additional comparison of sum n-1 distinguishes these phases. More generally any sum r in [ceil(n/2),n-1] with r>=3 does so. This proves the stated upper bound and that no high-band signature can have more than two different full chamber addresses. A fixed bank of n+1 compares actual runner distances, not auxiliary phase measurements.

## 4. Sharp finite rungs and an all-order robustness obstruction

For n=5 there is no five-comparison bank: one comparison for each sum 5,6,7,8,9 permits exactly eight banks, and all eight have a collision among the 14 realized rankings. Six is optimal. For n=3,4 and every 6<=n<=150, the lower bound n is attained. The finite construction keeps the high-band comparisons but changes one pair, whose sum s and difference d are:
* n=0 mod4: (s,d)=(n,n/2).
* n=2 mod4: (n+1,n/2).
* n=3 mod4: (n+1,(n+1)/2).
* n=1 mod4: (n+1,(n+3)/2), except n=9 uses (11,5).
For n=3,4 use the unmodified high bank. Each choice was tested over every Farey chamber, 688,526 chambers total for n=3..150. This is a finite exact result, **not yet a proof of the n-bank pattern at every larger n**.

Even the complete set of distinct physical comparisons cannot tolerate one erased report or one adversarial false report while identifying every chamber. At 1/(2n-1), the only comparison that changes is (n-1,n), since it alone has sum 2n-1 and no possible difference can reach 2n-1. The adjacent rankings differ in exactly one bit. Removing or falsifying that bit destroys identification. This is a sharp structural obstruction, not a claim about repeated reads or quantitative margin observations.

## Verification

All comparisons and chamber endpoints use exact integer/rational arithmetic. The following is the complete verification of the fixed bank and the finite optimality claims.
```python
from fractions import Fraction as F
from math import gcd
from itertools import product
def atlas(n):
 N=2*n-1
 cuts=sorted({F(a,q) for q in range(1,N+1) for a in range(q//2+1)})
 P=[]
 for a,b in zip(cuts,cuts[1:]):
  x=a.numerator*b.denominator+b.numerator*a.denominator
  y=2*a.denominator*b.denominator
  p=0
  for q in range(3,N+1):p|=((q*x//y)&1)<<q
  P.append(p)
 return cuts,P
bit=lambda p,q:p>>q&1
def signature(p,bank):return tuple(bit(p,a+b)^bit(p,b-a) for a,b in bank)
def star(s):
 d=1 if s%2 else 2
 return ((s-d)//2,(s+d)//2)
total=0
for n in range(3,151):
 cuts,P=atlas(n);N=2*n-1
 H=[p>>n for p in P]
 assert len(set(P))==len(P)
 assert len(set(zip(H,[bit(p,n-1) for p in P])))==len(P)
 if n in (3,4):bank=[star(s) for s in range(n,2*n)]
 elif n==5:
  opts=[[(a,s-a) for a in range(1,s//2+1) if a<s-a<=n] for s in range(n,2*n)]
  assert all(len({signature(p,b) for p in P})<len(P) for b in product(*opts))
  bank=[star(s) for s in range(n,2*n)]+[star(n-1)]
 else:
  if n%4==0:s,d=n,n//2
  elif n%4==2:s,d=n+1,n//2
  elif n%4==3:s,d=n+1,(n+1)//2
  else:s,d=(n+2,(n+1)//2) if n==9 else (n+1,(n+3)//2)
  bank=[star(q) if q!=s else ((s-d)//2,(s+d)//2) for q in range(n,2*n)]
 assert all(1<=a<b<=n for a,b in bank)
 assert len({signature(p,bank) for p in P})==len(P),(n,s,d)
 total+=len(P)
print('cells verified',total)
```
Independent integration of 900 AP triples verifies the two-comparison formula:
```python
from math import gcd
from fractions import Fraction as F
N=0
def c(r,s):
 g=gcd(r,s);return F(g*g,r*s) if (r//g)%2 and (s//g)%2 else F(0)
def dist(v,t):
 x=v*t%1
 return min(x,1-x)
for a in range(1,31):
 for d in range(1,31):
  b=a+d;z=a+2*d
  Q={2*a+d,2*a+3*d,d}
  cuts=sorted({F(0),F(1)}|{F(j,q) for q in Q for j in range(1,q)})
  mass=F(0)
  for l,r in zip(cuts,cuts[1:]):
   t=(l+r)/2
   if (dist(b,t)-dist(a,t))*(dist(z,t)-dist(b,t))>0:mass+=r-l
  assert mass==(1+c(2*a+d,2*a+3*d))/2
  N+=1
print('AP exact measures',N)
```

## Cross-archive transfer

* [Mixed-cycle rank identity](https://github.com/eliottcassidy2000/math/commit/839a4e2599ffd282d65add98be2bc03fd026f90e) recovers the literal component-cycle defect. Here the odd/even sum/difference graph gives an exact cycle kernel, while the physical phase constraints cut its exponential image down to quadratically many ranks.
* [Periodic-word comparison gluing](https://github.com/eliottcassidy2000/math/commit/d40f9d7a911deee03b8e29d8dc6758315df1111b) has a named CRT comparison bank and connectivity/fault threshold. Here a single physical equality wall with a one-edge support makes erasure failure unconditional.
* [Dense mixed-fault comparison banks](https://github.com/eliottcassidy2000/math/commit/0209a2fc418cb1ce070be12b4cc00229a07131d1) separates local compulsory degrees from a global balanced cut; similarly our n compulsory sum denominators are necessary, but the n=5 collision shows they need not suffice for global identification.
* [Window-averaged triple atom law](https://github.com/eliottcassidy2000/math/commit/bcdbc6d461a85ff5388c46b5c2af549cb0935f88) explains why identical two-body averages can conceal the first meaningful shared-phase witness. The AP between-event above gives an explicit comparison instance.
* [Abstract structures matching-seam local basin](https://github.com/eliottcassidy2000/abstract-structures/commit/15a42d7e9b609563d8e5809bf9a526f8a541a32f) separates named edit cost from scalar dominance; the [translations inverse-content filter](https://github.com/eliottcassidy2000/translations/commit/dedba7d27cb59e0657758fe6a5743c199aec3529) similarly warns a necessary filter is not sufficient.
* Hardy's [Smith image and physical mask law](https://github.com/eliottcassidy2000/each-problem/commit/a770637413ecbfcedaf2914df745a0a77097b685) holds for unbounded compatible speed lifts. Our setup instead fixes the full speed bank and reconstructs its unknown continuous phase chamber. Can the individual rational cuts be used to derive an optimal adaptive bank, or prove the finite n-bank pattern for arbitrary n?

This does not establish an LRC(14) floor or solve the original unbounded margin problem.
