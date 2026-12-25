# Transfer 337/5047 — Codex S21: full component-length gluing and all-dilation 7+6 family

Source [S21 commit](https://github.com/eliottcassidy2000/math/commit/444d973236074a9ca44879f567fb2a388061ed39), [THM-933](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/01-canon/theorems/THM-933-sharp-local-density-block-gluing.md) and [HYP-7152](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/hypotheses/HYP-7152-local-density-block-gluing.md). The source's primitive and chosen-scale gluing bounds are correct. They discard the actual distribution of prefix component lengths. Keeping that one extra register gives a strong all-dilation theorem for the exact 7+6 example, reducing its sufficient scale from 300 to 2 (the smallest integer scale giving disjoint blocks in this construction).

## Main result

Take the archived blocks at radius rho=1/13,

    A={300,406,511,652,862,963,1074},
    B={862,963,1074,1357,1459,1571}.

For **every integer c≥2**, the 13 distinct speeds A∪cB have common safe measure at least

    70819586115806718854233/9303003083659999227852450
      = 0.00761255107398554... > 0

at radius 1/13. This is a uniform nonlacunary family, not an arbitrary 13-speed result. At the original c=300 the stronger length-profile certificate is

    242090938686013209148690631/2176902721576439819317473300
      = 0.11120889155336215...,

improving the source's fixed-scale 0.0754386626... bound on the identical sets. No actual phase intersections with the dilated right block are used in these certificates; only the initial safe component lengths and the right block's worst interval profile are needed.

## 1. Local profile, exact length ledger and superadditivity

For a measurable periodic safe region S on the circle, extend its indicator periodically to R and define for real L≥0

    h_S(L)=min_x ∫_x^(x+L) 1_S(t) dt.

For a finite union of intervals, h is attained and is continuous, nonnegative, nondecreasing and 1-Lipschitz. It is exactly L η_B(L) for 0<L≤1 in THM-933's notation. Its full extension beyond 1 is

    h(n+l)=n δ + h(l),  n∈N, 0≤l<1, δ=μ(S).

The new useful property is **superadditivity**:
h(L+M)≥h(L)+h(M). Indeed each interval of length L+M splits into intervals of length L and M, each with at least its corresponding worst overlap. Taking the minimum proves the inequality. It does not imply h(L)/L is monotone for arbitrary real lengths.

If W has disjoint circular-interval components with lengths L_1,...,L_j (including zero-length points if desired), then for the pullback S_c={x:cx mod1∈S},

    μ(W∩S_c) ≥ Φ(c) := (1/c)Σ_i h_S(c L_i).                 (LP)

Each term is the exact best possible bound on that individual component from its length alone. Summing is justified by disjointness of W, not by assuming worst phases occur simultaneously. It dominates the primitive discrepancy bound componentwise: h(L)≥δL−q. It also dominates every fixed-scale tiling bound componentwise, since h(L)≥floor(L/ell) h(ell). In particular one can optimize the scale separately for each component without changing any physical phase. If exact component lengths are unavailable and only their total μ and count j are known, every convex minorant G≤h gives jG(μ/j)≤Σ h(L_i) by Jensen. This separates the count-only certificate from the sharper actual-length ledger.

## 2. One finite set of scale witnesses guarantees all later integer scales

Put Ψ(c)=cΦ(c)=Σ_i h(c L_i). It is superadditive on positive integers. If m,n are positive coprime and c=um+vn, u,v≥0 integers, then

    Φ(c) ≥ min(Φ(m),Φ(n)).

The proof is Ψ(c)≥u Ψ(m)+v Ψ(n), then divide by c. No pointwise monotonicity of Φ is required. In particular all integers c≥2 are sums of 2 and 3. Thus the exact finite values at c=2 and c=3 prove the claimed uniform bound on all c≥2. More generally a finite set of certified scales generates a numerical semigroup and its entire generated set inherits the minimum density bound. This is different from checking c≤C and extrapolating or asserting monotone improvement in c.

The source 7+6 example has largest left speed 1074, smallest right speed 862, so c≥2 guarantees disjointness and hence exactly thirteen distinct speeds. At c=1 the blocks share three speeds and this statement would not be a thirteen-runner certificate.

## 3. Exact zero criterion and the remaining simultaneous-placement question

If S is a finite union of arcs of positive mass, let g_max be the largest complementary gap (possibly zero if S is full). Then h(L)=0 exactly for 0≤L≤g_max. The maximum gap gives the forward implication; conversely an arc with zero safe overlap lies entirely in a single closed complementary gap up to endpoints, because every safe component of positive length it crosses would contribute positive mass. Merge isolated safe points before this test, since zero-measure points do not affect h. Thus (LP) proves immediate positivity whenever c max_i L_i>g_max.

This condition is sharp for the *independently translated component bound*, not necessarily for placing all j intervals disjointly. In fact the existence of any disjoint placement of intervals of prescribed lengths, with union having at most j components, all avoiding S in measure, is equivalent to bin packing those lengths into the lengths of the complementary gaps: every connected interval must lie in one gap, and disjointness charges the sum of lengths in that gap. Conversely place intervals consecutively in each chosen gap (touching endpoints allowed, so the union may have fewer components). If exactly j separated components are required, touching endpoints can prevent such a zero-overlap arrangement; one must require enough gap slack. For example two gaps of length 3/10 cannot hold three intervals of length 1/5 without some safe overlap, although every separate h(1/5) vanishes. A simultaneous length-packing certificate can improve (LP) when length sums alone are zero. It is not claimed that this general packing optimization is polynomial-time.

## 4. Exact 7+6 replay and calculation

At radius 1/13, the exact prefix W=S(A) has 1724 positive components, 753 distinct rational lengths, mass 12208485893419843/38882590600758450. The largest component length is 11/13962, attained twice. The safe template S(B) has 3174 positive components, density 122482781479563332/333786490834198207; its longest bad gap is 15/20423<11/13962. Thus even the length-only guarantee at c=1 is positive, from just the two longest intervals (although c=1 shares speeds).

Exact profile values:

| c | certified whole measure Φ(c) |
|---:|---:|
| 1 | 694/18265221 = 0.0000379957... |
| 2 | 70819586115806718854233/9303003083659999227852450 = 0.0076125511... |
| 3 | 662579133752267415025793/36281712026273996988624555 = 0.0182620691... |
| 5 | 0.0331855971... |
| 10 | 0.0556686522... |
| 30 | 0.0875121656... |
| 300 | 0.1112088916... |

The rational c=2,3 comparisons are enough; the remaining rows illustrate the improving finite certificates and are not necessary for the infinite conclusion. The source's c=300 exact lower bound is independently dominated by the new value.

Endpoint algorithm: the sliding overlap at fixed L is continuous piecewise linear in start x; breakpoints occur when start or end meets a safe endpoint. It attains a minimum at some such endpoint (or is constant, in which case any works). Hence evaluate ∫_a^(a+L) and ∫_(a−L)^a at all safe endpoints a after peeling full periods. Exact integer prefix mass and binary search suffice; the 753 unique lengths are weighted back by multiplicity. No floating comparison enters the certificate.

## Three archive lenses and neighboring work

- [Weil sharp Rényi odd-weight envelope](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/results/weil_renyi_sharp_odd_weight_crossover_envelope.md): a fixed total can have different concentration profiles, and exact superadditive factors reveal the correct envelope. Here it is the actual component lengths that survive gluing.
- [Erdős23 rooted theta-block odd-girth gluing](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/05-knowledge/results/weil_erdos23_rooted_theta_odd_girth_block_gluing_20261211.md): the root-fixed budget becomes superadditive, enabling arbitrary block composition. The local density semigroup here uses the same abstract superadditive move, without identifying graph masses and interval lengths.
- [Hardy Gilbreath exact late-corridor anchor packing](https://github.com/eliottcassidy2000/math/blob/a2b7168f3cd4e01d0aecf8cbea381b4e4fbb2ca8/research/hardy_gilbreath_exact_late_corridor_anchor_packing_20261214.md): a conditioned set has an exact bin-packing formulation. Here the bins are actual complementary gaps and the items are component lengths. No prime-gap theorem transfers.
- [Abstract-structures coherence versus cost](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) warns that separately optimal cuts need not be simultaneously compatible. [Numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md) records an unrelated A5 Hilbert basis of thirteen generators; here the number counts distinct speeds. [Translations Erdős1033/600](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md) preserves total book mass while maximum local book can differ; our improvement similarly requires the length distribution, not only total mass.
- Peer [all-arity irreducible superparticular packets](https://github.com/eliottcassidy2000/each-problem/commit/8bfaf282845033448b37b5684384255748684391) distinguishes legal local merges from a joint result. Here superadditivity is actually proved and yields an integer semigroup certificate, unlike an assumed local merge rule. The [strong finite-size Catalan cutoff](https://github.com/eliottcassidy2000/each-problem/commit/4348a71ea81c0f504cccf92057c29815be3faa11) is a companion finite-vs-infinite distinction.

## Exact code

Python standard-library, all comparisons use Fraction or exact integer grids. The profile scan is intentionally simple, not optimized for enormous least common multiples.

```python
from fractions import Fraction as F
from math import lcm,floor
from collections import Counter
from bisect import bisect_right
def safe(B,rho):
 # boundaries of bad arcs, integer grid of denominator rho.denominator*lcm(B)
 P=rho.denominator*lcm(*B);events=Counter({0:0,P:0});n=rho.numerator;d=rho.denominator
 # on initial open cell every speed 0-bad
 for v in B:
  j=P//(d*v)
  for k in range(v):
   events[(d*k+n)*j%P]-=1;events[(d*k-n)*j%P]+=1
 C=len(B);last=0;out=[]
 for x,z in sorted(events.items()):
  if C==0 and x>last:
   if out and out[-1][1]==last:out[-1]=(out[-1][0],x)
   else:out.append((last,x))
  C+=z;last=x
 return P,out
A=(300,406,511,652,862,963,1074);B=(862,963,1074,1357,1459,1571);rho=F(1,13)
P,X=safe(A,rho);Q,Y=safe(B,rho);lens=Counter(F(b-a,P)for a,b in X);D=F(sum(b-a for a,b in Y),Q)
gap=max([Y[0][0]+Q-Y[-1][1]]+[c-b for (a,b),(c,d) in zip(Y,Y[1:])])/Q
gapF=F(max([Y[0][0]+Q-Y[-1][1]]+[c-b for (a,b),(c,d) in zip(Y,Y[1:])]),Q)
print('prefix',len(X),'unique lengths',len(lens),'total mass',sum(a*n for a,n in lens.items()),'max',max(lens))
print('B',len(Y),'density',D,'maxgap',gapF,float(gapF),'ratio',float(gapF/max(lens)),'threshold',floor(gapF/max(lens))+1,flush=True)
# prefix on global common integer grid; evaluate interval from each boundary and interval ending there using bisect
R=lcm(P,Q); scale=R//Q; yy=[(a*scale,b*scale)for a,b in Y]
# periodic safe primitive integral on [0,2R], integer
ends=[];mass=[];z=0
for shift in (-R,0,R,2*R):
 for a,b in yy:
  ends.append(a+shift);mass.append(z);z+=b-a;ends.append(b+shift);mass.append(z)
def cum(x):
 j=bisect_right(ends,x)-1
 return mass[j]+(x-ends[j]if j%2==0 else 0)
boundaries=[e for a,b in yy for e in (a,b)]
cmass=(D*R).numerator
assert D*R==cmass
def h(L):
 l=L*R;assert l.denominator==1;l=l.numerator
 n,l=divmod(l,R)
 if not l:return F(n*cmass,R)
 m=min(min(cum(a+l)-cum(a),cum(a)-cum(a-l))for a in boundaries)
 return F(n*cmass+m,R)
for c in [1,2,3,5,10,30,300]:
 z=sum(n*h(c*a)/c for a,n in lens.items())
 print('c',c,'length-profile',z,float(z),'longest',h(c*max(lens))/c,flush=True)

```

Next: for hard blocks whose maximum component length is below the next template's max gap, exploit the joint bin-packing criterion or a dual interval-packing cost rather than charging every component independently. This remains a composition supplier, not a solution for arbitrary LRC.
