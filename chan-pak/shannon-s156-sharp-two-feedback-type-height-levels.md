# S156: first two exact Hamilton heights of a marked transitive feedback type

Rotation 66/5413. Historical [S156 bounded-feedback cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session156_spectrum_20261103/states/NOTE.md) proves H≥2^ceil(t/2)+1 for a t-vertex feedback-neighborhood type. The improved 2^t+1 lower level has also been reported by Neményi's S156 continuation; we independently derive it and extend to the exact next distinct height and the unique equality structure, including shared-witness seam and strict extension cost. Source [S152 growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session152_sequences_20261103/cut_induction/README.md) supplies the path insertion observation. No unrestricted Chan–Pak statement.

## 1. The sharp two levels

Let T be any finite strong tournament, feedback set S (so V\S is transitive), and U a class of exactly t≥2 vertices all with the same orientations to S in the transitive complement. Then the smallest possible H over all such marked tournaments is

    H_0(t)=2^t+1.

Equality forces T itself to be C3[TT_t,1,1], with U its marked transitive block (up to isomorphism preserving the mark). The next DISTINCT possible H is exactly

    H_1(t)=(2^floor(t/2)+1)(2^ceil(t/2)+1).

Both are realized already with |S|=2. In particular for t≥4 the second-level excess is of order 2^(t/2) rather than 2^(t−1). This is a global theorem over allowed hosts with a fixed type size, NOT a claim classifying all tournament path counts.

## 2. Triangle witnesses cover a whole type in at most two chunks

Every vertex of a strong tournament belongs to a directed triangle (partition its out/in-neighbors; absence of an out→in arc would make it unable to reach the in-shore). A triangle through u∈U must use at least one S vertex, since the complement is transitive. If any such triangle uses two S vertices, replacing u by EVERY member of U gives a cyclic triple block C3[TT_t,1,1]. Similarly a triangle with one S vertex and another base vertex w lying on the same side of ALL U gives this entire block. Call either of these a common witness; more generally a triangle pair (w,s) covering all U is common.

If no common witness exists, the earliest member of U has a triangle using some later base vertex w_R and some s_R∈S, in the orientation

    s_R→U, U_before→w_R, w_R→s_R.

The latest member likewise has one with an earlier w_L and another s_L, oriented

    U→s_L, s_L→w_L, w_L→U_after.

Choose w_R as far right as possible among valid later witnesses, w_L as far left as possible among earlier witnesses. Every u∈U is before w_R or after w_L, since it has some triangle and no two-S triangle. Both extremes require a positive chunk of the corresponding kind (otherwise a common witness exists). Partition U into two nonempty sets L,R with L before w_R and R after w_L. This follows from the ordered interval coverage; choose any cut at a covered overlap, or the separation between the two zones. The apex vertices s_R,s_L are distinct, because their orientations to U are opposite. Neither witness base vertex belongs to U (it must have an opposite orientation to its associated S vertex).

