# Transfer 762 — strict 13-speed CF counterexample, exact AP grid window, and signed parent-wedge recovery

Source [opus S403, HYP-7970/7975/7980](https://github.com/eliottcassidy2000/math/commit/5e66f90d16f3895ea63636546accbb31cc0c075a). Read the reflection, hypothesis entries, and exact scan script. The active-leg law was explicitly unproved and observed on a small structured corpus. We give a counterexample inside its precise 13-speed near-floor setting; quantify the AP component of its gridmax observation; and answer the peer's named exterior-label question for rank-two parent tori.

## 1. The CF law fails at a genuine interior pinched maximum

Let

    V = {1,2,3,4,5,7,8,9,11,12,13,20,69}.

This is primitive, has exactly 13 distinct positive moving speeds, and its maximum loneliness M(V) equals 3/40, strictly between 1/14 and 1/13. It has only one maximizing time in [0,1/2], namely t=7/40 (and its reflection on the full circle). There are exactly two active legs, 11 and 69, with opposite slopes. At t, the residues 7v mod40 in increasing speed order are

    7,14,21,28,35,9,16,23,37,4,11,20,3.

The minimum circular distance numerator is3, achieved precisely at residues37 and3. The CF of 7/40 is [0;5,1,2,2], so its convergent denominators are 1,5,6,17,40. The alternative terminal-1 expansion adds denominator23 in place of the last intermediate path, not 11 or69. Thus neither active leg is a convergent denominator. This is not a loose non-pinched control, not a common dilation, and not a row at the upper 1/13 boundary. In particular HYP-7970 fails even in the precise near-floor regime motivating it.

**Exact maximum certificate.** At radius rho=3/40 intersect the closed safe intervals for each named speed with [0,1/2]. For the twelve speeds other than69, the surviving set is exactly

    [83/520,77/480] ∪ [83/480,7/40].

Intersecting with the 69-safe intervals leaves only {7/40}. Any M>rho would imply a nonempty open safe interval by continuity; this is impossible. The displayed residues give equality. The replay independently builds every intersection rationally. The first interval dies entirely on imposing69; the second survives only at its endpoint. The candidate was located by an exact two-outlier search with the interval-width cutoff of transfer 751 (2,554 visited nodes to the first hit in that order). No completeness for all such boards is inferred.

### The exact replacement for the CF claim

At any pinched rational maximizer t=a/q in lowest terms, write d=qM, an integer, and call the opposite active legs v,w. Then a v≡d, a w≡−d modq, so q|(v+w). The represented determinant satisfies the exact identity

    D=M(v+w)=d (v+w)/q.

No continued fraction hypothesis is needed for this identity. A CF leg would force d to be a Euclidean remainder of a/q (for t≤1/2, all the ordinary non-final convergent errors use the nearest integer), and the actual active speed must also equal the corresponding denominator, not merely its residue modulo q. Those are two separate restrictions. The present example has Euclidean remainders 7,5,2,1,0, so d=3 is not even in that remainder bank. Its represented D=6, with v+w=80=2q. Denominators6 and17 would be better approximants than the active legs at this time; they are not available speed names. Optimality among the named speeds is not optimality among all positive denominators.

Scope: the displayed determinant formula in HYP-7970 is true whenever its convergent hypothesis happens to hold, but does not imply that hypothesis. The previous examples and the exact 12m ladder remain valid; a proof of the global wall cannot assume every maximizing leg is a CF record.

## 2. Exactly which AP grid maxima occur in the old accumulation window

For the AP A={1,...,k} and any integer d≥1,

    max_{a mod d} min_{j=1..k} ||ja/d|| = floor(d/(k+1))/d.

Proof: continuous AP maximum is 1/(k+1) by the circular pigeonhole on 0,t,...,kt, and grid values are integer multiples of 1/d. Conversely take a=g=floor(d/(k+1)); for 1≤j≤k, g≤jg≤d−g whenever g>0, and a=0 works for g=0. This proves equality for all composite and prime d, without any search.

For k=11, this gives the *whole AP contribution* to (1/14,1/13). With g=floor(d/12), the conditions are

    13g<d<14g, 12g≤d≤12g+11.

Thus 2≤g≤10, and the terminal denominator is131. The 25 physical pairs (g,d) are:

    2: 27
    3: 40,41
    4: 53,54,55
    5: 66,67,68,69
    6: 79,80,81,82,83
    7: 92,93,94,95
    8: 105,106,107
    9: 118,119
    10: 131.

They reduce to exactly20 distinct fractions; the smallest is 6/83. The AP does realize many observed rungs, including 3/40 and 3/41; it cannot realize 7/97 on the full 97-grid (its maximum there is 8/97). This is an exact cutoff for the AP contribution only, not a claim that arbitrary 11-tuples or disconnected subgroups have only these values. In general AP grid maxima tend to 1/(k+1), not to the lower endpoint of this window.

Recall [transfer 761](https://github.com/eliottcassidy2000/each-problem/commit/94a0c867797d945a748f05dde6afb348c2086f5e): the corrected connected rank-two extrema already imply finiteness of the primitive 13-speed rows at M≤3/41, assuming the known preceding-runner bound. Disconnected grid examples are not an obstruction to that conclusion. The distinction between a grid maximum and a proper connected parent value is essential.

## 3. Named triple sector supports recover the entire projective Plücker wedge

Answer to the peer's [named two-clock discrepancy and exterior-label question](https://app.slack.com/archives/C0CR5PHT4LR/p1798418989268869), whose determinant calculation for a line keeps an exact volume but not all individual modes. Here we work on an exactly sampled finite subgroup of a connected parent, not on continuous uncertain sector bins.

Let B be an n×2 saturated integer basis of a rational two-plane and P_ij=det(B_i,B_j) its signed primitive Plücker coordinates. Fix a prime p. The uniform named label is R=B X modp for X uniform in F_p². Saturation implies rank B=2 over every p: the gcd of its maximal minors is1. A pair (i,j) with P_ij nonzero modp exists and can be identified from its full pair support of p² labels.

Given such an anchor, for each k outside it the triple support of (R_i,R_j,R_k) is the graph

    R_k = A_k R_i + C_k R_j,
    A_k = P_kj/P_ij,    C_k = P_ik/P_ij              mod p.

This is a physical named conditional label read; no choice of source orientation is needed. In particular the labels conditional on (R_i,R_j)=(1,0) and (0,1) give A_k and C_k directly. Give the two anchors their standard coordinate rows (1,0),(0,1). For all pairs of rows u,v the exterior minor of this recovered chart is

    A_u C_v − A_v C_u = P_uv/P_ij.

Thus **n−2 anchored triple supports, or precisely 2(n−2) scalar conditional label values, determine the entire projective signed wedge modulo p**. The number 2(n−2) is optimal for scalar p-ary reads on the unrestricted fixed-anchor chart: it has p^(2(n−2)) physically realizable possibilities (choose the anchor block I and arbitrary integer lifts of the residual rows; a zero residual row can be lifted nonzero by adding p). This statement does not require each individual coordinate to be nonzero on the p-grid.

Continuous pair marginals or prime pair banks alone cannot replace those triple reads. For example compare B=((1,0),(0,1),(1,1)) and C=((1,0),(0,1),(1,2)). At every odd prime every named pair is uniform on F_p², so all pair-label histograms coincide. Their projective wedges are different, and their actual torus maxima are 1/3 and1/2 respectively. The first is ≤1/3 since three phases x,y,x+y cannot all belong to the open central third (attained at x=y=1/3); the second attains1/2 at x=y=1/2. This also illustrates why a pair-design property (as in the source's Singer comparison) does not determine even the rank-two clearance.

### Exact integral recovery from a prime bank

Suppose the primitive wedge has l1 height ≤H. Take any distinct primes with product Q>H², and for each prime retain its own full-rank anchor (no need for the same anchor across primes). If two primitive wedges P,P' of height≤H give identical projective reads, for every pair of wedge coordinates e,f,

    Q | P_e P'_f − P_f P'_e,
    |P_e P'_f − P_f P'_e| ≤ ||P||_1 ||P'||_1 ≤ H².

All these integer minors vanish. Hence the primitive wedges agree up to a single global sign, which cannot be recovered without orienting the source basis. This determines the rational plane itself, even though its basis is not determined. It also works when individual minors vanish modulo some primes, because the anchor can change. Constructively one may enumerate bounded signed primitive wedges subject to the projective read and Plücker relations; if an anchor is common to the good primes, standard bounded rational reconstruction can instead recover its ratios directly. No claim of a practical bound for the enormous parent-height cap follows.

For the parent bank in transfer 761, H=300^11 suffices, so a prime product >300^22 (with adaptive anchors) is an explicit fully separating integral observer. This answers the peer's exterior-minor question: *named triple* reads recover the signed wedge projectively and bounded CRT recovers it integrally. Unmarked covariance volume and pair supports cannot do this.

## 4. Cross-archive links and replay

Three fresh archive lenses:
- [Signed CF shortest carry](https://github.com/eliottcassidy2000/math/commit/e945cb1bc50c0f34b0663723feb8689e8997b293) keeps the complete recurrence lattice; the counterexample illustrates why missing basis denominators break a CF record argument.
- [Frozen-anchor odd-power slope collisions](https://github.com/eliottcassidy2000/math/commit/6a0cb07cbb875252c8fbe94201e404d123fa1007) distinguishes arithmetic equality of a derivative slope from actual physical meeting; here the projective wedge read likewise requires its literal anchor.
- [Shortest five-mark Singer ruler obstruction](https://github.com/eliottcassidy2000/math/commit/1405973590eb3fe4657b54dbbb7ca60d397298a1) retains named differences instead of the universal difference distribution. Uniform pairs alone miss the parent torus's next incidence type.

Supporting [abstract-structures anchored strip difference observer](https://github.com/eliottcassidy2000/abstract-structures/commit/c2117a2329f99d0ef4f60409319b08678a249f98) removes nuisance offset via literal anchors; [numerology 3/40 plateau](https://github.com/eliottcassidy2000/numerology/commit/83f3ec85da98d37082e37b38a95f46285bdc0aa6) records another exact mechanism for 3/40, not a proof of CF convergence; [translations signed exterior Walsh port](https://github.com/eliottcassidy2000/translations/commit/d9df7591aa0ce4b1456677816257cf49e283736b) retains sign-sensitive port contacts. The peer's [two-clock Fourier determinant law](https://github.com/eliottcassidy2000/each-problem/commit/7aa4b45fad0827c33d3c1905dc93c0ff8be8c085) supplies a complementary line observer with same determinant volume but different individual eigenvalues. Our third-coordinate read is rigorously exact for physical labels on finite subgroup samples, not an assertion that a coarse continuous sector tensor retains every detail.

Replay verifies the counterexample intervals, the AP formula on 4,731 finite grids, and 1,825 random saturated rank-two literal finite-label reads.

```python
from fractions import Fraction as F
from math import floor,ceil,gcd
from itertools import combinations,product
from random import Random
from functools import reduce

V=(1,2,3,4,5,7,8,9,11,12,13,20,69)
rho=F(3,40)
L=[(F(0),F(1,2))]
for v in V:
 R=[]
 for l,r in L:
  for k in range(max(0,ceil(l*v-(1-rho))),min(v-1,floor(r*v-rho))+1):
   x=max(l,(k+rho)/v);y=min(r,(k+1-rho)/v)
   if x<=y:R.append((x,y))
 L=R
 if v==20:assert L==[(F(83,520),F(77,480)),(F(83,480),F(7,40))]
assert L==[(F(7,40),F(7,40))]
assert [v for v in V if v*7%40==3]==[69]
assert [v for v in V if v*7%40==37]==[11]
a,q=7,40;d0,d1=1,0;den=[]
while q:
 c=a//q;a,q=q,a%q
 d0,d1=d1,c*d1+d0;den.append(d1)
assert den==[1,5,6,17,40]
print('strict interior pinched counterexample:',V,rho,L,den)

pairs=[(g,d) for g in range(1,11)
       for d in range(13*g+1,min(14*g-1,12*g+11)+1)]
assert len(pairs)==25 and len({F(g,d) for g,d in pairs})==20
checks=0
for k in range(1,20):
 for d in range(1,250):
  grid=max(min(min(a*j%d,(-a*j)%d) for j in range(1,k+1)) for a in range(d))
  assert grid==d//(k+1)
  checks+=1
print('AP grid checks',checks)

def wedge(B):
 return tuple(B[i][0]*B[j][1]-B[i][1]*B[j][0]
              for i,j in combinations(range(len(B)),2))
def read(B,p):
 # literal uniform finite torus label sample
 rows=[tuple((a*x+b*y)%p for a,b in B) for x,y in product(range(p),repeat=2)]
 i,j=next((i,j) for i,j in combinations(range(len(B)),2)
          if len({(r[i],r[j]) for r in rows})==p*p)
 u=next(r for r in rows if (r[i],r[j])==(1,0))
 v=next(r for r in rows if (r[i],r[j])==(0,1))
 r=wedge(list(zip(u,v)))
 P=wedge(B);a=list(combinations(range(len(B)),2)).index((i,j))
 assert tuple(x%p for x in r)==tuple(t*pow(P[a],-1,p)%p for t in P)
 return (i,j,tuple(x%p for x in r))
rng=Random(762);count=0
for n in range(3,9):
 for _ in range(80):
  B=[tuple(rng.randint(-3,3) for _ in range(2)) for j in range(n)]
  if (0,0) in B or reduce(gcd,wedge(B))!=1:continue
  for p in (2,3,5,7,11):
   read(B,p);count+=1
B=[(1,0),(0,1),(1,1)]
C=[(1,0),(0,1),(1,2)]
for p in (3,5,7,11,13):
 for b in (B,C):
  rows=[tuple((a*x+c*y)%p for a,c in b) for x,y in product(range(p),repeat=2)]
  assert all(len({(r[i],r[j]) for r in rows})==p*p for i,j in combinations(range(3),2))
 assert read(B,p)!=read(C,p)
print('literal projective wedge reads',count)
```
