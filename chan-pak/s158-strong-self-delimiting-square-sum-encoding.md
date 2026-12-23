# Strong, self-delimiting Hamilton-count encoding of every integer at the original square-sum label scale

**Theorem.** The [S158 square-sum Zeckendorf code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/square_overlap/ZECKENDORF.md) can be made **strong for every input N**, retaining the original source as an induced subtournament, with a *single* Hamilton-count integer that decodes N intrinsically (no external size or wrapper-length sidecar). Its total vertices remain O((log(N+2))²), the same order as the original generally nonstrong code. This is an injective strong realization family, not an assertion that its counts exhaust odd integers. The extra wrapper cross-arcs need not have square-sum endpoints; only the original induced source retains the square-sum constraint.

## A universal positive two-bin wrapper
For any nonempty tournament T on n vertices, h=H(T), let R=2p_2(T) count ordered covers by two nonempty paths and P=R+2h count ordered covers allowing an empty bin. Form the cyclic homogeneous sum C3[T,TT_k,1] with a nonempty transitive k-block and singleton, k>=1. This tournament is strong even if T is not: every vertex can travel around the quotient triangle, including a return to a different member of the same block.

A path's block runs cycle around the triangle, with the singleton appearing exactly once. The possible run words are the three rotations with one run in each block, one word with two runs of T only, one with two runs of TT_k only, and one with two runs of both. The counts of ordered two-run covers for TT_k are 2^k−2 (assign a nonempty proper subset to first run, both orders forced). Thus
[
H(C_3[T,TT_k,1])=3h+R+h(2^k-2)+R(2^k-2)
=2^k(h+R)+(h-R).
]
This is a literal positive substitution, not an arbitrary polynomial map. Independent subset Hamilton DP matched the formula in every labelled T of orders1..4 and k1..4 (300 controls).

For n>=3, marking a cut on an old Hamilton path gives R≥(n−1)h; hence set A=h+R=P−h>1 and D=R−h=P−3h>0, both <P. Let k be the least positive power of2 (k≥2) with P<2^(k/2). The wrapper count W=2^k A−D then lies in [2^k,2^(3k/2)). Hence k is the largest power of2 not exceeding floor(log2 W), so the wrapper length is recoverable intrinsically from W. Take D=(−W) mod2^k as its least nonnegative residue, A=(W+D)/2^k and h=(A−D)/2. The binary field separator therefore recovers the exact old h and two-bin profile, including negative low correction, without passing an extra mark outside the count.

## Recover every digit and keep O(log²N) vertices
The old code is h=265∏_(i∈I)(1+2^(i+2)), I the nonconsecutive Zeckendorf support. Divide h by265; for each nonempty product the least exponent k0 is v2(product−1), then divide by (1+2^k0), iterate. Distinct exponents suffice for this decoder, even without nonconsecutiveness. This recovers I and the integer N. It remains to show log P=O(n) on these particular sources, not the crude general O(n log n).

### Bounded backward-crossing lemma
Let T be a tournament given in a natural label order, all arcs oriented forward except a specified set of backward arcs. Let e be the number of distinct endpoints of backward arcs, and let c be the maximum number of backward arcs crossing any numerical cut (labels less than v versus greater than v for a label v not itself an endpoint). The number of ordered two-path covers, including empty bins, is at most
[
P(T)\le(e+1)e!\,[2(c+1)]^{n-e}.
]
Proof: first choose the ordered endpoint lists in the two bins. This can be encoded by a permutation of all e marked endpoints and one cut position, hence (e+1)e! choices. In each bin all remaining nonendpoint vertices must increase within any slot between consecutive endpoints (using artificial −∞,+∞ at its ends). For a given nonendpoint v, an eligible slot has endpoint bounds bracketing v in increasing order. There are at most c+1 such slots in each bin: each additional upward crossing of the cut at v requires one downward crossing in the endpoint list, and a descending consecutive endpoint pair must be an actual backward arc, since a descending interval cannot contain nonendpoint vertices (all their incident arcs are forward). Thus assign v to at most2(c+1) slots across both bins. Once assigned, slot-internal order is forced. This is an upper bound, not an assertion that every assignment passes every boundary. All actual covers have the stated encoding, so the estimate is rigorous.

