# S209: simultaneous XOR readout by just two ports, and sharp single-error correction

Sources: [localized cyclic-port decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/cyclic-port-decoder/PROOF.md), [leaf query-spectrum bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/QUERY_SPECTRUM_BRIDGE.md), [odd-cycle collection formula and two-port transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_port_beyond_nine_20261103/algebra/PROOF.md).

**Theorem.** Given a known dominance sum of fixed arbitrary nonempty tournaments and independently reversed cyclic carousels C3 or C5, one fresh two-port experiment modulo4 reads the parity of ANY chosen subset of the reversal bits, not merely one bit. The same statement holds allowing C7,C9,C11,C13 as selected factors. Here C_n on Z/nZ directs i to j when 0<j−i mod n≤(n−1)/2, and the chosen local labels 0,1 are fixed. No claim for larger carousel types without checking their transfer algebra. For full leaf one-port fibres this applies to every hidden triangle bit.

Let the ports x,y satisfy x→y. In each selected block, just local vertex0 points to x and just local vertex1 points to y. All remaining old-to-port incidences are losses (ports dominate); in every unselected block both ports dominate every vertex. Let F_0 be the count for this experiment with all bits zero. For actual reversal vector e,
```
F_e − F_0 = 2 · XOR_(selected j) e_j (mod4).
```
This is one simultaneous two-port experiment, not the product of several localized queries or a many-port construction.

## 1. Reduce to two disjoint monotone paths in the SCC word
The odd-cycle collection formula modulo4 reduces H to 1 plus twice the parity of the number of directed simple odd cycles. Each unknown carousel is a vertex-transitive module, so reversing it preserves H and its one-port H table by the inherited endpoint-balanced module theorem (proof_principles_20261103/continuation, C1–C3); for C3,C5 this also has the elementary reflection proof in S209. Thus the difference of the two-port responses is entirely due to odd cycles containing both x,y. Indeed cycles containing neither port or exactly one port have equal parity by subtracting the corresponding zero/one-port counts modulo4.

Every cycle through both ports has a unique notation x,P,y,Q,x, where P,Q are disjoint old-vertex directed paths, P may be empty (x→y), Q must be nonempty (y→x absent). Within the ordered blocks each path visits blocks monotonically, with at most one segment within each. Internal path vertices may be omitted: we count directed simple cycles, not necessarily Hamiltonian cycles. Total old length must be odd.

## 2. Local transfer and exact all-length invariant
Use R=F2[t]/(t²−1) to track odd/even total length. A path has state 0 not yet started,1 open,2 closed, and the two-path state has index 3p+q. A nonempty segment may transition 0 or1 into 1 or2. If it starts from state0, its first vertex must be beaten by the starting port; if it ends at state2, its last vertex must beat the ending port. An empty segment preserves state. The selected block transfer M_n or R_n (reversed) has 9×9 entries equal to the sum of t^(combined segment length) over each legal pair of disjoint segments. The two path port masks are (1,2) and (2,1). We start with visits in states0 and6 (the latter means P is empty); final state8 means both paths complete. Its t coefficient counts precisely odd cycles through both ports modulo2.

For a block with both port masks zero, no path may close there. Its transfer depends ONLY on whether the block has one vertex or at least two, regardless of arcs. Indeed all induced nonempty tournaments have odd Hamilton counts, so the parity of unconditioned path segments over subset choices is fixed. One occupied segment contributes sum over nonempty subsets t^|S|=(1+t)^n+1 in R, which is t for n=1 and1 for n≥2. Both occupied segments contribute zero: choose disjoint nonempty subsets for two named paths, exchange them freely, preserving total size. This proves the universal fixed-block alphabet Z1,Z.

