# S156: sharp feedback-type exponent without the median loss

**Proved all orders; closes an explicitly unresolved stronger inequality in S156.** Let T be a strong tournament on at least three vertices, S any feedback set, and its complement a transitive chain. For any nonempty type class of t chain vertices sharing their entire adjacency pattern to S,
`H(T) ≥ 2^t+1.`
Equality can occur only for the directed triangle with one vertex replaced by a transitive t-block (and is indeed attained there for the indicated t-block type). In particular the earlier factor 1/2 in the exponent is unnecessary even when the type vertices are not an externally homogeneous module.

This strengthens the precise open numerical inequality in [historical S156's median bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md). The source correctly rejected the naive module proof, and explicitly left the stronger exponent unresolved. The argument here avoids that false module assumption by combining two directed triangle shores.

## 1. Cover the entire type class, not just a median

Write the type vertices in chain order v_1,...,v_t. Every vertex of a strong tournament lies in a directed triangle: otherwise its outneighbors cannot cross to its inneighbors, contradicting strong connectivity. A triangle containing a type vertex cannot lie entirely in the transitive chain.

If one such triangle uses two vertices of S, every type vertex has exactly the same relations to both. The induced tournament is then the directed triangle with a transitive t-block, which has H=2^t+1 (the inherited clone-slot formula, or the direct partition-of-two-increasing-runs count).

Otherwise every relevant triangle uses one S-vertex and one other chain vertex w; w is not in the type, because its relation to the S-vertex must differ from that of the type. There are only two orientations:
- a right witness: a_in→v_i→w_R→a_in, so w_R is later than v_i, and a_in beats the entire type;
- a left witness: v_i→a_out→w_L→v_i, so w_L is earlier than v_i, and the entire type beats a_out.

Any right witness works for every type vertex preceding its w_R, hence covers a prefix of the type. Any left witness covers a suffix. Choose the latest right witness and earliest left witness, when available. Since each type vertex belongs to a triangle, these maximal prefix/suffix covers together cover the full type. If either covers all t, we again obtain the required transitive t-block triangle. Otherwise both are present, proper and nonempty. The two S-witness vertices are distinct because their orientations to every type vertex differ.

## 2. Two cases for the overlap

If the two chain witness vertices w_R,w_L are distinct, choose a cut of the type into nonempty groups of sizes t1,t2 (t1+t2=t), assigning a prefix to the right witness and the remaining suffix to the left witness. This is possible because their coverage intervals cover the entire type. The two groups and their two witnesses each form a cyclic blow-up, on disjoint vertex sets, of counts 2^t1+1 and 2^t2+1.

Use the [previous S153 path-merging injection](https://github.com/eliottcassidy2000/each-problem/blob/main/tournaments/2026-12-23-s153-prime-automorphism-orbit-tariff-and-triangle-translates.md): any two disjoint directed paths can be merged preserving their internal orders by choosing the head beating the other head at each step. Restrictions recover the input paths, proving H(T)≥(2^t1+1)(2^t2+1)>2^t+1. Any remaining vertices are insertable injectively.

If w_R=w_L=w is the same chain witness, all type vertices together form the increasing set U, split into nonempty L preceding w and R following it. Orientations include U→a_out→w→a_in→U, and a_in→a_out (if not, two S vertices with every type vertex would form the full t-block triangle already handled). On the induced t+3 vertices, split U arbitrarily into a prefix-of-path subset A and its complement B, each internally in increasing chain order. There are exactly 2^t distinct directed paths
`A, a_out, w, a_in, B`
allowing either subset to be empty. In addition a_in,L,w,R,a_out is a directed path, as is w,a_in,U,a_out; neither belongs to that bank (relative order of marked vertices differs). Thus H≥2^t+2, and by oddness H≥2^t+3. This covers the only actual shared-witness case, without replacing the interspersed type by a module.

Combining proves the sharp bound.

## 3. Equality and global cutoff consequences

The two-witness cases are strict. In the full-block triangle case, its strong induced graph T' has exactly 2^t+1 paths. If T has additional vertices, partition it into T' and all remaining singleton vertices. There must be a mixed directed triangle since T is strong and these are strong parts (otherwise each external vertex sees T' uniformly and the triangle-free quotient is transitive). The positive odd-cycle packing identity cited in S153 shows H(T)≥H(T')+2 by taking this extra mixed triangle, since all cycle packings confined to T' already give H(T'). Thus equality forces T=T'. This does not assert that all t-block triangles have every possible feedback-set choice giving equality; it identifies the graph when a specified type bound is attained.

For H(T)≤X, topological feedback size k, every type has t≤floor(log₂(X−1)). Therefore the total number of chain vertices is capped by
`m ≤ 2^k floor(log₂(X−1))`,
half the archived median estimate. This is a local occupancy bound; the classical strong minimum still gives another global order bound, often smaller. No resulting density or absolute count-completeness claim is made. If a type alone exceeds that occupancy bound, no arrangement of the other types between its members can hide the violation.

## 4. Exact finite controls

Independent directed subset/last DP checked 4,566 strong tournaments and all 16,483 nonempty type classes: all satisfy H≥2^t+1. Among those types, 16,222 admit a direct full-type triangle, 212 were verified in the distinct-witness prefix/suffix branch, 49 in the common-witness branch, and only six met equality. Inputs: all two-apex words of lengths1..6 with apex0→1; then 1,000 deterministic generated words for each k=3,4 (word lengths from 1 to 10−k, orient apex by a lex-pair mask). The LCG seed12345 uses state←1664525 state+1013904223 mod2^32; choose lengths, symbols and apex mask by reduction to the respective ranges. For each graph test strong reachability both ways, group chain words by type, run exact subset DP, and check the full-type witness if available; else choose maximal right chain vertex and minimal left chain vertex via the two triangle patterns of the proof. This is a finite control, not an assumption of disjointness or homogeneity.

## Archive bridges and boundary

The source's [feedback-two clone slots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/interfaces/NOTE.md), its median counterexample word (1,0,1), and the [physical return cone](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/returns/NOTE.md) motivate three distinct layers: all-clone expansion, interspersed type address, and physical predecessor constraints. Peer S129's PRIMEGAME predecessor density similarly depends on physical ordered priority rather than a nominal exponent state; the type proof here checks actual triangle anchors. Peer S212's two-apex cycle extremizer uses a different fixed-order collar. No claim that H grows like 2^m for every feedback-k tournament, nor that prime/7p coverage is resolved.
