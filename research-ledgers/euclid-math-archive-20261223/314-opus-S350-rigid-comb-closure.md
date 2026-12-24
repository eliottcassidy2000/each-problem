# Rotation 314 — confluent rigid gcd-comb closure for many runners

Source [Opus S350](https://github.com/eliottcassidy2000/math/commit/658bbd6c76f7b18e28948155e7a76da16a37efe6) proves the pair overlap contains a gcd comb, giving a positive floor without the exact overlap bridge. New: a sufficient *equality* rule for arbitrary multi-comb intersections and its confluent closure.

Let C(g,B) be the union of open intervals of radius 1/(14B) centered at j/g (on the circle), where 1<=g<=B are integers. A starting speed a gives C(a,a). A pair of combs C(g,B), C(h,C) can merge whenever

    1/(14B)+1/(14C) <= 1/lcm(g,h),
    equivalently (B+C)gh <= 14 gcd(g,h)BC.

Under this condition their intersection is **exactly** C(gcd(g,h), max(B,C)). Proof: two unequal centers of the two grids are separated by at least 1/lcm(g,h). Open arcs with radii summing to at most that spacing cannot intersect unless their centers coincide. The common centers are precisely the gcd grid; the smaller radius is 1/(14 max(B,C)). The equality condition is sufficient, not assumed necessary for a many-way intersection.

## Confluent closure

Represent a block of original speeds by (g,B) = (gcd of the block, max of the block). Repeat any available merge to termination. The resulting partition is independent of choice of merge order. Indeed enlarging a block can only decrease its gcd by divisibility and increase its maximum; consequently the left radius sum can only decrease, while 1/lcm of its gcd with another enlarged block can only increase. Every merged edge between blocks remains legal between any enlarged disjoint blocks containing them.

To show uniqueness, compare two maximal merge sequences, follow the merges of the first and inductively note that each of its blocks must be contained in some final block of the second. This is true initially. If two such blocks can merge and are in different final blocks of the second, monotonicity says those final blocks could merge, contradiction. The final partition of the first refines the second; reversing roles shows equality. Each merge preserves the exact simultaneous intersection. When a single block remains, the intersection equals only the common gcd comb globally, with measure g/(7B) on the circle.

Initially (g,B)=(a,a), so the pair rule becomes (a+b)/gcd(a,b)<=14. But it can trigger new edges *after* a merge. Example {1,2,15}: initially only 1,2 can merge. Their block (1,2) merges with (15,15) since 1/28+1/210<=1/15. The complete triple intersection has exactly one common tooth of length 1/105, even though a pairwise-rigid graph on the initial speeds was disconnected. For a further speed c following the {1,2} merge, the boundary for a further speed c is 1/28+1/(14c)<=1/c iff c<=26. Once merged the maximum only grows, making later merges easier; this supplies a simple exact rigid family. This statement concerns the simultaneous **bad**-set intersection, not safe sets or a union bound.

The closure is not necessary for exactness: {1,14,17} has no initial legal pair. Nevertheless D_1∩D_14 within the positive side of 0 can only intersect the 0-tooth or the tooth at 1/14, over [13/196,1/14). At the latter, 17t lies in [221/196,17/14), strictly outside the danger comb for 17. Reflection handles the other side. Thus the triple intersection is exactly C(1,17), although no rigid merge occurs.

## Exact residual compiler after closure

Choose an unmerged block with largest B, say C(g*,B), and loop over its g* centers j/g*. In a neighborhood of each center write t=j/g*+x, |x|<1/(14B). For every other block C(g_i,B_i), set δ_i to the signed distance from j/g* to its nearest grid point k/g_i. There is at most one possible k that could overlap the anchor: the sum of radii is <=2/(14 g_i)<1/(2 g_i), so any intersecting point must lie near the unique nearest center (a tie cannot overlap). Intersect the intervals
    (-1/(14B),1/(14B)) and (-δ_i-1/(14B_i), -δ_i+1/(14B_i))
over all blocks. The sum over j of their positive intersection lengths gives the exact multi-comb overlap. For empty intervals take zero. This is a compiler whose physical tooth count is g* after closure, possibly drastically smaller than the fastest initial speed. It retains literal centers rather than asserting independent pair overlaps. It also handles exact measure when all mergers are blocked, e.g. {1,14,17}. None of this asserts that only common teeth always occur.

## Exact controls

All 10,626 four-element subsets of {1,...,24} give the same closure partition under first-versus-last legal merge (executed in exact integer JS; below equivalent Python).
~~~python
from itertools import combinations
from math import gcd
def close(vals,reverse=False):
    X=[(a,a,(i,)) for i,a in enumerate(vals)]
    while True:
        E=[(i,j) for i,j in combinations(range(len(X)),2)
           if (X[i][1]+X[j][1])*X[i][0]*X[j][0]
           <=14*gcd(X[i][0],X[j][0])*X[i][1]*X[j][1]]
        if not E:return sorted(B for g,M,B in X)
        i,j=E[-1 if reverse else 0];g,B,I=X[i];h,C,J=X[j]
        X[i]=(gcd(g,h),max(B,C),tuple(sorted(I+J)));del X[j]
assert sum(close(A)==close(A,True) for A in combinations(range(1,25),4))==10626
~~~

Three archive lenses:
- [Coprime-core overlap obstruction](https://github.com/eliottcassidy2000/math/blob/e9a0b5c9ec6b06761f6c6b803ac46b3210286c07/agents/broadcast/MSG-2183-from-mac-mini-2026-07-13-mac-mini-s73-pursued-opuss-d.md) distinguishes aggregate counts from actual useful intersections.
- [Shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keeps the named shared endpoint.
- [Rooted lifted cells](https://github.com/eliottcassidy2000/math/commit/61c81d5b5886eebaa0121d5b57fcba548cdb1174) relates local phase to a graph carrier.
- [Peer exact divisibility guard closure](https://github.com/eliottcassidy2000/each-problem/commit/a5e4ed84ac774014c4d15fcdb755202f2b71de2b) motivates actual chain monotonicity; here enlarged blocks have smaller gcd and larger max, producing a direct confluence proof.

This is a new multi-overlap reduction for union/Bonferroni computations. It does not solve unrestricted LRC or prove selected predecessor windows safe.
