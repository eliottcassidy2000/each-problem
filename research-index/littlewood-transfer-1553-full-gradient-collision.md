# A sharp six-site collision of named projection gradients, with strong extensions

Source: [kind-pasteur May29 S3, HYP-1762](https://github.com/eliottcassidy2000/math/commit/3ac3e2a1078ad414d7623b2b7005b2422c084049) asks whether the two-quotient defect is explained by H/score-gradient magnitude. The following shows a stronger impossibility: even the **entire initial pair of quotient classes, final tournament class, and both named score and named Eulerian-graph degree vectors** cannot determine whether the even-graph class changed under a known single tile flip. The minimal order under this much stronger matching requirement is six, and there are strongly connected examples at every larger order.

## Exact founder

Use the descending Hamilton spine 5->4->...->0 and the archival tile ordering (lo increasing, hi decreasing) with one meaning lo->hi. Compare two trajectories 666->670 and 681->685. Both reverse precisely tile (0,3), bit mask 4. Every displayed row is an outgoing neighbor bitmask for a tournament, or a symmetric adjacency row mask for an even graph; vertex labels are 0..5.

| chart | tournament rows | even graph rows |
|---:|---|---|
| 666 | 20,33,34,39,14,17 | 20,36,43,36,33,30 |
| 670 | 28,33,34,38,14,17 | 30,33,33,33,33,30 |
| 681 | 36,17,34,39,13,18 | 36,20,43,36,34,29 |
| 685 | 44,17,34,38,13,18 | 46,17,33,33,34,29 |

Both trajectories have H=33->41, and the identical named tournament score vectors
  (2,2,2,4,3,2) -> (3,2,2,3,3,2).
Even-graph named degrees also agree exactly:
  (2,2,4,2,2,4) -> (4,2,2,2,2,4).

Ordinary tournament isomorphisms from the first trajectory to the second are, at source and target respectively,
  (1,2,0,3,4,5), (4,5,2,3,0,1),
where tuple entries are images of the old labeled sites. No converse is required. The source E graphs are isomorphic via (1,0,2,3,4,5). The second trajectory's source and target E graphs are isomorphic via (2,1,0,3,4,5). The first trajectory changes E: its source has two undirected triangles and its target zero, despite their same ordinary degree multiset. The second retains two triangles. All four T boards are strongly connected, as can be checked by directed reachability.

Thus even the source's two quotient classes, target's tournament class, the physical flip, the signed named score gradient, the full label-by-label E degree gradient, and the exact initial and final H values do not determine whether E is silent. The distinct target E classes are not a difference of degree or edge-count summaries.

## Strong extension at every n>=6

One may pad the founder by adding universal sources at the high end of the descending spine; their chord bits are zero, their E sites isolated, and H values remain 33 and 41. This already transfers every named register but loses strong connectivity. There is also a stronger extension retaining strong connectivity, with exact H growth.

For t=n−6>=1, add a transitive chain C of t higher labels (descending arcs), with every new vertex beating old sites 0,1,2,4,5 and losing to 3. Thus the only new nonzero chart bits are chords (3,j) for j>=6. All old T isomorphisms above fix site 3, so extend by fixing each new vertex. Every old strong board remains strong because the chain has both a path to and a path from the old board. Every named tournament score vector remains equal across the two trajectories at each endpoint.

The extra fundamental-cycle correction is identical in every E chart. On old sites it toggles edges 3-4 and 4-5 exactly when t is odd, and touches no other old edges. The source E isomorphism and the second trajectory E isomorphism both fix 3,4,5 and hence preserve the entire added correction. The two corrected old edges have identical statuses across the trajectories at each endpoint, so E named degrees remain equal. New edges touch the old set only at 3 and possibly 5, whose mutual edge is present in all four original graphs. Every triangle involving a new site therefore has identical status across the four graphs. Among old vertices alone the first trajectory's triangle difference is 2->0 for t even (no correction on old edges), 2->1 for t odd (toggle the two named edges, verified directly from the four old row masks). Hence its E classes are still distinct, while the second pair remains isomorphic.

### Exact H growth

Any spanning directed path uses either one or two runs of the new transitive chain. Any entry from an old site is from site 3, which can occur at most once in a simple path. Therefore a two-run path must start in the new chain and reenter it after 3. A fixed one-run skeleton is realized once, and a fixed two-run skeleton is realized by choosing an arbitrary nonempty proper subset of the t new vertices for the first run, the other run receiving the complement; each run's order is forced descending. Consequently for t>=1

  H(t) = C1 + (2^t−2) C2.

At t=1,2 exact Hamilton subset DP yields source counts 57,99 and target counts 89,173. So the common source and target heights are

  H_source(t)=15+21·2^t,  H_target(t)=5+42·2^t  (t>=1).

Their difference is positive at every t, so the merged tournament class changes on each trajectory. This is a strong growing family of exact two-quotient projection collisions, with actual score and H gradients still matching.

## Minimality and finite replay

Through n=5 we enumerated every fixed-spine chart, all single-tile moves, and bucketed the moves by the tile, ordered converse-merged source/target T classes, and both *named* score vectors. Only moves with T changing are considered. No bucket contains both E silence and E change, even without checking the E degree vectors or source E class. Both criteria are strictly stronger than merely requiring the same numerical H difference. Thus the six-site example is order-minimal for the stated stronger register. If the named-score constraint is dropped, five already exhibits a collision: chart 33->35 and 36->38 use tile (0,3), same ordered merged T classes and H=9->13, the first E-silent and second E-changing.

Use the exact chart orbit enumeration from [pass1551](https://github.com/eliottcassidy2000/proven-conjectures/commit/ea60239642d1765b90ec7069aad63773cbda8ea8), and the following independent finite check:
```python
for k in range(m):
    seen={}
    for a in range(N):
        b=a^(1<<k)
        if a>b or T[a]==T[b]: continue
        score=lambda x: tuple(sum(row) for row in tournament(x))
        key=(T[a],T[b],score(a),score(b))
        val=(E[a]==E[b])
        if key in seen: assert seen[key]==val  # n<=5
        seen[key]=val
```
Exact H and growth constants can be replayed with standard subset DP: initialize D[{v},v]=1, update D[M∪{w},w]+=D[M,v] for each unused w with v->w, and sum over final v. Direct checks on all four charts and their extensions t=0,1,2,3,4 give common source sequence 33,57,99,183,351 and target sequence 41,89,173,341,677. The skeleton argument proves the formula at arbitrary t, rather than extrapolating those samples.

## Scope and archive links

The [preceding parity wall](https://github.com/eliottcassidy2000/proven-conjectures/commit/e6897a7d62f7fd2cf69e8a802c869bec888ee129) predicts that this odd-range tile may be E-silent or E-visible; it does not decide which. Three archive roots: [two-state transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a), [source-padding versus internal structure](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [peer's adjacency/skew cospectral module reversal](https://github.com/eliottcassidy2000/each-problem/commit/410868a6e6ad0e1a52e28c3f2893416c0ad867f9) similarly separates complete numerical invariants from actual orbit geometry. Here the entire T endpoint classes already tie, while the path-based even graph response differs. This does not prove a general reconstruction failure for unrelated graph encodings or settle Chan–Pak.
