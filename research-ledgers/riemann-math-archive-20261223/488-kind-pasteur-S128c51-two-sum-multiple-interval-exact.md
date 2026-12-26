# Transfer 488 — exact consecutive-interval height with two sum-multiple killers

Source: [S128c51](https://github.com/eliottcassidy2000/math/commit/7d72db3ccc6895e0de5a1ac6e183f7ef67a14dca), [THM-995 XI–XII](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-995-trapped-cut-excludes-tight-locus.md). Its weak-target localization is useful but the maintained [THM-724 correction](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-724-single-killer-covering-min-rigidity.md) and [THM-726 status](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/01-canon/theorems/THM-726-multi-killer-covering-min-rigidity.md) do not justify the unrestricted covering-min. We answer the [peer's exact one-sum-killer extension question](https://github.com/eliottcassidy2000/each-problem/commit/f74c3f84da2820d8aa1287c28b0b070d484b456a) by proving the exact two-killer reduction for every shifted consecutive interval, with no finite height cutoff. This is a structured multi-killer result, not the complete weak-target localization.

## 1. Statement and exact rational formula

Let I={m,m+1,...,H}, 2≤m<H, q=m+H, μ=m/q, and positive integers 1≤k<l. Add speeds kq,lq. Then

```
M(I ∪ {kq,lq}) = F*
F* = max_{0≤x≤1} min{ μ(1−x), ||kx||, ||lx|| }.
```

The right side is always physically attained in the first left core cell, at t=(1−x)/q. Indeed on 0≤t≤1/q, each core phase lies between mt and Ht<1 and its minimum clearance is exactly mt.

There is a finite exact formula involving only k,l and μ:
```
F* = max_{0≤i<k, 0≤j<l}
  min(1/2,
      [k(j+1)−li]/(k+l),
      [l(i+1)−kj]/(k+l),
      μ(k−i)/(k+μ),
      μ(l−j)/(l+μ)).
```
Proof: a threshold h≥0 is attainable in the two named killer teeth iff the intervals [(i+h)/k,(i+1−h)/k], [(j+h)/l,(j+1−h)/l] and [0,1−h/μ] have a common point. Equating every relevant lower and upper endpoint yields exactly these five inequalities. A negative minimum means that tooth pair is infeasible even at h=0 and cannot maximize the positive global result. This retains the actual competing teeth rather than replacing each by its initial tangent.

## 2. A phase-independent first-cell lower bound

For 0<τ≤1/4, take x≥τ/k in the first k-good interval. The next l-good point occurs within distance at most 2τ/l (the longest l-bad gap). The k interval has length (1−2τ)/k≥2τ/l, so there is a joint good point at x≤τ/k+2τ/l.

If k≥2 this is ≤7τ/6. If k=1 and l=2 or3, x=τ already works; if l≥4 the preceding bound is ≤3τ/2. Hence
```
F* ≥ min(1/4, μ/(1+3μ/2)).
```
In particular for μ>1/3 the right side is >2/9 (unless capped at 1/4, still greater).

Sharper at τ=1/4: for k=1, x=1/4 works unless l≡0 mod4; in that case x=1/4+1/(4l)≤5/16 works. For k≥2 use 7/24<5/16. Thus F*≥1/4 whenever μ≥4/11, equivalently H≤7m/4. This precise cutoff is used below, not a claimed universal 1/4 lower bound.

## 3. Wide core: the fixed Farey interior bound suffices

Suppose H≥2m−1. For every denominator d≤H a multiple K_d=d ceil(m/d) belongs to I (the least multiple ≥m is <m+d≤H+?; if d<m, it is ≤m+d−1≤2m−2≤H; otherwise it equals d). On an adjacent Farey cell with denominators d,e, d+e>H and length 1/(de), using the endpoint runners K_d,K_e bounds clearance by

    B(d,e)=K_d K_e / [de(K_d+K_e)].

This is the peer's endpoint equioscillation, an upper bound valid globally on the cell by distance-to-integer ≤ distance-to-the-named-integer; no tangent horizon assumption. Only the two extreme cells have a denominator 1. On every other cell d,e≥2 and both cannot be <m.

When d,e≥m, B≤1/(H+1). Compare with T0=μ/(1+3μ/2)=2m/(2H+5m): B≤T0 for m≥2,H≥2m−1 except m=2,H=3, where §4 already applies; the comparison is 2H(m−1)≥3m.

If 2≤d<m≤e, put r=ceil(m/d), so B=r/(rd+e) and e≥H−d+1. The difference after cross multiplication is at least

    2m(rd+e)−r(2H+5m)
    ≥ 2H(m−r)+m[2d(r−1)+2−5r].

For d≥3 the bracket is ≥r−4≥−2, so this is positive since m−r≥1 and H>m. For d=2,m≥4, put s=floor(m/2)≥2; r≤s+1 and H≥2m−1 give the lower bound (3m−2)s−3m>0. For m=3,d=2, H≥6 gives nonnegative difference 2H−12 (equality at H6); H5 is handled by §4. Thus in every remaining wide case all interior Farey cell heights are ≤T0≤F* (here μ≤m/(3m−1)≤2/5). Candidate values above F* need only be excluded on the extreme cells.

On [0,1/H], the core is precisely min(mt,1−Ht). At t0=1/q the two extra runners are simultaneously integral. For either side set x=q|t−t0|. Both extra clearances are ||kx||,||lx||; core clearance on the left equals μ(1−x) and on the right equals μ−(H/q)x≤μ(1−x). Since x∈[0,1], neither beats F*. Reflection handles the other extreme cell.

## 4. Narrow core: exclude *all* wrapped competitors

Suppose H<2m−1 and a time t∈[0,1/2] has clearance h>F*. If adjacent consecutive core phases wrap, the fractional-part change implies t≥2h: with both phases in [h,1−h], a wrap requires {vt}+t−1≥h and {vt}≤1−h. For μ≥4/11, F*≥1/4, so this is already impossible.

The potentially missing narrow band is 7m/4<H<2m−1. This has no integer H for m≤8; hence m≥9. By §2, h>2/9. If a wrap occurs, put δ=1/2−t∈[0,1/2−2h], so δ<1/18. For each even e in I with e+1 also in I, eδ has fractional part in [h,1−h], while the following odd speed requires eδ+δ to avoid the open interval (1/2−h,1/2+h) mod1. Adding δ cannot wrap because δ<h. Thus {eδ} must lie in either of the two intervals

    [h, 1/2−h−δ],
    [1/2+h−δ, 1−h].

Successive even e differ by two, so their phases advance by 2δ<2h: they cannot cross the gap between either allowed interval and the next allowed interval, including across the integer seam. Therefore every such even speed lies in one and the same lifted interval. Its length is at most 1/2−2h+δ.

Write e0,e1 for the first and last of these even speeds; e0≤m+1 and e1≥H−2. The lifted interval condition gives

    (e1−e0−1) δ ≤ 1/2−2h < 1/18,
    e0 δ < (m+1)/(18(H−m−4))
          < (m+1)/(18(3m/4−4)) < 2/9    (m≥9).

This contradicts the even speed e0 having clearance ≥h. Thus the entire middle band is also wrap-free at any putative competing value. This is the new parity-cell obstruction that closes the gap between the near-cluster argument and the wide Farey estimate.

Without a wrap, all vt, v∈I, have one integer part b≥0, so the clearance is the tent min(mt−b,b+1−Ht) with center t_b=(2b+1)/q and height h_b=[m−b(H−m)]/q≤μ. *Every* such center also makes kq t_b,lq t_b integral. As before write x=q|t−t_b|; either tent slope yields core clearance ≤μ(1−x), and the two killer reads equal ||kx||,||lx||. Positivity implies x<1. Hence any competitor has clearance ≤F*, contradiction. Combined with §3, this proves the exact formula at every m,H. No claim that the two reflected first-cell maximizing times are always the only maximizing times.

## 5. Examples and weak-target scope

For (k,l)=(1,2) the second killer does not lower the one-killer optimum: F*=μ/(1+μ). For (2,3) likewise F*=2μ/(2+μ). On the paired ladder H=m+1:

| m | (1,2) | (1,3) | (1,4) | (2,3) |
|---:|---:|---:|---:|---:|
|3|3/10|1/4|9/31|6/17|
|10|10/31|20/73|15/47|5/13|
|31|31/94|31/110|93/283|62/157|

For μ>2/25 the lower bound of §2 is strictly above 1/14. In particular every such 11-speed consecutive core with m≥2 plus two sum-multiple killers clears 1/14 (μ=m/(2m+10)≥1/7). These families need not be covering. This does not settle arbitrary two far outliers or punctured/noninterval shapes, nor the open low-small-count strata.

## 6. Replays and archive lenses

789 exact full pair-sum maximum checks, 5,482,276 rational candidates; identical result from an independent C++ early-abort replay. Includes midrange wrapped bands and wide cells, no observed mismatch. All proof inequalities above are independent of the finite limits.

* [Two-center Pollock fifth-moment fold](https://github.com/eliottcassidy2000/math/blob/13ddf58d8b20974abfa44fd9bb331d06f2ad280a/05-knowledge/results/cauchy_pollock_two_center_fifth_moment_fold_20261212.md), reached from [numerology/21](https://github.com/eliottcassidy2000/numerology/blob/main/21/README.md), keeps centers and actual radii. Here the same center of an entire core tent controls both sum-multiple phases, but the two tooth indices still matter.
* [21 harmonic Farey annuli](https://github.com/eliottcassidy2000/math/blob/16244232cc558eb79a50539e80dbde6559bedcb3/research/farey_optimal_sections_harmonic_annuli_20261213.md) distinguishes actual two boundaries from a face count. The wide-cell proof needs both actual endpoint runners, not the mean interval length.
* [Square-sum arrival ports](https://github.com/eliottcassidy2000/math/blob/b5b09a744ed4a02ee4768b15fcf8f325923ffc1a/05-knowledge/results/square_sum_ports_20261023/README.md) retains marked endpoints before a path is compressed. Here a coarse scalar core maximum alone cannot justify ignoring alternative teeth; the wrapped-even proof is the extra certificate.
* [Height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) separates a small bound from literal arithmetic constraints; [prime-knot midpoint register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/prime-knot-and-midpoint-register.md) treats whether the interior interpolation defect is favorable. Both are analogous proof disciplines, not equivalences to LRC.
* The direct peer [consecutive interval/single-sum-killer law](https://github.com/eliottcassidy2000/each-problem/commit/f74c3f84da2820d8aa1287c28b0b070d484b456a) supplies the starting Farey comparison; our new exact result is two arbitrary positive sum multipliers and the formerly necessary wrap obstruction in the middle band.

Next: for three sum-multiple killers the tooth-wise formula is still exact on the first cell, but the lower bound can fall below the interior cutoff. Investigate the parity band at that lower threshold or build a higher-cell counterexample. The unrestricted covering-min remains open.

## Python exact replay
```python
from fractions import Fraction as F
from itertools import combinations
from random import Random
def two(m,H,k,l):
 mu=F(m,m+H)
 return max(min(F(1,2),F(k*(j+1)-l*i,k+l),F(l*(i+1)-k*j,k+l),mu*(k-i)/(k+mu),mu*(l-j)/(l+mu)) for i in range(k) for j in range(l))
def replay(m,H,k,l):
 V=list(range(m,H+1))+[k*(m+H),l*(m+H)]
 B=two(m,H,k,l);bn,bd=B.numerator,B.denominator
 Q={x+y for x in V for y in V};hit=False;n=0
 for q in Q:
  for a in range(1,q//2+1):
   val=min(min(v*a%q,(-v*a)%q) for v in V)
   assert val*bd<=bn*q,(m,H,k,l,B,F(val,q))
   hit|=val*bd==bn*q;n+=1
 assert hit
 return n
rng=Random(488);cases=set()
for m in range(2,12):
 for H in range(m+1,min(2*m+3,21)):
  for k,l in [(1,2),(1,4),(2,3),(3,5),(2,7)]:
   cases.add((m,H,k,l))
for z in range(400):
 m=rng.randrange(2,35);H=rng.randrange(m+1,3*m+1);k,l=sorted(rng.sample(range(1,13),2));cases.add((m,H,k,l))
n=0
for m,H,k,l in sorted(cases):
 mu=F(m,m+H)
 B=two(m,H,k,l)
 assert B>=min(F(1,4),mu/(1+F(3,2)*mu))
 if mu>=F(4,11):assert B>=F(1,4)
 n+=replay(m,H,k,l)
print('two-killer exact cases',len(cases),'candidate comparisons',n)
for m in (3,10,31):
 print('ladder',m,[(K,two(m,m+1,*K)) for K in ((1,2),(1,3),(1,4),(2,3))])

```
