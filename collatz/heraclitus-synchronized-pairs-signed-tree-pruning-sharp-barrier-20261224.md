# Sharp pruning barrier for the synchronized-pairs signed comparison tree

2026-12-24. Source supplied paper Le, Nguyen, Nguyen, Duong, *Synchronized pairs in the Collatz map*, printed pp54–58 actually read: finish interval capacities, signed shift tree §§18.1–18.4 (including open Problem 18.6) and begin gap-class decomposition §19.1. This note optimizes the exact stopping-tree certificate behind Theorem 18.1 / Corollary 18.2; it identifies an obstruction to improving the numerical threshold merely by selecting a better tree. It is not the missing signed upper bound.

Let a rooted prefix tree use the source's parity words; at node (i,j), w=3^j/2^i. A node may expand only if w≥1 (the condition ensuring the nonnegative cutoff error), otherwise stop. Optional earlier stopping at eligible words is allowed; every internal node includes both children. Require expansion at root. For finite trees the source telescoping proof is unchanged: interior cancels, and the survival lower bound is A≥3(1−L)/(2S). In the asymptotic maximizing cutoffs X→∞ and for any fixed finite tree,
    S=Σ_internal 3^(-j), L=Σ_leaf 3^(-j)w^(3/2).
This ignores only the vanishing fixed-tree finite-X inflation in the leaf upper bound. We ask the exact best threshold obtainable from this relaxed leaf estimate and B≥0 alone.

Put λ=(1+√3)/(2√2), d=1−λ. Replacing a leaf at (i,j) by its two children multiplies its L contribution by λ. Thus each expansion buys
    g_(i,j)=d·3^(j/2)/2^(3i/2)
in 1−L, at price c_(i,j)=3^(-j) in S. Initially L=1, S=0. For any nonempty tree,
    (1−L)/S = Σ_internal g / Σ_internal c.
Children cannot be selected unless parent is selected. The ratio optimization is an exact max-sum tree closure by the usual fractional-programming threshold R: maximize Σ(g−Rc). At horizon H, the optimal prefix-independent policy follows
    V_(i,j)=max(0,g_(i,j)−R c_(i,j)+V_(i+1,j)+V_(i+1,j+1))
for eligible nonroot nodes, and V=0 on ineligible nodes or depth H. At root omit max, because root is forced. Even if individual words of equal type are allowed different decisions, their subtrees have identical rewards and options, so this recurrence is the exact maximum. At R the largest possible ratio exceeds R iff the forced root value is positive.

The sum of all g over depth i is d λ^i, without eligibility restrictions. Therefore all omitted future gains beyond H total at most λ^H. Also eligible c≤3^(j/2)/2^(3i/2), so total prices over infinite levels are summable. The optimization and tail upper bound are valid for every finite or even infinite admissible tree under the formal leaf estimate. Negative future price terms may only improve the upper bound.

## Exact certified narrow range
By integer fixed-point interval arithmetic at H=500, using 620 bits precision, the forced-root upper bound for R=.104998 is <−6.39326·10^−7. The entire future reward is <2.96408·10^−8. Thus even infinite-depth adaptive pruning cannot make A's formal lower certificate as large as .157497.

Conversely for the full source tree at H=500, a direct rational S and upward-rounded leaf L give asymptotic A>.1574965. We obtain the rigorous bracket for the best possible threshold by these methods:
    .1574965 < sup_tree 3(1−L)/(2S) < .157497.
The source's .15749 is nearly saturated already; increasing H or optimizing stop decisions without a new bound on B/L or signed masses cannot raise the threshold appreciably. This is not an upper bound on the true A, only a sharp limitation on this survival-comparison lower certificate.

Exact replay (Python; no floating value used in acceptance):
```python
from math import isqrt
from fractions import Fraction as F
H=500;K=H+120;M=1<<K;R=F(104998,10**6);du=F(34074174,10**9);lu=F(965925827,10**9)
assert 4*lu*lu-2>0 and (4*lu*lu-2)**2>3
assert 4*(1-du)**2-2>0 and (4*(1-du)**2-2)**2<3
old=[0]*(H+2);pow3=[3**j for j in range(H+1)]
for i in range(H-1,-1,-1):
 cur=[0]*(H+2)
 for j in range(i+1):
  if pow3[j] < 1<<i: continue
  rad=i*3-2*K
  V=pow3[j] >> rad if rad>=0 else pow3[j]<<(-rad)
  hi=isqrt(V)+1
  gain=(du.numerator*hi+du.denominator-1)//du.denominator
  penalty=R.numerator*M//(R.denominator*pow3[j])
  z=gain-penalty+old[j]+old[j+1]
  cur[j]=z if i==0 else max(z,0)
 old=cur
extra=lu**H;tail=(extra.numerator*M+extra.denominator-1)//extra.denominator
assert old[0]+tail<0
counts={0:1};S=F(0);Lupper=0
for i in range(H+1):
 nxt={}
 for j,m in counts.items():
  if i==H or pow3[j] < 1<<i:
   rad=i*3-2*K;V=pow3[j]>>rad if rad>=0 else pow3[j]<<(-rad)
   Lupper+=m*(isqrt(V)+1)
  else:
   S+=F(m,pow3[j])
   nxt[j]=nxt.get(j,0)+m;nxt[j+1]=nxt.get(j+1,0)+m
 counts=nxt
lower=F(3,2)*(1-F(Lupper,M))/S
assert lower>F(1574965,10**7)
```
The missing theorem is still an actual signed-mass upper bound on the maximizing population, e.g. the source's common-mass optimization Problem 18.6 or an additional arithmetic restriction; optimizing the existing tree does not supply it.