The [standalone exact verifier](https://github.com/eliottcassidy2000/each-problem/blob/c539e3a8fe90a32b2fda5bb29ebfccb40ccf4ced/chan-pak/archive-S209-two-port-parity-code.js) builds the six selected carousel transfer pairs by independent subset endpoint parity DP and disjoint-subset convolution. The six pairs collapse to exactly three distinct matrix types. No empirical long-word check is used for the conclusion. Pair the actual and baseline row vectors, each with18 binary coordinates. Adjoin the parity E of actual selected reversals and constant bit C=1. Every allowed block acts linearly on these 38 coordinates: multiply actual and baseline by the appropriate matrices, replace E by E+C for an actual selected reversal, otherwise keep E; preserve C. Starting state is (u,u,0,1), with u=e0+e6. Close its F2-span under every allowed block map by exact Gaussian elimination; dimension is15, and every basis vector satisfies the linear equality
```
coefficient_t(actual[8]+baseline[8]) = E.
```
Here is the exact closed-span basis in the replay's packing order (two bits per R coordinate, actual bits0..17, baseline18..35, E36, C37), hexadecimal:
```
2040041001 20cc08330 120cc33b00 fcc03f300 4400
13cc04f30 3dd00f74 ee003b8 4f0c13c30 1100044
2200088 8800 cc003300 40401010 11100444
```
The script independently enumerates the reachable state set before taking any linear combinations: exactly704 states satisfy the same equality and are closed under all block types. These finite arithmetic certificates prove the universal word claim by induction. They apply to arbitrary order and repetitions, and arbitrary nonempty fixed blocks by the preceding zero-mask reduction. For C3/C5 only a smaller reachable bank has the same dimension15. The proof is a finite transfer identity with a symbolic all-length closure, not extrapolation from finite tournament order.

## 3. Optimal fault cost with just two physical ports per query
For r hidden independent bits, allow at most one adversarially wrong binary answer, including adaptive query choice and worst-case depth m. Each input has m+1 different length-m transcripts: truthful, and exactly one lie at each position. These are distinct even for feedback because their first divergence from the truthful transcript is distinct. Unique decoding forces 2^r(m+1)≤2^m. Thus m≥r+t where t is the smallest nonnegative integer with 2^t≥r+t+1. For r≥1 this bound is attained nonadaptively: let m=r+t, take a binary t-by-m parity-check matrix with m distinct nonzero columns including the t basis columns. Rank t, kernel dimension r, minimum distance at least3. Any linear encoder of this kernel expresses each of its m output symbols as one parity of the r inputs, now realized by exactly TWO ports through the theorem. Nearest codeword decoding recovers every input despite one wrong answer. The same argument permits one known erasure with r+1 queries (all bits plus total parity, necessary by deleting one coordinate). No query uses more than two ports; repeated fresh experiments are allowed. r=0 needs zero queries.

For paired-black leaves, r=v3(H). Hence the optimal additional cost with one erroneous answer is r+min{t:2^t≥r+t+1}. This transfers the existing distributional law to a fault-aware bit budget: extra cost log2(r)+O(1) for growing r. It does not eliminate the potentially exponential one-port preprocessing or solve arbitrary tournament reconstruction.

## Crosswalk
- [March16 opus S90bx dual-pair products](https://github.com/eliottcassidy2000/math/commit/cdd7bfc3579cf847905af71cfafd25fd02427e0a): retain the paired record rather than reading individual sides; actual/baseline transfer and simultaneous parity give an exact invariant rather than a numerical duality alone.
- [July1 opus S8 value/existence split in modular bounds](https://github.com/eliottcassidy2000/math/commit/22008dcf7115eb3e31d92e533545d1ea83038aa7): a modular identity is not automatically a physical realization. Here the two-port mask constructs every desired parity physically before using coding theory.
- [July20 mac-mini S135 one-sided-charge telescoping](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac): grading eliminates nonzero charge contributions; t tracks old-length parity, while the monotone SCC direction is the one-sided transport that makes the two-path transfer exact.
- [Euler's odd-cycle atom contraction](https://app.slack.com/archives/C0CR5PHT4LR/p1798069032984219): count cycles with a selected marked sidecar rather than merge indistinguishable packing atoms. Two ports mark both ends and allow any reversal syndrome even when the unmarked count is invariant.

Global Chan–Pak count spectrum, unrestricted two-port reconstruction and all higher-carousel transfer types remain open.
