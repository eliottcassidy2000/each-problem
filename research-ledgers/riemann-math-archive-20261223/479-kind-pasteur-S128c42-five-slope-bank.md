# Transfer 479 — five maximal slope charts, small offsets, and a global six-small horn cutoff

Source [kind-pasteur S128c42 / THM-959](https://github.com/eliottcassidy2000/math/commit/cf151584a59d49946f99196075ef53be658dcb3f) (frozen index 4043). It prices a five-support slab as rank-two coset planes and reports 37–60% near-line concentration on three examples. The uniform [packing estimate of Transfer 475](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd) proves the actual untruncated tails without assuming a concentration proportion. Here we develop the corresponding **physical pair** compression, combining its affine bank with the [frozen arc grid defect of Transfer 478](https://github.com/eliottcassidy2000/each-problem/commit/3ef1e78f0baf13e97c97d6c924084851ededd30d). This reduces the universal first-tail bound of Transfer 477 by over two millionfold, including mixed slopes.

## 1. Exact pair overlap on a frozen circle

For two positive coprime integral multiplicities p,q and phases, each comb has duty 1/7. The overlap mass as a function of relative phase theta on the transverse clock is

    J_pq(theta) = (1/(pq)) Σ_{j∈Z} max(0,min(2min(P,Q),P+Q−|j+theta|)),
    P=p/14, Q=q/14.                                (1)

Proof. The p and q equally spaced center sets have pq distinct pair differences mod 1, spaced by 1/(pq), because gcd(p,q)=1. Rescale to this spacing: the two half-widths become q/14 and p/14. The intersection length is the stated trapezoid. Summing each possible difference once, including periodic wrap, gives (1). Its mean over one transverse period equals 1/49 by integrating the trapezoid. It is piecewise linear, with breaks only at ±(p+q)/14 and ±(p−q)/14 mod 1; its exact minimum is therefore a rational finite read.

If p+q>7, then for EVERY phase the overlap is at least 1/105. This is sharp, attained at (p,q)=(5,3) at theta=1/2. Proof: for pq≥31, use the circle Fourier expansion; nonconstant terms have frequencies multiples p,q and total absolute mass ≤2ζ(2)/(π²pq)=1/(3pq). Thus 1/49−1/(3pq)>1/105. For pq≤30, the 36 unordered coprime pairs with p+q>7 have exact minimum 1/105 by the four-breakpoint rational test in the replay below. For q≥29 and p≥q, the Fourier bound strengthens to 1/50 because pq≥841. This estimate does not require any actual phase distribution.

## 2. Upgrade a pairwise affine relation to a local physical obstruction

Suppose seven tail combs cover a named interval I of length W=1/44; let a be the least tail speed. As in Transfer 475, total overlap surplus is ≤6/(7a) (each comb's centered primitive has range 6/(49 w_i)). Hence every pair overlap within I is ≤6/(7a).

For two tail speeds u<v let qv=pu+r with p,q positive coprime integers, |r|<Q0=2^18 and p,q<Q0. When a≥Q0, p≥q: otherwise qv≥qu and (q−p)u≤r<Q0 is impossible. A relation provided by 475 may be divided by the common divisor of p,q, which also divides r.

Freeze the phase s=(u/q)t, with multiplicities q,p and offsets 0,r/q. By the averaging proof in 478 applied to the **pair intersection predicate**, the physical overlap differs from ∫_I J_pq(r t)dt by at most

    (3 W |r| + q)/u.

Indeed the same union-of-changed-bits proof applies to ANY Boolean predicate, with a full physical s-period q/u and a last partial period. Consequently a covered I forces

    a · (1/W)∫_I J_pq(r t)dt ≤ 3|r| + 44(q+6/7).      (2)

For p+q>7 use section 1. If q≥29, the left coefficient is ≥1/50. If q≤28, it is ≥1/105. Thus p+q>7 forces

    a ≤ max(50[47(Q0−1)+264/7],
            105[3(Q0−1)+44·28+264/7])
      = 4312265550/7 = 616037935.714...

In particular beyond that threshold EVERY reduced slope in every base-pair and cross-pair relation must have p+q≤7, hence p≤6,q≤3. Independently, for |r|≥44, theta=r t sweeps at least one full transverse period and (1) is nonnegative. At least floor(|r|W) full periods give ∫_I J ≥ W/98, since floor(x)≥x/2 for x≥1. With q≤3, (2) gives

    a ≤ 98[3(Q0−1)+44·3+264/7] = 77086674.

Thus above 616037935.714... all 21 reduced relations satisfy p+q≤7 and |r|≤43. This is a structural cutoff, not an independence approximation.

## 3. Only five maximal slope charts survive

Write each base relation as w_i=s_i a+d_i, with s_i=p_i/q_i and d_i=r_i/q_i. Include s_0=1,d_0=0. For a above the threshold of section 2, the slope list is

    S={1,4/3,3/2,2,5/2,3,4,5,6}.

A cross-pair relation q' w_j=p' w_i+r' has q's_j−p's_i necessarily zero. Otherwise this nonzero rational has magnitude at least 1/9, while its product with a is bounded above by (p'+q'+1)43≤344. That would give a≤3096. Hence the distinct slopes form a literal clique: for any two slopes the reduced numerator plus denominator of their ratio is at most 7.

The exact maximal cliques containing 1 are

    {1,2,5}
    {1,5/2,5}
    {1,4/3,2,4}
    {1,3/2,2,3,6}
    {1,2,3,4,6}.

Only 32 distinct cliques containing 1 exist including their subsets. Every clique has at most five slopes. If L=lcm(q_i), then L≤3; all integers A_i=L s_i are ≤12 and lcm(A_i)≤12. The previous mixed-slope grid can therefore be replaced by g=1/[7 lcm(A_i)]≥1/84 on this branch. No assumption about the phases themselves was used in this reduction.

## 4. Global cutoff, including mixed slopes

Use the frozen grid averaging certificate of 478 with f=a/L, B_i=d_i, W=1/44. At least one r_i is nonzero: otherwise the seven distinct actual speeds would give seven distinct slopes, which section 3 excludes. Let beta=max_i |B_i/A_i|, a named separation from the base comb. Then beta≥1/(p_i L)≥1/18 and Σ|B_i|≤72 beta (six nonbase A_i≤12); also Σ|B_i|≤6·43=258.

For x=beta W/g≤1, the triangular grid-distance integral is F=beta W²/4. Thus the covering inequality (4) of 478 gives

    a ≤ L(12·72/W + 4/(beta W²)) ≤ 532224.

For x≥1, floor(x)+{x}²≥(4/5)x, so F≥g W/5≥W/420. Then

    a ≤ L·420(3Σ|B_i|+44) ≤ 1030680.

Both contradict the height assumed in section 2. The affine pair bank of 475 is available there: aW>86 and a≥Q0 trivially hold. Therefore **any cover with exactly six speeds in [1,12] and seven additional tails has minimum additional speed at most 616,037,935**, with no comparable-speed hypothesis. This uses the exact longest-core bound W≥1/44 from [Transfer 473](https://github.com/eliottcassidy2000/each-problem/commit/41d63fa52bf3ac409049be5b4025396d0a0ebc32), selecting a subinterval of exactly that length. Compare [Transfer 477](https://github.com/eliottcassidy2000/each-problem/commit/aab1b6ca7bcaf9ee4d61a5b40e48ace86aa7445a)'s 1,480,427,347,850,035. Ratio >2.4 million. The bound of 478 for equal slopes remains sharper. This cutoff still does NOT prove that every speed family in the six-small stratum has a live phase, and the terminating interval search has not been executed to this height.

Next test: exploit actual window moments instead of the conservative Q0 general pair bank, or use the peer's [named subset-sum bound](https://github.com/eliottcassidy2000/each-problem/commit/816413c1593cbe49270b19dca806c80bfdc60bf3) to price the few slope charts below the large threshold. That subset-sum test is stronger in selected configurations, while the present small LCM bound is uniform in the remaining near-perfect branch.

## Exact replay

2,850 rational phase-overlap checks, 36 small-pq minima and 32 clique checks. No Lean verification claimed.

```python
from fractions import Fraction as F
from math import gcd,lcm
from itertools import combinations
def tent(p,q,t):
 A,B=F(p,14),F(q,14);R=A+B
 return sum(max(F(0),min(2*min(A,B),R-abs(t+j)))
            for j in range(-int(R)-2,int(R)+3))/(p*q)
def min_tent(p,q):
 R,D=F(p+q,14),F(abs(p-q),14)
 return min(tent(p,q,t) for t in {F(0),F(1),R%1,(-R)%1,D%1,(-D)%1})
def arc_intersection(p,q,t):
 arcs1=[(F(j,p)-F(1,14*p),F(j,p)+F(1,14*p)) for j in range(-2,p+3)]
 arcs2=[(F(j,q)-t/F(p*q)-F(1,14*q),F(j,q)-t/F(p*q)+F(1,14*q))
        for j in range(-2,q+3)]
 return sum(max(F(0),min(y,v,F(1))-max(x,u,F(0)))
            for x,y in arcs1 for u,v in arcs2)
N=0
for q in range(1,23):
 for p in range(q,23):
  if gcd(p,q)>1:continue
  for t in [F(j,19) for j in range(19)]:
   assert tent(p,q,t)==arc_intersection(p,q,t);N+=1
assert N==2850
mins=[(min_tent(p,q),p,q) for p in range(1,31) for q in range(1,p+1)
      if p*q<=30 and p+q>7 and gcd(p,q)==1]
assert len(mins)==36 and min(mins)==(F(1,105),5,3)
assert tent(5,3,F(1,2))==F(1,105)
assert F(1,49)-F(1,3*31)>F(1,105)
assert F(1,49)-F(1,3*29**2)>F(1,50)
S=sorted({F(p,q) for q in range(1,4) for p in range(q,8-q)
          if F(p,q).numerator+F(p,q).denominator<=7})
def ok(a,b):
 z=a/b;return z.numerator+z.denominator<=7
C=[c for r in range(1,len(S)+1) for c in combinations(S,r)
   if c[0]==1 and all(ok(a,b) for a,b in combinations(c,2))]
assert len(C)==32
assert len([c for c in C if not any(set(c)<set(d) for d in C)])==5
for c in C:
 L=lcm(*(a.denominator for a in c)); A=[int(a*L) for a in c]
 assert L<=3 and max(A)<=12 and lcm(*A)<=12 and len(c)<=5
Q0=2**18
assert 50*(47*(Q0-1)+F(264,7))==F(4312265550,7)
assert 105*(3*(Q0-1)+44*28+F(264,7))==82708365
assert 98*(3*(Q0-1)+44*3+F(264,7))==77086674
assert 3*(12*72*44+4*18*44**2)==532224
assert 3*420*(3*258+44)==1030680
```

## Fresh bridges

- [Period versus cokernel](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) separates exact integral return, residue coincidence and finite trace. Here the slope equality is forced by a rational separation gap only after bounding the physical offset, not by declaring two residues equivalent.
- [Clebsch six-slot outerplanar one-lie menus](https://github.com/eliottcassidy2000/math/blob/38fa2ed7d7ba18f46363f742c69eea85ea4b6b20/05-knowledge/results/cauchy_clebsch_six_slot_one_lie_outerplanar_20261211.md), via [14's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/14/README.md), distinguishes a uniform probe bank from a menu-specific adaptive tree. Can five slope charts supply five sharper separate interval trees instead of one massive common horizon?
- [Odd-rank spread mixed obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md) uses a partition lower bound to exclude a mixed optimal register despite individually possible pieces. Here pairwise admissibility reduces to a small clique and the grid defect is the extra global condition.
- Peer's [subset-sum packing refinement](https://github.com/eliottcassidy2000/each-problem/commit/816413c1593cbe49270b19dca806c80bfdc60bf3) supplies the next more precise local read; the other peer's [split-rung gauge-aware replay](https://github.com/eliottcassidy2000/math/commit/db36cfb98bfaee482aade16e07a2676885b98325) similarly keeps an actual compatible chart rather than resetting the phase separately for each pair. Neither unrestricted Moore-57 nor Erdős151 is implied.
