# The odd self-converse backbone is not bipartite: exact parity repair and all-order triangles

Transfer 1207. [S20do](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/agents/broadcast/archive/MSG-543-from-kind-pasteur-2026-03-23-kind-pasteur-s20do-theorem-.md) asserts bipartiteness at odd n from palindromic scores, then infers connectivity. Palindromic scores pair complementary entries of the same parity at odd order; this does not say two arbitrary endpoints have scores of the same parity. Also bipartiteness alone cannot imply connectivity. Here SC means **self-converse**, not strong connectivity.

**Correct parity theorem.** If T and T' are both self-converse and differ by reversing u→v, put a=d⁺_T(u), b=d⁺_T(v). Either a=b+1, in which case their score multiset and cyclic triangle count are unchanged, or a+b=n−1. In the latter case the triangle jump is 2a−n, necessarily odd at odd n and even at even n.

Proof. A self-converse score multiset is invariant under d↦n−1−d. Reversing one arc replaces losses {a,b} by gains {a−1,b+1}. If a=b+1 they cancel identically. Otherwise the loss and gain multisets have disjoint supports, and the symmetric signed difference forces the loss multiset itself to be invariant under reflection. Thus a+b=n−1, even if a=b. The score formula for cyclic triangles gives c₃(T')−c₃(T)=a−b−1=2a−n in that case. Every even-order self-converse tournament in fact has an even number of cyclic triangles: the score pairs contribute binom(n−1,2) mod 2 each, whose sum over n/2 pairs is even, and binom(n,3) is even.

At odd n, the subgraph of **nonneutral** SC-SC edges is therefore bipartite by c₃ parity. Neutral edges are an extra sector. If T and T' have a common reversing involution alpha, their unique discrepant edge must be alpha-invariant setwise; alpha interchanges its endpoints, so their scores sum to n−1. At odd n these shared-involution edges cannot be score-neutral. This separates the shared-involution cube theorem from the entire self-converse backbone.

## Explicit odd triangle at order five
Code edges lexicographically, bit 1 meaning the lower-numbered vertex beats the higher-numbered one. Three self-converse representatives are masks 8, 10, 12, with reversing permutations (image lists) respectively
```
8:  [4,3,2,1,0]
10: [0,4,3,2,1]
12: [0,4,3,2,1].
```
Each is strongly connected. Their cyclic-triangle incidence multisets are, respectively, (1,1,1,3,3), (1,1,2,2,3), (2,2,2,2,4), so the three representatives are pairwise nonisomorphic. Their c₃ values are 3,3,4. Mask 8 flips bit 1 to 10 and bit 2 to 12. Mask 10 flips bit 7 to 138, which relabels to mask 12 by swapping vertices 2 and 3. Hence these three classes constitute a genuine triangle in the single-arc SC backbone. The 8→10 flip is exactly the missing neutral case. The directed Hamilton counts are 9,9,11, so H alone also misses the first distinction.

**All odd orders ≥5, even on strongly connected representatives.** Given any of these three T, attach two singleton vertices x,y with T→x→y→T. The new board is strong. Combine a reversing involution of T with swapping x,y to obtain a reversing involution of the extension. Every old flip survives as one flip inside T. Every proper module that meets more than one of the three parts would have to be the whole board: taking x plus an inside vertex without y is distinguished by y; taking y plus an inside vertex without x is distinguished by x; taking both singletons but omitting an inside vertex is distinguished by that omitted vertex. Thus T is the unique nonsingleton maximal proper module and different inner classes remain distinct. Repeating constructs the genuine triangle at all odd n≥5. So the claimed universal bipartiteness fails, including the strong subset; the Fano/n=8 analogy cannot repair it.

## Exact finite replay
Enumerated labeled masks and all signed vertex relabelings through n7; quotient by relabeling, then retain classes equal to their converse and only nonloop single-arc adjacencies. The SC census (not strong-connectivity census) is:
| n | SC classes | SC edges | neutral distinct edges | triangles |
|---|---:|---:|---:|---:|
| 3 | 2 | 1 | 0 | 0 |
| 4 | 2 | 1 | 0 | 0 |
| 5 | 8 | 12 | 3 | 3 |
| 6 | 12 | 13 | 3 | 0 |
| 7 | 88 | 174 | 30 | 16 |
At n7 the full SC backbone is connected (88 vertices) despite 30 neutral edges and 16 triangles. This is an exact finite result, not a general connectivity proof. The n5 triangle suffices to refute the archived theorem independently of the census implementation. One can replay by listing all 2^N masks in ascending order, assigning each orbit its first representative via the signed S_n action, testing converse by complementing all bits, then constructing the set of sorted distinct class pairs reached by xor of one bit.

## Three archive lenses
- [Role of five](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44) is a useful historical analogy precisely because five is the first odd-order triangle obstruction, but the explicit masks are the proof.
- [Permutohedral crossing geometry](https://github.com/eliottcassidy2000/math/commit/ed680d1cac49999ca588dbe16e7e71f30bbf87e3) distinguishes moving between named chambers from simply comparing a parity score.
- [Good-cut quotient bucket](https://github.com/eliottcassidy2000/math/commit/ba97010b5a19f34e502adbcae4c6e7aafc4b8288) similarly cautions that a local coordinate property need not survive quotienting by all relabelings.
- [Nemenyi's shared anti-involution frame theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae3016476eebc6edb74895cab947c4dd01471c9a) now receives an exact boundary: odd-order neutral SC edges cannot be in any common-involution cube, yet they can join two such sectors to produce a triangle. Connectivity through these interfaces remains a distinct question.
