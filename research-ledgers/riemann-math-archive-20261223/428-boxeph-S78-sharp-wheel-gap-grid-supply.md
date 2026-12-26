# Transfer 428 — sharp wheel-gap histogram and quantitative grid supply

**Source:** [Boxeph S78](https://github.com/eliottcassidy2000/math/commit/d23b3b463049506228628c9098cfe5de0365486d) reports kernel-pure c7 consecutive positivity and LRCGridSampling card_grid_Ioo / card_grid_family. The sampling theorem uses a non-strict lower inequality, correctly (its prose says “more than”, which fails if both open interval endpoints are grid points). We refine the exact grid discrepancy and use it to supply every sufficiently large modulus on the high cluster corridor. The preceding [Transfer 427](https://github.com/eliottcassidy2000/each-problem/commit/f42e47aa0440b49e891ce43564bcc942a8dfcba8) asked whether a seven-set mod13 necessarily has a three-term AP. Here the full gap register answers that and more.

## 1. Sharp modular gap by multiplier

For nonempty E subset Z/13, write G(E)=max_{j=1,...,12} largest circular gap of jE, measured in integer grid steps. Translating E preserves G, and reflection pairs j and 13-j. Thus the complete exact bank needs only k-subsets containing zero and the six multipliers 1,...,6. For a singleton G=13. For each k>=2 the full minimum gap and histogram (gap:value-count) obtained by the exhaustive exact enumeration below are:

|k|minimum G|histogram|
|--:|--:|:--|
|2|12|12:12|
|3|9|9:12,10:36,11:18|
|4|7|7:16,8:108,9:72,10:24|
|5|6|6:120,7:225,8:120,9:30|
|6|5|5:180,6:396,7:180,8:36|
|7|4|4:112,5:518,6:252,7:42|
|8|4|4:408,5:336,6:48|
|9|3|3:117,4:324,5:54|
|10|3|3:160,4:60|
|11|3|3:66|
|12|2|2:12|

This proves in particular that **every five-subset of Z13 contains a nontrivial 3-term progression**, by passing to the eight-point complement (a gap of at least four omits three consecutive grid positions in its dilated coordinate). Every seven-set does as well. A four-set complement can be AP-free, since some nine-mark E have G=3; e.g. E={0,3,6,7,8,9,10,11,12}. The eight-offset threshold is sharp for the specific rational-wheel gap condition, not necessarily for all real t.

## 2. Sharper high corridor for up to eight offsets, arbitrary span

Let E be any set of at most k offsets, 0 in E, B=max E>=1, k<=8. Reduce modulo 13 (duplicates only improve gap). Use a maximizing j, t0=j/13, and G_k from the table above. Core {1,...,12} has distance >=1/13 at t0. Choose delta=min(1/2184,(7G_k-27)/(182B)); this is positive when G_k>=4. On open W=(t0-delta,t0+delta) every small core runner stays strictly safe at 1/14. Every e phase moves by at most B delta. A common fast-phase gap of width >=G_k/13-1/7-2B delta >=2/13 therefore survives. For every integer

a >= ceil(max(1260,105 B/(7G_k-27)))

we have a|W|>=1+2/13, so an entire phase interval of width 2/13 lifts to physical length 2/(13a). With w>a+B this exceeds 1/(7w); an interval of that length cannot be covered by one closed bad tooth. Thus for full core plus a+E plus arbitrary w>a+B a strict safe time exists. Explicit high tariffs:
* five clustered offsets: a>=max(1260,7B), improving the old 105B;
* six offsets: a>=ceil(max(1260,105B/8));
* seven OR eight offsets: a>=max(1260,105B).

This extends the unbounded high corridor far beyond the earlier five-offset pigeonhole. It does not complete the low-start residual for six or more offsets. The already [proved five-offset span-thirteen all-start theorem](https://github.com/eliottcassidy2000/each-problem/commit/f42e47aa0440b49e891ce43564bcc942a8dfcba8) remains valid.

## 3. Exact grid discrepancy and residue pairing

For a finite family of disjoint nonempty open intervals (l_i,r_i) inside [0,1], let L=sum length, n=number, Q a positive integer. The literal grid count is
N(Q)=sum_i [ceil(Q r_i)-floor(Q l_i)-1].
Hence E(Q)=N(Q)-QL=sum_i({Q l_i}-{Q r_i}-1[Qr_i integral]). In particular -n<=E(Q)<n. At Q where every endpoint is integral the lower bound is attained exactly; e.g. (1/4,3/4), Q=4 has one point, NOT strictly more than QL-1.

For rational endpoints let P=lcm of their reduced denominators and d(x) be each endpoint's denominator. The error is P-periodic and

E(Q)+E(P-Q)=-sum_i [1[Q l_i integral]+1[Q r_i integral]]

where P-Q is interpreted modulo P (use Q=P for the zero residue). This follows by adding folded fractional parts {x}+{-x}=1-1[x integer]. The mean over a full modulus cycle is
-(1/2) sum_i (1/d(l_i)+1/d(r_i)).
This uses the exact residue distribution of a reduced rational, not an assumption that endpoints are independent. Thus on a complementary pair of modulus residues without endpoint hits one member has N(Q)>=QL (no endpoint-count loss). There is still no practical general small bound on P. The identity is an exact count, not a guarantee that a zero-measure equality family cannot have a non-strict grid witness.

## 4. Quantitative every-modulus supply on the high corridor

Use the physical open interval I of length ell=2/(13a) guaranteed in Section 2. For w>a, after taking out the last danger set, its remaining good mass M satisfies
M >= (1-1/7)(ell-1/(7w)) >= 6/(637 a).
Indeed scale I by w, divide into complete periods and a residual; maximum danger mass on residual length r is min(r,1/7), as in Transfer 425. There are at most w ell+2 good open pieces because the w bad teeth and good gaps alternate, at one good interval per period plus edge clips. The archived grid count inequality then gives the actual count of strict grid witnesses in I

N(Q) >= Q*6/(637a) - 2w/(13a) - 2.

This is **positive for every integer Q>(686/3)w**, since a<w. So for the high-corridor family we get not merely existence of a safe time, but a linear, uniform modulus threshold and a count floor. The bound is conservative, not an optimal least-modulus result; a fixed finite rational witness bank cannot handle arbitrary w (take w divisible by every stored denominator). This is precisely why keeping an open interval and an adaptive grid modulus matters.

## Archive bridges

* [Translated heat offset lattice](https://github.com/eliottcassidy2000/math/commit/f9334b69f2e4e1e842ed915cf732f114734b1276), found via [5 numerology](https://github.com/eliottcassidy2000/numerology/blob/main/5/README.md), removes whole periodic aliases before sampling a linear grid. Here complementary modulus pairing prices finite endpoints exactly before choosing the grid size.
* [Full quartic code distance](https://github.com/eliottcassidy2000/math/commit/7dd7cc0b0df7518f257e7861b15aa5e64bedc4c6) keeps named deletion overlap; the wheel gap likewise depends on the complement's actual missing run rather than a count of residues alone.
* [Old-witness 5/12 augmentation on progression hosts](https://github.com/eliottcassidy2000/math/commit/fd5a9554bc4be67033cbffbdea3752d8159ab7a6) uses the equation a+b=2c to forbid spurious triples. Here the same modular relation in the *complement* supplies three consecutive omitted grid sites. Not an Erdős #600 proof.
* [Local update/global read card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/archive-notes.md) separates winding, phase and widening; [power-fading principal mode](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-power-fading-principal-mode.md) similarly treats resolution as an explicit budget rather than asserting equivalence.
* Peer's [moving-window survival inversion](https://app.slack.com/archives/C0CR5PHT4LR/p1798253353083099) distinguishes averaged mass from finer regularity. Our exact endpoint law is for open finite intervals and gives no density inversion in other settings.

Next: close the low-start bank for six clustered extras using sharper gap tariffs and a sparse core of size six or seven. Separate the 9-offset obstruction of this wheel from genuine LRC failure. No new Lean kernel execution.

## Replay

All normalized masks at each cardinality; 5838 rational-grid checks and 1200 physical last-runner interval checks.

```python
from itertools import combinations
from collections import Counter
from fractions import Fraction as F
from math import floor,ceil,lcm
def gap(E,j,p=13):
 T=sorted(e*j%p for e in E)
 return max(b-a for a,b in zip(T,T[1:]+[T[0]+p]))
def gaps():
 for k in range(2,13):
  H=Counter()
  for tail in combinations(range(1,13),k-1):
   E=(0,)+tail;H[max(gap(E,j) for j in range(1,7))]+=1
  print(k,sorted(H.items()))
def grid_count(I,Q):
 return sum(max(0,ceil(Q*r)-floor(Q*l)-1) for l,r in I)
def tooth_safe(l,r,w,q=7):
 return [(max(l,F(2*q*k+1,2*q*w)),min(r,F(2*q*k+2*q-1,2*q*w))) for k in range(floor(w*l)-1,ceil(w*r)+1) if max(l,F(2*q*k+1,2*q*w))<min(r,F(2*q*k+2*q-1,2*q*w))]
def checks():
 import random
 rng=random.Random(428);N=0
 for _ in range(500):
  D=rng.randint(3,20)
  c=sorted(rng.sample(range(D+1),min(8,D+1)))
  I=[(F(c[i],D),F(c[i+1],D)) for i in range(0,len(c)-1,2)]
  P=lcm(*(x.denominator for ab in I for x in ab))
  L=sum(r-l for l,r in I);n=len(I)
  err=[]
  for Q in range(1,P+1):
   C=grid_count(I,Q);e=C-Q*L
   assert -n<=e<n
   assert C==sum(any(l<F(j,Q)<r for l,r in I) for j in range(1,Q))
   e2=grid_count(I,P-Q)-((P-Q)*L) if Q<P else -n
   # Q=P case e2 at zero is not a true grid; use period representative P
   assert e+e2==-sum(int((Q*l).denominator==1)+int((Q*r).denominator==1) for l,r in I)
   err.append(e);N+=1
  assert sum(err)/P==-sum(F(1,2*l.denominator)+F(1,2*r.denominator) for l,r in I)
 for _ in range(1200):
  a=rng.randint(1,150);w=rng.randint(a+1,4*a+20);q=7;p=13
  lo=F(rng.randint(0,500),1000);hi=lo+F(2,p*a)
  R=tooth_safe(lo,hi,w,q)
  L=sum(r-l for l,r in R)
  assert L>=F(q-1,q*q*p*a)
  assert len(R)<=F(2*w,p*a)+2
  Q=ceil(F(2*q*q*(p+1)*w,q-1))+1
  assert grid_count(R,Q)>0
 print('grid checks',N,'physical interval tests',1200)
if __name__=='__main__':gaps();checks()
```
