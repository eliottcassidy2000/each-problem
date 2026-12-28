# Transfer 1247: exact components of the genuinely marked extreme-pair wiring fiber

Source [Opus March 23 S200](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80) treats the score-max/score-min two-deletion relation as overlapping fibers. Its observed induced unlabelled fiber graph is not the graph of physical boundary flips retaining the same marks. We classify the latter at every order.

Fix any labelled core on n-2 vertices and add named source-role p and sink-role q (n>=3). A wiring of the 2n-3 boundary arcs is valid if d(p)=maximum score and d(q)=minimum score, allowing ties. Edges are single boundary flips that retain both constraints. The canonical wiring has literal source p and sink q.

**Theorem.** The graph is one connected component containing the canonical wiring plus isolated vertices. Every nonisolated wiring reaches the canonical one by a shortest Hamming path correcting only noncanonical arcs. The precise deadlock criterion is:
1. p->q;
2. A={v in core:v->p} and B={w in core:q->w} are both nonempty;
3. every v in A has d(v)=d(q) and every w in B has d(w)=d(p).

Proof. If q->p, correcting it increases the maximum and decreases the minimum, so is always valid. Once p->q, a correction at v in A increases d(p), decreases d(v), and leaves d(q) unchanged. It is valid iff d(v)>d(q). A correction in B is valid iff d(w)<d(p). If A or B is empty, every correction in the nonempty set is legal: when A is empty p has degree n-1, and each B vertex loses to p and q; when B is empty q has degree zero and each A vertex beats p and q. Thus if no correction remains and wiring is noncanonical, conditions 1–3 hold. Conversely at such a deadlock, every worsening flip at p reduces its degree below that of some B vertex (that vertex is unchanged or gains); every worsening flip at q raises its degree above that of some A vertex. Flipping p->q itself also violates the extrema. All correcting flips are blocked by condition 3, so the wiring has no neighbor whatsoever. Greedy corrections strictly decrease marked Hamming distance. A nondeadlocked starting vertex cannot enter an isolated vertex along a graph edge. It therefore reaches canonical in precisely Hamming distance steps. No result about unmarked graph adjacency follows from merely dropping the marks.

## Exact deadlock count from core scores

Write a=|A|, b=|B|. At p->q, d(p)=n-1-a, d(q)=b, and each core degree is d_core(v)+1+1_A(v)−1_B(v).

For **nonregular** deadlocks, A and B are disjoint (otherwise a shared vertex must have both extreme scores). Given positive a,b with b<n-1-a, there is exactly one such wiring iff the core has a vertices of degree b−2, b vertices of degree n−1−a, and all other degrees in [b−1,n−2−a]. Indeed the first two degree groups are necessarily A and B, respectively. Thus a score histogram counts every such deadlock by summing these tests over a,b.

A concrete n=8 deadlock has core two directed triangles A,B with all B->A, p->q, A->p, p->B, q->B, A->q. Then scores on A,q are 3 and on B,p are 4. It remains isolated without requiring every score equal.

For **regular** deadlocks n=2k+1. Here a=b=k; the core must have degrees only k−2,k−1,k. Let l be the number with degree k−2 (also the number with degree k by the core total score). The low vertices are forced into A only, the high into B only, and every middle vertex is in both or neither. Hence exactly binom(2k−1−2l,k−l) regular deadlocks (zero if the score restriction fails). A regular core gives binom(2k−1,k). This is exponentially many physical isolated vertices even before comparing the induced unlabelled graph.

## Replay

Enumerated all labelled cores and all 2^(2n−3) wirings at n=3..6. Valid wirings by n: 3,14,130,2912; isolated noncanonical wirings: 1,0,12,0. All 3,059 valid cases satisfy the theorem (check existence of a decreasing adjacent correction or zero degree). All regular deadlocks agree with the score formula. The explicit nonregular order-8 example supplies a larger exact witness. This verifies the physical fiber, not the unlabelled fiber census S200.

## Structural sources
- [Apex arc as separate source-sink boundary contact](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/the-apex-arc-source-sink-closes-the-polygon-and-is-the-lrc-gap-s530.md): the apex flip is precisely the first safe move when reversed here.
- [Two staircase models](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/07-reflections/two-models-staircase-recursion.md): fixed marks and the unlabelled orbit space are different carriers.
- [Orphan-preserving insertion response](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session25_spectrum_wiring_20261021/session25-spectrum/PROOF.md): a literal wiring contains information invisible to its scalar Hamilton count.

Next: quotient these explicit isolated charts by change of extreme marks. This would explain when apparent overlap of unlabelled fibers actually restores adjacency.