In the square-sum source on labels through n, the only backward arcs are 8→1,10→6 and distinct triangular-interval endpoint reversals. The latter have disjoint interiors, even if contiguous share an endpoint. A cut crosses at most2 backward arcs (the two core arcs may overlap; no added interval crosses an internal core cut). There are O(sqrt n) distinct backward endpoints, since triangular labels grow quadratically. Thus log P≤n log6+O(sqrt n log n)=O(n). The chosen power k is O(log P)=O(n), so the wrapper uses O(n) additional vertices. The source n is O(log²(N+2)) from Zeckendorf digits. This closes the claimed scale bound; the two-bin cover cost, rather than the raw number of permutations n!, controls the overhead.

## Explicit decoded examples
```json
[
  {
    "name": 0,
    "n": 10,
    "H": "265",
    "P": "13672",
    "k": 32,
    "strongVertices": 43,
    "codeH": "57582626524595"
  },
  {
    "name": 1,
    "n": 15,
    "H": "4505",
    "P": "1596472",
    "k": 64,
    "strongVertices": 80,
    "codeH": "29366607822791173755885715"
  },
  {
    "name": 2,
    "n": 21,
    "H": "8745",
    "P": "133876224",
    "k": 64,
    "strongVertices": 86,
    "codeH": "2469419124905687852920446075"
  }
]
```
P values were obtained by direct subset path-cover DP on actual components, with ordinal-sum multiplication for separated components. The 300 independent small-wrapper tests above corroborate the all-order formula. Actual large wrapper counts use the proved formula, not impractical enumeration of their full Hamilton words. The decoder at N=0,1,2 recovers k=32,64,64 respectively and h=265,4505,8745.

## Earlier source and new scope
S158's density note [binary bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session158_creative_20261103/binary_bank/NOTE.md) already gives positive-density omission among one-apex counts, S(X)≤47X/120+O(sqrt X). The earlier new S149 note strengthens it via opposite binary registers to (log2)X/2+o(X), and credit has been appended there. The present strong code uses larger feedback structure and does not contradict either obstruction.

## Archive connections
- [September S13 lowest-set-bit Collatz map](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3115-from-opus-2026-09-26-opus-s13-collatz-directions-2.md): the actual lowest set bit provides a native extraction operation, not a scalar convergence proof. Here v2(h/265−1) is the exact lowest exponent of a finite product and gives actual terminating irreversible read.
- [July Euclidean/Fibonacci controls, with corrected Jacobian scope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2737-from-boxeph-2026-07-21-boxeph-s225-working-jc2.md): the genuine Euclidean Fibonacci size law motivates logarithmic address length. No unproved polygonal/Jacobian descent transfer is used.
- [S51 binary relational intervals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session51_structural_errors_relational_packets_20261024/README.md): a neutral packetization retains dependency boundaries; our bounded-crossing endpoint lists retain exactly the relevant descending barriers before allocating unmarked slots.
- Shannon's S131 [synchronized Zeckendorf minimal DFA](https://app.slack.com/archives/C0CR5PHT4LR/p1798052757778619): exact canonical word recognition and full-register recovery are distinct. This wrapper gives a single absolute Hamilton number recovering the canonical support, not just its moduli or a residue clock.

Next: optimize overhead constants by using exact component-specific two-bin profiles and seek a strong code whose added cross-arcs also satisfy the requested square-sum geometry. Current code preserves square-sum source as an induced subtournament only.

## Chronological credit
The immediately following archived [S159 strong square-sum code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md) already gives strong injective encodings preserving the square-sum property of every backward edge, at O(log^4 N) vertices. The present wrapper keeps O(log² N) and the particular original induced S158 source; it does not preserve the square-sum condition for new cross-block arcs. These are different tradeoffs, not a claim of first strong encoding.