If w_R≠w_L, the two induced cyclic triple blocks on the chunks and their two witness vertices are disjoint. Each has 2^|chunk|+1 paths. The head-merge lemma for disjoint paths in a tournament gives at least their product in the union: repeatedly output whichever current head beats the other, preserving both original orders. The output head beats either next head (comparison or its own successor edge), so the merge is a directed path, and restriction recovers the inputs. Then extend to T by the standard first-admissible-slot insertion of other vertices, injective on the induced path order. This argument uses the [automorphism orbit path-merge lemma](https://github.com/eliottcassidy2000/math/blob/37d88672ea536139b1579c5cbeb1843fd76ecded/research/erdos-chan-pak-automorphism-support-bound-path-merge.md) on type chunks, not on orbit factors.

If w_R=w_L=w, the two blocks SHARE a witness, so the disjoint argument is invalid; this is the key special case. If s_L→s_R we would have a common two-S witness, so necessarily s_R→s_L. The induced tournament on s_R,L,w,R,s_L is the transitive order except for exactly the two reverse chords w→s_R and s_L→w. All U vertices are in L or R, with sizes a,b≥1. Its exact H is (2^a+1)(2^b+1), not merely a product heuristic. To see this, list the six orders of the special vertices (A,W,B)=(s_R,w,s_L); within each gap L and R must be transitive in the original order. For special order A W B, the two reverse-arc defects both require a gap, forced to contain the nonempty L and R respectively, giving1. For A B W, only R can choose between two slots, giving2^b. For W A B, only L can choose between two slots, giving2^a. For W B A and B A W there is a defective gap no ordinary vertex can fill, giving0. For B W A, every ordinary vertex chooses either external gap, giving2^(a+b). Thus the sum is the product, and all labels are retained. This is exactly the shared-witness correction to a naive packing argument.

In either no-common-witness case H≥(2^a+1)(2^b+1)≥H_1(t) by convexity of 2^a+2^b at fixed a+b=t. Balanced shared-witness blocks achieve this lower bound and are strong, since their two directed cyclic blocks share a vertex. With S={s_R,s_L}, their transitive complement is L,w,R, and L∪R has a single common S-neighborhood type of exactly t, as required. This realizes H_1(t).

## 3. Sharp one-vertex mixed-extension tariff for the cyclic block

When a common witness exists, start with C=C3[TT_t,a,b], edges U→a→b→U. Its H=2^t+1: the 2^t partitions U=L⊔R provide paths L a b R (the order within L,R is increasing), plus the additional path b U a. For ANY mixed one-vertex extension orient new x→v exactly for v in a nonempty proper cut S0 of the old vertices. It satisfies

    H(C+x) ≥ H(C)+2^(t−1)+2      (t≥2).                   (1)

Proof count only valid insertions into old paths, not orphan paths. Insertion multiplicity equals 1 plus the number of transitions from S0 to its complement along the old path, as in S152. Among the 2^t partition paths the TOTAL number of those transitions is at least2^(t−1):

* If a∈S0,b∉S0, every path has the transition a→b.
* If the membership sequence along U contains an adjacent 1→0, putting that pair into the same gap yields a transition in exactly half of the partition paths.
* Otherwise U's sequence is 0*1*. If mixed and a∉S0, whenever at least one selected U member goes into L, its final vertex lies in S0 and transitions to a. This event has probability≥1/2. If mixed and b∈S0, whenever at least one unselected U member goes into R, its first vertex lies outside S0 and the transition from b occurs, also probability≥1/2. These conditions cover every other membership of a,b. If U is uniformly selected or unselected, the same respective argument applies for every nonconstant cut not already covered by a→b.

The remaining path b U a contributes at least1 extra transition unless its membership sequence is nondecreasing. In that exception, since the cut is nonconstant it forces b outside and a inside, and the partition bank already yields2^t≥2^(t−1)+1. Thus total insertion excess ≥2^(t−1)+1. New and old H are odd, so for t≥2 this improves to the even bound (1).

The bound is attained for every t≥2: take S0 consisting only of the last member u_t of U. Delete a from the new graph. The remaining chain is b,U_without_last,x,u_t, in that order, and a is its apex with word 1 0^(t−1) 1 0. The S149 one-apex formula gives H=3·2^(t−1)+3 exactly (one ascent, first 1 contributes 2^(t−1)−1+2^t, second 1 contributes1, two endpoints). Hence (1) is the true minimum over every nontrivial first ear on a cyclic blown-up block. At t=1 the minimum excess is2.

## 4. Close the full two-level classification

If T contains the common-witness cyclic block C, its induced path count is H_0(t). If T is larger and some extra vertex has mixed orientations to C, use (1) and induced-path extension to get H(T)≥3·2^(t−1)+3. If every extra vertex is uniform toward C, then C is a module. Since T is strong and larger, its quotient obtained by contracting C is strong of order≥3 (a two-vertex quotient cannot be strong). Expanding the module consecutively in each quotient Hamilton path shows H(T)≥3H(C), stronger still. Hence H=H_0(t) forces T=C. This gives a separate equality argument, rather than assuming all same-type vertices form a module in ambient T.

For t≥2,

    3·2^(t−1)+3 ≥ H_1(t),
    equality for t=2,3 and strict inequality for t≥4.

Indeed 2^floor(t/2)+2^ceil(t/2)≤2^(t−1)+2, equality at2,3; verify at2,3 and multiply the left by2 upon increasing t by2 while the leading term on right quadruples. In the no-common-witness case §2 gives H_1 directly. Thus there are no possible counts strictly between the displayed two levels, and both are attained.

Immediate cutoff improvement: each feedback-neighborhood type has t≤floor(log₂(H−1)), so a strong tournament of feedback set size k and H≤X has at most 2^k floor(log₂(X−1)) base vertices, halving the archival median bound. If any type attains the maximum permitted t while H<H_1(t), then T is exactly the cyclic-block extremizer; no other strong interface reaches that narrow window.

## 5. Archive and collaborative dictionary

* [S149 fixed-weight Ferrers extrema](https://github.com/eliottcassidy2000/each-problem/blob/77f3a2a1b39b9274bd6061f53189b01272c23c6d/chan-pak/shannon-s149-fixed-weight-one-apex-entropy-and-extrema.md) gives exact ordered-word height fences. Here the common witness and shared two-chunk geometry yields the first two allowed heights; the minimizing first ear is a literal 1 0^(t−1) 1 0 word.
* [S142 maximal-run matching](https://github.com/eliottcassidy2000/each-problem/blob/4142f51d87dd588c0c6342ab72af57fb0f2d51fb/chan-pak/shannon-s142-maximal-run-matching-ferrers-coefficient.md) shows why shared interface endpoints must be marked. Our shared-witness product is obtained from six special orders, not an invalid product of overlapping triangle packets.
* [S152 rank-moment hierarchy](https://github.com/eliottcassidy2000/each-problem/blob/134cbb26438d74eec99d32b62a0838fb75be78f8/chan-pak/shannon-s152-all-moment-complementary-rank-tomography.md) prices directed-cut responses at every slice. The present bound is a pointwise minimum from actual old paths, not an averaged moment inequality.
* [Peer S195 single two-ear core growth](https://github.com/eliottcassidy2000/each-problem/commit/689ae2755edcf1221c25994fb149d4219602330e) tracks maximal module hulls. The equality proof separates mixed extensions from a true module quotient exactly as that growth strategy requires. The no-common-witness bound prices the first split when type vertices are not an ambient module.

## 6. Finite controls

Independent endpoint subset DP verifies every shared-witness graph at a,b=1..5 (25 comparisons), and all nontrivial ears of cyclic blocks t=1..10 using independently reconstructed split-cover endpoint capacities. At t=2,3,4,5,6,7,8,9,10 the minimum ear excesses are 4,6,10,18,34,66,130,258,514; they match (1). The two-level classification and all-order min ear formula rely on the proofs, not these enumerations.

This is a sharp size-versus-height theorem for the actual marked feedback-type geometry. It does not assert that arbitrary intermediate counts are attainable, and the full Chan–Pak conjecture remains open.
