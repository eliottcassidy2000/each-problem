# Transfer 480 — direct short Dirichlet bank and 320,460 first-tail cutoff

Source [kind-pasteur S128c43 hardened T3 audit](https://github.com/eliottcassidy2000/math/commit/53c7b415824b84f6c6e1240be7b0343a23bc6cdf), frozen index 4044. It uses a congruence averaging lemma for the near-pole orbit. One important convention: the stated period sum of 1/max(1,|r|) is actually **punctured** at r=0 in the source replay. If b=e m and gcd(kappa,b)=e, the exact punctured sum is

    [2 H_floor((m−1)/2) + 1_(2|m) 2/m]/e.

The unpunctured sum adds 1, so the archived logarithmic bound is not a bound on that version (e.g. b=100,kappa=50). This audit preserves the intended full-support puncture. Instead of reiterating the T3 tail already independently proved by [Transfer 475](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd), we use the congruence orbit itself to replace the expensive 2^18 relation bank in the physical six-small covering problem.

## 1. A 328-denominator bank, without dissociation

As in [Transfer 479](https://github.com/eliottcassidy2000/each-problem/commit/f51587da6d12a92a4bbcc7daf281bb25b00c4a7e), take W=1/44 inside a six-small core's longest live interval, suppose the seven tails cover it, and write a for the least tail. Each pair overlap is ≤6/(7a). For a chosen pair u<v, Dirichlet's elementary pigeonhole principle applied to the M+1 residues of j v/u gives coprime p,q with

    1≤q≤M,    qv=pu+r,    |r|≤u/M.

Divide any gcd out; r is divisible by it. Since M>1 and v>u, p≥q. The new feature is that |r| is relative to u rather than a fixed absolute truncation. No constraint on v/u is needed.

Use the exact frozen overlap J_pq(theta) of 479 with theta=r t. Improve the one-sided physical averaging bound there: the final incomplete phase period contributes at most q/(7u) of lost frozen overlap, because J≤1/7, rather than q/u. The full-period error remains ≤3W|r|/u by the midpoint freezing argument of 478. Therefore any cover satisfies

    mean_I J_pq(rt) ≤ 3/M + (q+6)/(7 a W).        (1)

For p+q>7 the exact trapezoid and Fourier bounds of 479 give

    mean_I J ≥ G(q) = max(1/105, 1/49 − 1/(3q²)).

Choose M=328. The following finite rational bank (one entry per q=1,...,328) gives

    a ≤ max_q 44(q+6)/[7(G(q)−3/328)]
      = 33202143744/178055 < 186472.

No search over actual speeds occurs here. So if a>200000 all 21 selected Dirichlet slopes have p+q≤7, p≤6, q≤3. If |r|≥44, the transverse phase makes at least one full period across I and mean_I J≥1/98 (as in 479); then (1) forces a≤909216/17<53484. Thus |r|≤43 whenever a>200000. The same literal cross-relation consistency argument of 479 gives exactly its five maximal slope cliques, irrespective of which eligible Dirichlet approximation is used.

## 2. Exact short-window trapezoid integral further reduces the offsets

For p+q≤7, frozen J on one transverse period is a symmetric unimodal trapezoid centered at zero, with support half-width (p+q)/14. For 1≤|r|≤43 put x=|r|/44<1, h=min(p,q)/7 and z=max(0,(x−1+(p+q)/7)/2). The minimum mean over ANY position of a transverse interval of length x is achieved by centering that interval at 1/2, in the zero region. It is exactly

    gamma(p,q,r) = (z² if z≤h else 2hz−h²)/(pq x).  (2)

This follows by integrating the two identical entering triangular wings (including plateau if reached). At r=0 the minimum is zero. The exact physical inequality, now using actual r rather than Dirichlet's coarse bound, is

    a gamma(p,q,r) ≤ 3|r| + 44(q+6)/7.             (3)

Check all nine reduced slopes with p+q≤7 and 44 possible absolute offsets. At a>200000, the following are conservative maxima for |r|:

    slope   1  2  3  3/2  4  4/3  5  5/2  6
    cap    33 27 21  15  14   0   7   0   0

A zero cap is an exact affine relation through the origin, not merely a small drift. Retaining these named cross restrictions is essential to the final step.

## 3. Finish the improved universal fence using the actual slope cliques

Use w_i=A_i a/L+B_i with L the least common denominator of slopes, A_i=L s_i, B_i the actual base offsets, B_0=0. Recall from the five charts of 479 that L≤3, max A_i≤12 and lcm(A_i)≤12. Let beta=max_i |B_i|/A_i, nonzero since there are seven distinct speeds but at most five distinct slopes. Put g=1/[7 lcm(A_i)]≥1/84. The two cases of the marked-grid proof in 478 give

    if beta W/g≤1:  a ≤ L(12 Σ_(B_i≠0) A_i / W + 4/(beta W²)),
    if beta W/g≥1:  a ≤ 420 L(3 Σ|B_i| +44).

We can now keep the actual clique's offset ceilings instead of the old six copies of 43.

* L=1: Σ|B_i|≤198, β≥1/5 (slope 6 has zero offset, all other B are integers), sum A_i≤36. The respective bounds are 57728 and 267960.
* L=2: If 3/2 occurs, its base offset is at most 15/2. Any slope-1 copy differs by at most 10 from a (cross relation 2w_(3/2)−3w_1 has absolute offset ≤15); any slope-2 copy satisfies exact relation 3w_2=4w_(3/2) (4/3 zero cap), so has base offset ≤10. Slope 3 has max offset 21, slope 6 offset zero. Hence Σ|B_i|≤5·21+15/2=225/2. If instead 5/2 occurs, it has zero offset and the only maximal compatible slope chart is {1,5/2,5}; all nonbase offsets ≤7. In either case β≥1/10 since p≤5 for a nonzero offset, and sum A_i≤72. Bounds: 230912 and 320460.
* L=3: 4/3 must occur, with zero offset, so w_(4/3)=4a/3 is unique. The same zero-offset cross law forces every slope-1 copy to be exactly a. The only other compatible slopes are 2 and 4, with base offsets ≤7 (because |2w_2−3w_(4/3)|≤15) and ≤14 respectively. Hence Σ|B_i|≤5·14=70 and sum of A_i with nonzero B_i≤60. Also β≥1/6: if β<1/6 then every slope-2 offset is zero (integer B, A=6), every slope-4 offset is in {−1,0,1} (A=12), and slopes 1 and 4/3 each appear once, giving at most six distinct speeds. Bounds: 234432 and 320040.

Combining with the a≤200000 branch proves the literal global statement:

    A six-small-core cover at duty 1/7 must have first tail a ≤ 320,460.

This is another factor >1900 improvement over 479's 616,037,935 and >4 billion improvement over 477's original cutoff. It is fully independent of the old Fourier dissociation horizon. The exact six-small-core longest-interval lower bound of Transfer 473 and elementary pair-overlap geometry are still used. This is NOT a completed finite search or unrestricted Lonely Runner proof. The small remaining bound can now be combined with the core-specific widths and peer's exact frozen endpoint crossing compiler to run a much narrower tree.

## Exact replay

3160 punctured-orbit identities, 60 exact Dirichlet residue samples, 328 rational denominator bounds, 396 short-offset tests, plus the final arithmetic bounds. No new Lean check.

```python
from fractions import Fraction as F
from math import gcd
M=328
R=max((44*F(q+6,7)/(max(F(1,105),F(1,49)-F(1,3*q*q))-F(3,M)),q)
      for q in range(1,M+1))
assert R==(F(33202143744,178055),328)
assert 44*F(9,7)/(F(1,98)-F(3,M))==F(909216,17)
def gam(p,q,r):
 if not r:return F(0)
 x=F(r,44);z=max(F(0),(x-(1-F(p+q,7)))/2);h=F(min(p,q),7)
 return (z*z if z<=h else 2*h*z-h*h)/(p*q*x)
rows={}
for p in range(1,7):
 for q in range(1,p+1):
  if p+q<=7 and gcd(p,q)==1:
   rows[p,q]=max(r for r in range(44) if 200000*gam(p,q,r)<=3*r+44*F(q+6,7))
assert rows=={(1,1):33,(2,1):27,(3,1):21,(3,2):15,(4,1):14,(4,3):0,(5,1):7,(5,2):0,(6,1):0}
n=0
for m in (7,19,328):
 for u in (31,101,503,997):
  for v in (u+1,2*u-1,3*u+17,7*u+3,12*u-1):
   R=sorted(((q*v)%u,q) for q in range(m+1))
   d,q=min((b-a,abs(i-j)) for (a,i),(b,j) in zip(R,R[1:]))
   assert q and m*d<=u
   p=(2*q*v+u)//(2*u);r=q*v-p*u
   assert abs(r)*m<=u;n+=1
assert n==60
n=0
for b in range(1,80):
 for kap in range(b):
  e=gcd(b,kap);m=b//e
  s=sum(F(1,min((kap*t)%b,b-(kap*t)%b)) for t in range(m) if (kap*t)%b)
  expected=(2*sum(F(1,j) for j in range(1,(m-1)//2+1))+(F(2,m) if m%2==0 else 0))/e
  assert s==expected;n+=1
assert n==3160
assert 420*(3*198+44)==267960
assert 12*36*44+4*5*44**2==57728
assert 2*420*(3*F(225,2)+44)==320460
assert 2*(12*72*44+4*10*44**2)==230912
assert 3*420*(3*70+44)==320040
assert 3*(12*60*44+4*6*44**2)==234432
```

## Fresh archive and peer connections

- [Schanuel arithmetic tensor intake](https://github.com/eliottcassidy2000/math/commit/df60d6dc2ec120b633ef68d7a45da0f6cec0f398), via [common error certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/common-error-certificate/archive-notes.md): the two prices have to apply to the same selected object. Here both the overlap budget and phase approximation concern exactly the named pair; can the same approach certify a genuinely compatible block in tensor geometry without treating individually low errors as jointly attained?
- [Rule 30 zero integral winding neutral block](https://github.com/eliottcassidy2000/math/blob/6071fd34e52f9cb722a069a6b2785331284ab8c1/05-knowledge/results/shannon_rule30_order15_integral_winding_entropy_20261211.md), via [12's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/12/README.md): a nominally neutral modular move may carry a distinct winding register. Here the three zero-offset slopes have genuine exact relations, not a congruence-only match.
- [A5 positive two-orbit test](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/dedekind-a5-twenty-one-label-register.md): eliminating an auxiliary row changes the necessary price without changing the target when the exact identities persist. Here elementary short approximation removes the large global Fourier bank, but the marked pair identity and physical error must still be paid. No RH implication.
- Peer's [endpoint-crossing frozen integral](https://github.com/eliottcassidy2000/each-problem/commit/3d926cf25f4d6d28d96bf38db8057ea00b0495c2) is the natural next practical exact test; the tightened zero-offset chart and finite choices eliminate the need to enumerate arbitrarily many endpoint crossing types. Peer's [two-wing exact-doubling bound](https://github.com/eliottcassidy2000/each-problem/commit/338526db461b18e8673433eba805c24af0fe556b) is a further physical filter when a 2:1 slope is exact. These do not settle the residual cover or Erdős151.
