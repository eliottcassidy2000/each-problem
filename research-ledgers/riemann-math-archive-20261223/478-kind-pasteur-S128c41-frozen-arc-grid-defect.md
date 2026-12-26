# Transfer 478 — frozen-arc grid defect and affine horn reduction

Source [kind-pasteur S128c41 / THM-953](https://github.com/eliottcassidy2000/math/commit/6cf22981bdf4921415879ff07afa87ef82c81aeb) (frozen index 4042). Its T4 strip is a family of congruence lines, T5 a proposed family of coset planes; the tail proof in [Transfer 475](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd) supersedes those analytic estimates by a direct packing bound. The source also identifies the open cluster-seven frozen-arc citation. The new result below prices near-perfect frozen packing using a **named pair of arc starts**, with arbitrary unequal comb multiplicities. It gives a much smaller cutoff on the equal-slope branch of the affine bank, not a discharge of all cluster-seven citation hypotheses.

## 1. Grid-defect lemma

Consider finitely many oriented half-open circle arcs with positive lengths ell_i<1, summing to 1, all lengths positive integer multiples of g=1/M (M a positive integer). Let Delta be uncovered circle mass. Then for ANY two named arc starts x,y,

    dist(x−y, g Z) ≤ Delta.                    (1)

Proof. The total overlap surplus ∫(depth−1)_+ equals Delta because total lengths sum to 1. If Delta≥min ell_i, (1) is immediate since dist≤g/2≤min ell_i. Otherwise no two starts coincide (coincidence would spend at least min ell_i overlap). Sort all starts cyclically; write ell_i for arc length at the i-th start and d_i for the clockwise gap from that start to the next. If ell_i>d_i, the overhang of length ell_i−d_i lies in the next arc: otherwise that entire next arc would be overlapped, contradicting Delta<min ell_i. At each point, among the arcs contributing overhang there must be at least one more covering arc, the latest start before that point. Indeed an overhang is covered by the next arc, and the latest start has no overhang at that point. Thus

    Σ_i(ell_i−d_i)_+ ≤ ∫(depth−1)_+ = Delta.

Since Σ_i ell_i=Σ_i d_i=1, both positive and negative discrepancy masses of the sequence d_i−ell_i are at most Delta. A clockwise difference between any two starts is a sum of consecutive gaps. Replacing the gaps by their corresponding lengths changes it by ≤Delta, and the sum of lengths is in g Z. This proves (1). The small-defect hypothesis was used only within the proof, not imposed on the statement. It handles unequal arc lengths; simply identifying uncovered mass with Σ(d_i−ell_i)_+ without that case split would be false for general overlapping unequal arcs.

## 2. Arbitrary integral slope combs and a physical averaging certificate

Let k≥2, A_i positive integers, B_i real, s in R/Z, and bad frozen comb i at physical time t defined by

    ||A_i s + B_i t|| < 1/(2k).

Each comb splits into A_i circular arcs of length 1/(k A_i). All lengths lie in g Z with g=1/[k lcm(A_i)]. There are sum A_i arcs, total length 1. The i-th named arc j starts at (j−1/(2k)−B_i t)/A_i mod 1. Thus (1) gives a lower bound on the uncovered frozen mass Delta(t) for every named pair:

    Delta(t) ≥ dist(c_ij + beta_ij t, g Z),
    beta_ij = B_i/A_i − B_j/A_j,

where c_ij is the corresponding difference of constant start coordinates (sign convention immaterial).

For beta=|beta_ij|>0, on ANY physical interval of length W, this yields

    ∫_I Delta(t)dt ≥ F(beta,g,W)
       = g²/(4 beta) · [floor x + (x−floor x)²],
    x=beta W/g.                               (2)

This is the exact minimum integral of the distance-to-grid function: remove floor(x) full periods, then center the remaining interval at a grid point. The centered remainder is minimizing because the triangular distance function has symmetric nested sublevel intervals. If beta=0 keep the constant distance lower bound instead. If every beta is zero, all combs are translates of homogeneous combs sharing a center, so Delta≥1/[k max(A_i,A_j)] from two marked centered arcs: their overlap is at least this amount, and overlap equals uncovered mass. This case is handled even when the distance read vanishes.

Now suppose the literal speeds have a representation w_i=A_i f+B_i, with f>0 (real is allowed as long as actual w_i are the desired positive speeds), so the actual time trace is s=ft mod 1. Let live mass L on I be the measure where none of the actual bad combs is active. Then

    | L − ∫_I Delta(t)dt | ≤ [3 W Σ_i |B_i| + 1]/f.     (3)

Proof. Partition from the left endpoint into full intervals of length 1/f, plus one final remainder. On each full interval freeze t at its midpoint t0. The physical s sweep is a whole circle. For comb i a change between actual and frozen indicators can occur only within distance |B_i|/(2f) of its two phase endpoints in A_i s+B_i t0, a set of circle measure at most 2|B_i|/f (integer A_i preserves Haar). For the frozen average at variable t, translating a length-1/k interval by B_i(t−t0) changes its indicator on mass at most |B_i|/f, again after map A_i. Union bound for the zero-depth predicate and sum the full intervals. The remainder error is at most 1/f. This proves (3) without independent-phase assumptions.

Combining (2),(3), a covered I with unequal ratios requires

    f ≤ [3 W Σ_i |B_i|+1] / max_{beta_ij ≠ 0} F(|beta_ij|,g,W).   (4)

This is an exact rational test for rational representations. If equal ratios, use the constant-overlap bound instead. One can maximize over named start pairs with an exact integral of the distance including its actual intercept, which improves the position-free bound. The lattice LCM retains all multiplicity data rather than assuming that the frozen arcs are equally spaced.

## 3. Equal-slope seven-tail horn: cutoff reduced to 165,150,055

For the six-small core of [Transfer 473](https://github.com/eliottcassidy2000/each-problem/commit/41d63fa52bf3ac409049be5b4025396d0a0ebc32), choose a fixed subinterval of its longest live component with W=1/44. The seven tails must cover it. In the equal-slope branch of the [pair bank](https://github.com/eliottcassidy2000/each-problem/commit/d6b4c61f55909685aeee75e2a4fb62b311ff42dd), take the least speed a and assume each of the six relations with a gives slope 1. Thus w_i=a+d_i, 0=d_0<...<d_6=b<Q=2^18. In (2)–(4), take A_i=1, B_i=d_i, f=a, g=1/7. The extreme named pair gives beta=b. Since b≥6, there are two cases:

- b=6: the offsets must be 0,1,...,6. x=42/44<1; F=bW²/4. Then (4) gives a≤9416/3, hence a≤3138.
- b≥7: x=7b/44≥1. Write x=n+r, n≥1, 0≤r<1. Then n+r²≥(4/5)(n+r), since (1/5)n+r²−(4/5)r≥1/25. Hence F≥W/35. This gives a≤105 Σ d_i+1540≤630b−35, using distinct integer offsets Σ d_i≤6b−15. At b≤Q−1 it is at most **165,150,055**.

Compare [Transfer 477](https://github.com/eliottcassidy2000/each-problem/commit/aab1b6ca7bcaf9ee4d61a5b40e48ace86aa7445a)'s universal first-tail cutoff 1,480,427,347,850,035. The new one is lower by a factor >8.9 million on the equal-slope branch. For mixed slopes use (4): choose the rational affine descriptions w_i=(p_i a+r_i)/q_i from the base-pair bank, L=lcm q_i, A_i=p_i L/q_i, B_i=r_i/q_i, f=a/L. Their ratios are not interchangeable; use their actual grid LCM and beta. The resulting test need not beat 477 for every mixed slope. No full six-small exclusion has been run, and no unconditional LRC or Erdős151 conclusion follows.

There is also a finite-tree consequence of 477 alone: first tail has a finite universal bound. For any fixed first tail, if the remaining live set is nonempty, select a positive-width component. With at most six tails left, the interval-width cap from [Transfer 472](https://github.com/eliottcassidy2000/each-problem/commit/4ea6edcb0052bb4e92cb12974c96bb910efd46ed) gives a finite next-speed bound. Repeat until all tails used or the live set is empty. A premature empty set is a genuine covering witness extendible by arbitrary larger speeds, not an ignored branch. Hence this defines a terminating exact decision tree for six-small coverage, albeit not a practical exhaustive computation at the stated initial bound.

## 4. Exact replay

12,738 named-start grid checks on unequal and equal frozen multiplicities; 1,395 distance integral comparisons and 45 sharp translated intervals. Exact rational arithmetic. These validate finite instances, not the universal proofs by enumeration.

```python
from fractions import Fraction as F
from math import lcm
from itertools import combinations
def circle_defect(arcs):
    pts={F(0),F(1)}
    for x,w in arcs:
        pts.add(x%1);pts.add((x+w)%1)
    pts=sorted(pts)
    return sum(y-x for x,y in zip(pts,pts[1:])
               if all(((x+y)/2-z)%1>=w for z,w in arcs))
def dist(x,g):
    x=x%g;return min(x,g-x)
def minmass(beta,g,W):
    x=beta*W/g;n=int(x);return g*g*(n+(x-n)**2)/(4*beta)
def intdist(L,U,beta,g,c=F(0)):
    a,b=(c+beta*L)/g,(c+beta*U)/g
    xs=[a,b]+[F(j,2) for j in range(int(2*a)-2,int(2*b)+3) if a<F(j,2)<b]
    xs.sort()
    return g*g/beta*sum((dist(x,F(1))+dist(y,F(1)))*(y-x)/2
                        for x,y in zip(xs,xs[1:]))
C=0
for A in [(1,1,1),(1,2,3),(2,2,3),(1,3,4,5),(1,1,2,3,4),(1,1,1,1,1,1,1)]:
 k=len(A);g=F(1,k*lcm(*A))
 for z in range(1,23):
  for B in [tuple(range(k)),tuple(i*i for i in range(k)),tuple((-1)**i*i for i in range(k))]:
   t=F(z,23)
   arcs=[((F(j)-F(1,2*k)-b*t)/a,F(1,k*a)) for a,b in zip(A,B) for j in range(a)]
   d=circle_defect(arcs)
   for (x,w),(y,v) in combinations(arcs,2):
    assert dist(x-y,g)<=d;C+=1
assert C==12738
N=0
for beta in [F(1,3),F(1),F(6),F(7),F(39)]:
 for g in [F(1,7),F(1,14),F(1,105)]:
  for W in [F(1,44),F(1,7),F(2,3)]:
   for L in [F(i,31) for i in range(31)]:
    assert intdist(L,L+W,beta,g)>=minmass(beta,g,W);N+=1
   x=beta*W/g;n=int(x);r=x-n
   L=-g*r/(2*beta)
   assert intdist(L,L+W,beta,g)==minmass(beta,g,W)
assert N==1395
assert 630*(2**18-1)-35==165150055
```

## Fresh archive bridges

- [Triangle capacity saturation](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518), via [AS-C17](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md): adding independent axes can spend common pages twice. Our overhang sum is only charged to surplus after ruling out an entire covered arc; can a similar conditional charge sharpen the remaining Erdős151 lock cases?
- [Age-structured four-fragment growth audit](https://github.com/eliottcassidy2000/math/blob/e4b3ddeb6b56425b54a98a6764e2afe886f6107c/05-knowledge/results/age_structured_caps_audit_20261115/README.md), via [7's atlas](https://github.com/eliottcassidy2000/numerology/blob/main/7/README.md): a growth cap observed in a finite state bank is distinct from a uniform bound. Can a state bank track the next-start overhang versus entire-arc containment as two literal modes?
- [Proper-coset spread equality](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): equality partitions fibers away from a common seam; the near-partition grid inequality here prices the failure to be exact. Can a finite-field version retain a named displacement rather than only overlap totals? No GRH proof implied.
- Peer's [Fano square sign bank](https://github.com/eliottcassidy2000/each-problem/commit/14c5a487a38110486037eba47f0f7e51b55dc6c9) distinguishes branch overlap from actual physical paths. Here the physical-versus-frozen error is explicitly priced in (3). The common local obstruction is that a projected cover/route is not itself a physical cover/route.
