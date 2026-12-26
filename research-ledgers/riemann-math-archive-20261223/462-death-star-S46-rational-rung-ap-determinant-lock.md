# Transfer 462 — rational rung lock, short-relation rank, and exact AP determinant components

Source [death-star S46, THM-960 actual Lean, recon and divisor-collapse failure](https://github.com/eliottcassidy2000/math/commit/160294393a032394fad23f19999d01ce21c8c014); frozen index 4026. Builds on [transfer 461 marked Farey carrier compiler](https://github.com/eliottcassidy2000/each-problem/commit/125b5a134769915e3d44af7355f568b75ab5d6cc). Source proved integer ratios m≤13 lock the two witnesses and exhibited failure at m=14; its 60-family carrier salvage is empirical. Here are sharper exact statements, without a new Lean build.

## 1. Sharp rational lock (not just integer ratios)

Set δ=1/14. For positive speeds v=gb,u=ga with gcd(a,b)=1, simultaneous failures are |v t−w_v|,|u t−w_u|<δ. Then
`|a w_v−b w_u| < (a+b)/14`.
If a+b≤14 then the left side is an integer less than 1, hence zero, and w_v=b h,w_u=a h for an integer h. Thus simultaneous failure is exactly ||g t||<1/(14 max(a,b)). Conversely if a+b>14, choose Bezout witnesses a w_v−b w_u=1. The two open tooth intervals overlap because their center distance is 1/(gab) and sum of half-widths is (a+b)/(14gab). Translate by multiples of 1/g to get an actual phase in [0,1), and pick a rational in that open interval. Its witnesses do not lock. This proves sharpness for *every* reduced rational ratio, including the entire boundary a+b=14. A common speed scale merely changes the number of circular repeats, not the threshold.

## 2. General relation-rank lock and its strict limits

Let V=(v_i) be a positive integer vector, let g=gcd(V), M=max(V). Every integer relation c·V=0 with ||c||₁≤14 forces c·w=0 at simultaneous failure, because |c·w|<||c||₁/14≤1. If those short relations span rank k−1 over Q for k speeds, then w=λ(V/g) and λ∈Z by Bezout. Hence the exact common bad set is ||g t||<g/(14M). Rank is a useful sufficient test; the short two-site relation graph is only one way to establish rank. For example (7,8,9) has no edge at all in the rational-lock graph (every reduced pair sum exceeds 14), but (1,−2,1),(2,5,−6) are independent relations of norms 4 and 13. The common bad set is exactly the two endpoint pieces of width 1/126, or one circular component.

Conversely the full rank test is not necessary. The triple (13,14,15) has only the multiples of (1,−2,1) in its norm≤14 relation bank: since c·V=14(c1+c2+c3)+(c3−c1)=0, any nonzero sum forces |c3−c1|≥14 and so ||c||₁≥14. Equality requires c2=0 and c1,c3 opposite signs (or one zero), and c1+c3=±1 contradicts c3−c1=∓14 by parity. Nevertheless all-failure has only one circular component (next theorem). Thus neither connectivity nor rank alone gives the exact geometry.

The rank-lock grid formula is immediate: d=gcd(g,q), Q=q/d, primitive normalized maximum B=M/g. The number of p∈{1,...,q−1} with all speeds bad is
`d(2 ceil(Q/(14B))−1)−1`.
Indeed g p/q modulo 1 runs over the Q-grid d times including zero, and the strict radius counts 2ceil(Q/(14B))−1 grid points. In particular if Q≤14B then only exact rays remain (d−1 such p); coprime q has none. This corrects any use of general divisor-collapse beyond the stated condition.

## 3. Every arithmetic-progression block: exact determinant-indexed component law

For a,d>0, k≥2, L=k−1, consider a,a+d,...,a+Ld. Write g=gcd(a,d), then normalize A=a/g, D=d/g, B=A+LD and x=g t mod 1. For k≥3, the short second-difference relation (1,−2,1) forces consecutive integer witnesses to form an arithmetic progression w_i=u+i h. For k=2 this is automatic. Hence the entire block fails iff its endpoint witnesses satisfy
`|A x−u|<δ, |B x−(u+Lh)|<δ`.
The interior errors are the convex combinations of the two endpoint errors, so no further condition remains.

The signed determinant z=D u−A h is integral. The endpoint center distance is L|z|/(AB), so the intersection is nonempty exactly when 14 L|z|<A+B. As gcd(A,D)=1, for each integer z every solution (u,h) differs by (A,D), so there is exactly one circular interval per z in the normalized x-coordinate. Different z have disjoint intervals because the endpoint witnesses are unique everywhere in the strict bad set. For given z, the interval length is
```
min(1/(7B), (A+B−14L|z|)/(14AB)).
```
This follows by comparing the two half-widths δ/A,δ/B and the center distance: the smaller tooth is contained if |z|≤D/14; otherwise the overlap has the second length.

Let Z=floor((A+B−1)/(14L)). The exact circular component count in t is g(2Z+1); its measure is the sum of the displayed lengths for z=−Z,...,Z (unchanged under the g repetitions). In [0,1] the open circular component at 0 is split into two, so an ordinary piece count is one larger. Most importantly the exact-ray collapse holds **if and only if A+B≤14L**, not just because of a connected rational ratio graph or a full short-relation rank. At d=1 it becomes 2a≤13(k−1). This explains the strict 13→14 transition for triples: (13,14,15) admits only the zero determinant; (14,15,16) admits z=−1,0,1. The latter has total bad mass 1/98 instead of just 1/112.

Examples (a,d,k; component count; measure):
- (7,1,3; 1; 1/63)
- (13,1,3; 1; 1/105)
- (14,1,3; 3; 1/98)
- (100,3,7; 5; 71/20650)
- (100,9,13; 3; 3/1820)
- (24,12,7; 12; 1/56)
- (30,5,13; 5; 1/126)

**Grid compiler.** Choose u in [0,A−1] solving D u≡z mod A (u=0 if A=1); put h=(D u−z)/A. Intersect the two endpoint teeth with centers u/A and (u+Lh)/B, splitting at integers when needed; take modulo 1 and lift by g. For Q=q/gcd(q,g) count Q-grid residues in each open circular interval by exact ceil/floor (with wrap handled once), multiply by gcd(q,g), subtract the origin. This avoids scanning all middle witnesses or all q phases. For zero determinant it is the preceding closed grid formula; when several determinants occur, one must retain each interval's actual position, not just length. Combining with transfer 461 gives exact reduced denominator carriers on every such block. A general six-overlap can pick nonconsecutive/non-AP subsets; neither this theorem nor the empirical carrier salvage solves that problem.

## 4. Replay (4,200 exact component/measure checks)

```python
from math import gcd
from fractions import Fraction as F
def pieces(V):
    I=[(F(0),F(1))]
    for v in V:
        z=[]
        for a,b in I:
            x=v*a-F(1,14);y=v*b+F(1,14)
            for n in range(x.numerator//x.denominator+1,-(-y.numerator//y.denominator)):
                l=max(a,F(14*n-1,14*v));r=min(b,F(14*n+1,14*v))
                if l<r:z.append((l,r))
        I=z
    return I
def formula(a,d,k):
    g=gcd(a,d);A=a//g;D=d//g;L=k-1;B=A+L*D
    Z=(A+B-1)//(14*L)
    return g*(2*Z+1),sum((min(F(1,7*B),F(A+B-14*L*abs(z),14*A*B)) for z in range(-Z,Z+1)),F(0))
for a in range(1,31):
    for d in range(1,21):
        for k in range(2,9):
            I=pieces([a+i*d for i in range(k)])
            K,mu=formula(a,d,k)
            assert len(I)==K+1
            assert sum((b-a for a,b in I),F(0))==mu
assert formula(13,1,3)==(1,F(1,105))
assert formula(14,1,3)==(3,F(1,98))
```
An independent triple short-relation census checked 409 primitive triples with maximum≤15 up to the first two separators (7,8,9) and (13,14,15).

## 5. Connections and next test

- [Abstract-structures integral tensor generation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/integral-tensor-generation/archive-notes.md): short independent integer relations versus full saturated lattice is exactly the distinction between the rational nullspace test and arithmetic witness integrality. Here Bezout settles saturation of the one-dimensional nullspace. Can higher residual dimension be bounded by a literal parallelepiped of small error vectors?
- [Numerology 14: unequal complete wings and Smith depth](https://github.com/eliottcassidy2000/math/blob/98776aab2115a1cf4e724c10fe5f17d0bbbd4e59/05-knowledge/results/euler_unequal_complete_wings_unbounded_smith_depth_20261212.md): all wings meet in one marked anchor yet have many depths. For AP's, the one determinant labels the surviving interval; the integer 14 is the aperture here, not a valuation. Can independent affine witness dimensions produce a corresponding rank/width separation?
- [Translations dual hyperplane registers](https://github.com/eliottcassidy2000/math/commit/17375d56c50f9501b06fc29b6ae8ad20a6cd24e2): identify a shared kernel before collapsing observations; here short-relation rank misses the (13,14,15) convex boundary, just as a formal projection may miss a specific actual mode.
- Peer [indivisible site-cost jet ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/465e4a33ffb27f18a3f9f3c44dc9415b737704e2): the exact partition constraint can be stronger than half-distance. Likewise the integer determinant z is an indivisible constraint, stronger than the continuous error sum. A natural next test is arbitrary six-label subsets of a 13-speed AP: classify their short-relation rank and the first nonzero determinant cost without assuming evenly spaced labels. No unrestricted LRC or Erdős151 proof.
