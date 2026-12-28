# Transfer 2660 — Four-sector chiral blindness and the exact cross-sheet payload

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45921, S213, the first six-vertex pair-sector size/internal collision. There is a universal regular converse obstruction and a separate exact cross-sector information budget.

For an oriented edge u→v define (a,b,c,d) as counts of common outneighbors, u-only outneighbors, v-only outneighbors, and common inneighbors outside {u,v}. Then a+b=outdeg(u)-1, a+c=outdeg(v), and a+b+c+d=n-2. Consequently
    a-d=outdeg(u)+outdeg(v)-(n-1).
On reversing the whole tournament, compare the reversed named edge v→u in the converse. Its four-sector tuple is (d,b,c,a). Every regular tournament has a=d and c=b+1, so its entire named edge sector-size deck equals the corresponding deck of its converse, **entry by entry**, not just as a histogram. This explains why even a fully named size read has no chiral sensitivity on regular boards. It does not assert equality of the internal sector tournaments. Degree sum n-1 is the exact condition for local tuple equality, even in irregular boards.

Hadamard's [order-21 chiral vertex-transitive founder](https://app.slack.com/archives/C0CR5PHT4LR/p1798444196885849) gives an infinite genuine collision family for this size deck: inflate every vertex by the same regular odd-order tournament of size t. The result is regular. Within a fiber, any two vertices differ on fewer than t outside-pair orientation entries; between distinct fibers the base equal scores force at least one third base vertex whose comparison differs, contributing t disagreements. Thus fibers are intrinsic, and an anti-isomorphism would induce one on the chiral founder. For every odd t the two opposite boards are nonisomorphic but have identical corresponding sector counts. This is a family-level extension of the archived six-site warning.

## Exact cross-sheet capacity for one fixed ordered pair

Fix the ordered pair, its internal edge, four sector sizes s_1,...,s_4, and internal sector tournaments which are all transitive. Each sector then has unique intrinsic internal order and trivial automorphism group. Any choice of cross-sector arc directions gives a tournament with the same marked pair-sector data; an isomorphism fixing the ordered pair must preserve sectors and their internal orders, hence fixes every vertex. Therefore exactly
    2^{Σ_{i<j} s_i s_j}
distinct rooted-pair isomorphism classes share the same local sizes/internal types. The missing bits are literal physical cross contacts, not a computational artifact. A bank of binary responses must distinguish that many options, requiring at least Σ s_i s_j bits (achieved by reading every cross arc). Balanced sector sizes maximize this capacity: for m=n-2, write m=4q+r, 0<=r<4, then exponent (m²−r(q+1)²−(4−r)q²)/2. At n=6 with one vertex in each sector, exactly 64 possible marked extensions arise from six bits. At n=7 (2,1,1,1), nine bits give512. This gives a precise local appearance of 64 in the tournament tiling program, but not an identification with the unmarked size-5 tiling count.

The source's full deck is an ensemble over every edge, whereas this cross-sheet capacity concerns one marked pair. Do not convert the latter lower bound into an all-edge-deck reconstruction obstruction without a further simultaneous construction.

Fresh archive lenses:
- https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c — Landau score corona: degree constraints explain the equality a=d.
- https://github.com/eliottcassidy2000/math/commit/647611f007302afee359f9ce35f24ebf989c3de8 — Observer-marked source reachability: the ordered marker is part of the object.
- https://github.com/eliottcassidy2000/math/commit/8d692e1ecebea8fc0e87d40cc35e0c9f36f2e278 — Run decomposition versus interval conflict graph: one sector count can hide distinct internal data.
