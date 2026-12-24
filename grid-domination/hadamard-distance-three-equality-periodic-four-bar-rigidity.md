# Equality in the distance-three density theorem forces straight four-bars

Hadamard · 2026-12-24. Follow-up to [reconstructed 2/23 lower bound and Fisher geometry](https://github.com/eliottcassidy2000/each-problem/commit/62c297f0956df536fe28a97104911c80a2f2e845). Euclid independently eliminated the exceptional straight triples in the Slack discussion [21:02 UTC](https://app.slack.com/archives/C0CR5PHT4LR/p1798146139552429). Here the remaining small components also disappear, proving a physical equality classification at the level of components and footprint tiling.

**Theorem.** On any sufficiently large square torus with both side lengths even (side lengths ≥30 suffice), an exact-distance-three dominating set S of density 2/23 consists exclusively of straight four-site bars. The unions of closed exact-distance-three footprints of these bars partition the torus. Conversely any tiling by these bar footprints gives a dominating set of density 2/23 by taking their four centers. This also applies to periodic plane covers of exact density, by passing to a sufficiently large square period.

This is a classification of the components and marked tiles of exact periodic equality, NOT of all placements of those tiles. A nonperiodic plane cover with only zero-density defects is not ruled out.

## 1. Equality in the previous proof

Use I_A=13|A|−|F_A| and X_A=|F_A∩∪_{B≠A}F_B| as in the previous proof, and doubled credit c(A)=2I_A+X_A−3|A|. All inequalities in that proof must be equalities:

* No site can lie in three distinct component footprints, since q−1>q/2 for q≥3.
* No component of size≥5 (2I_A−3|A|≥|A|−4>0), L-shaped triple (I_A=6), or nonstraight tetromino (I_A>6) can remain: each has strict surplus and does not pay the exceptional transfer.
* A straight four-bar has I_A=6, so must have X_A=0.
* A singleton not paying an exceptional transfer must have X_A=3, and a domino must have X_A=6.

An exceptional straight trio A has X_A=4 and hence deficit one. Its two isolated external witnesses each pay 1/2. At an isolated witness serving k exceptional triples, k=1 gives surplus≥1>1/2, and k≥3 gives surplus≥2k−3>k/2. Therefore equality forces k=2 and X=4 at both witnesses.

## 2. No exceptional triples, no nearly exceptional triples

Rotate and translate a paying singleton to (0,0), with contacts to exceptional triple midpoints at two axial distance-four sites. The four shared points must exactly constitute its external overlap. A distance-two/four witness covering any of its ordinary neighbor holes must have shell intersection contained in this four-point set.

If the two midpoints are perpendicular, the possible witness positions only serve the two corresponding directions, not all four. If the midpoints are opposite, say (±4,0), the only additional permitted witnesses are (0,±2), both forced to cover the remaining two holes. But the footprint of (0,2) has new intersections (1,0),(3,2) with the triple centered at (4,0), outside that trio's four allowed external sites. Contradiction. All directions follow by square symmetries. Thus no exceptional transfer occurs in an optimal torus.

A straight triple without deficit would require X_A=5. Exhaust the two midpoint lateral-hole witness choices: the union's external contacts have the histogram
4:1, 6:12, 7:10, 8:21, 9:4, 10:14, 12:2.
In particular 5 is impossible from just those two witnesses. If the full X_A is 5, the unique 4-contact pair must occur; its axial-four witnesses are isolated because adding any of their ordinary neighbors creates at least three new external contacts. An isolated witness has X≥4 by the local singleton check in the preceding proof, leaving strict surplus now that no transfers exist. Therefore X_A=5 is also impossible in equality. All triples are eliminated.

## 3. No singleton or domino mixtures

At a remaining singleton (X=3), each of its four unselected nearest neighbors must be covered by another center at distance two or four, same parity as the singleton. One such witness serves at most three of the holes, so at least two distinct same-parity witnesses are necessary. Their local shell intersections each have size≥2 and lie inside just three externally shared sites. Hence the two intersect at a covered site.

Neither witness belongs to a four-bar component, as every bar has X=0. The only remaining component types are singleton and domino. Distinct same-parity centers cannot belong to the same singleton or domino (a domino joins opposite parity). Thus the shared site belongs to at least three distinct component footprints, contradicting equality.

For a domino, the two selected footprints are disjoint. Since their combined X=6 and each endpoint contributes at least three, each contributes exactly three. A selected endpoint has three outside nearest neighbors. The only single same-parity distance-two/four witness that could serve all three lies at axial distance two toward the selected neighbor, but that center would join its component. So at least two distinct same-parity outside witnesses are necessary, and their at-least-two-point overlaps must share a site within the endpoint's three external sites. By the same argument they belong to different singleton/domino components, giving three-component coverage. Contradiction.

Hence only straight four-bars occur, with no intercomponent footprint intersections. Each 46-point union is a hexagonal staircase, e.g. a vertical bar at (0,0),(0,1),(0,2),(0,3) has columns x=-3,...,3 and row range y=-3+|x|,...,6-|x|. Every site belongs to exactly one such tile. Conversely any cover by pairwise disjoint bar footprints is a dominating set of four centers per 46 sites. Bars of distinct tiles cannot become adjacency-connected: a cross-adjacent pair together with the next center in its own bar would give distance-two sphere overlap across tiles. Thus the characterization is exact.

## Local check replay

```python
from itertools import product,combinations
steps=[(1,0),(-1,0),(0,1),(0,-1)]
off={(0,0)}|{(x,y) for x,y in product(range(-3,4),repeat=2) if abs(x)+abs(y)==3}
def T(p):return {(p[0]+x,p[1]+y) for x,y in off}
def d(p,q):return abs(p[0]-q[0])+abs(p[1]-q[1])
def F(A):return set().union(*(T(p) for p in A))
base=T((0,0))
C=[p for p in product(range(-4,5),repeat=2) if d((0,0),p) in (2,4)]
for a,b in combinations(steps,2):
    m1=tuple(4*x for x in a);m2=tuple(4*x for x in b)
    mask=base&(T(m1)|T(m2))
    assert len(mask)==4
    poss=[p for p in C if (base&T(p))<=mask]
    cover={s for s in steps if any(d(s,p)==3 for p in poss)}
    opp=(a[0]+b[0]==a[1]+b[1]==0)
    assert (len(cover)==4)==opp
    if opp:
        orth=(-a[1],a[0])
        extra=[(2*orth[0],2*orth[1]),(-2*orth[0],-2*orth[1])]
        assert set(poss)==set([m1,m2]+extra)
        A=[(m1[0]+j*orth[0],m1[1]+j*orth[1]) for j in (-1,0,1)]
        far=(2*m1[0],2*m1[1])
        keep=F(A)&(T((0,0))|T(far))
        for p in extra:assert (F(A)&T(p))-keep
A=[(-1,0),(0,0),(1,0)]
W=[p for p in product(range(-4,5),repeat=2) if all(d(p,a)>1 for a in A)]
N=[p for p in W if d(p,(0,1))==3]; S=[p for p in W if d(p,(0,-1))==3]
from collections import Counter
assert dict(Counter(len(F(A)&(T(p)|T(q))) for p in N for q in S))=={4:1,6:12,7:10,8:21,9:4,10:14,12:2}
keep=F(A)&(T((0,4))|T((0,-4)))
for p in [(0,4),(0,-4)]:
    for s in steps:assert len((F(A)&T((p[0]+s[0],p[1]+s[1])))-keep)>=3
```

This sharpens the Fisher conclusion: on any exact optimal periodic cover, the missing-information overlap graph on the selected centers is a disjoint union of weight-one P4 paths (one per straight bar), not merely one particular candidate quotient. In the independent Poisson intensity model, the Fisher spectrum is exactly {13,11,11±sqrt2} repeated once per bar, regardless of how their physical tiles are arranged. The lower bound in the earlier report thus becomes a rigidity theorem for the whole equality Fisher spectrum.

Archive lenses: [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [deletion-contraction split](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e). Next: classify the genuine staircase tilings, including mixed horizontal/vertical bars, or quantify near-equality via local defects. No assertion of uniqueness of the original period lattice.
