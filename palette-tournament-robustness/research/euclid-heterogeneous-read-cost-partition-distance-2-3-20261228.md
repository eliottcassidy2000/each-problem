# Heterogeneous physical read costs for the binary reciprocity deck

Conversation rotation pass 79, chunk 26 lines 8493–8805, revisits the corpus's weighted cotree question after the [uniform cycle-distance theorem](https://github.com/eliottcassidy2000/each-problem/commit/8d21f21ef5c980ec00ae7f72d03d53f02939b5a8). The following exact formulas solve the first three distance levels for arbitrary positive per-read costs c_e, including repeat reads. No claim about actual primes, or general arbitrary error banks.

Let K_n have labeled edges, positive c_e, total cost W. The known correct outdegree-parity deck leaves an affine cycle space of ambiguity. A schedule with nonnegative integer repetition w_e costs ∑c_e w_e. Recovery against E wrong bits and S marked erasures is equivalent to every simple cycle having total repetition at least d=2E+S+1, as in the earlier theorem. Only fixed coordinate schedules are considered.

For a vertex block C, write W(C)=∑_{e inside C} c_e and M(C)=maximum spanning tree cost (0 on singletons). For distinct blocks C,D, W(C,D)=sum of crossing costs and H(C,D)=largest crossing cost. Then the exact monetary optimum is:

* d=1: W−M(V).
* d=2: min over set partitions P of [2∑_C (W(C)−M(C))+∑_{C<D}W(C,D)] = W−max_P∑(2M(C)−W(C)).
* d=3: min over P of [3∑_C (W(C)−M(C))+∑_{C<D}(2W(C,D)−H(C,D))].

In each formula P is the partition by connected components of the unread edges. Choose a maximum spanning tree in every block and give its edges zero reads. Non-tree edges within blocks get d. At d=2, all cross edges receive one read. At d=3, between every two blocks choose the most expensive edge for one read, and all others for two reads. At d=1 only the maximum spanning tree of the full graph is needed.

## Proof
The zero edges of any feasible schedule form a forest, and each zero component spans exactly one block C. A non-tree edge inside C closes a simple cycle with a zero-cost path, so must receive at least d reads. A crossing edge has positive multiplicity. At d=2 these conditions suffice: any cycle not using a positive internal edge must cross block boundaries at least twice. At d=3, any two distinct crossing edges between C and D form a simple cycle using the two zero-tree paths (one path may have length zero), so their multiplicities must sum to at least 3; hence at most one crossing edge per block pair can have multiplicity 1. Positive costs imply it is optimal to choose the largest c_e for that one read. These conditions suffice for every cycle: a cycle with an internal non-tree edge already costs 3, one visiting at least three crossing edges costs at least 3, and one with exactly two crossing edges crosses the same pair and costs at least 3. No cycle uses just one crossing edge. Choosing maximum-cost trees is therefore jointly optimal for any fixed partition. Minimizing over partitions gives the formulas.

## Bounded cost ratio gives bounded clusters
Suppose a≤c_e≤b, a>0. At d=2 and d=3, there is an optimal partition with blocks of size at most ceil(b/a)+1. If a block C of size k has a maximum-tree leaf v joined by edge e, split v into a singleton and keep the rest of the tree. At d=2 the cost increase is at most c_e−∑_{u∈C\{v,parent}}c_vu ≤ b−(k−2)a. At d=3 the same bound holds: select e as the discounted crossing edge (others now cost two instead of three), while existing cross-block charges cannot increase because H(C\{v},D)+H({v},D)≥H(C,D). Thus whenever k≥2+b/a, split without cost increase. Iterate until the stated bound holds, selecting new maximum trees as needed. For uniform costs an optimal partition of singletons and pairs suffices, reproducing the one-erasure and one-wrong-read budgets. The heterogeneous analogue is not simply a maximum-weight matching or a single spanning tree.

Small counterexample: n=3, c=(2,2,1). One-block zero tree leaves only its cheap chord, so d=2 optimum is 2 versus 3 if zero components are restricted to singleton/pair; d=3 optimum is 3 versus 4 under that restriction. In a 3-cost example with a triangle of cheap chord cost1 and two expensive edges2, a larger unread component pays twice or thrice on one cheap chord rather than once on two expensive coordinates. This distinguishes physical effort from count.

## Replay
Enumerated all schedules in {0,...,d}^M and filtered by exact weight of every nonzero even-degree edge support. Capping weights at d loses no optimum. Compared with partition formulas across 1,712 monetary instances: all 27 cost vectors in {1,2,3}³ at n3, all 729 in {1,2,3}⁶ at n4, and 100 deterministic 1..7-cost vectors at n5, each at d2 and d3. Feasible schedules count:
- n3: 23 at d2; 54 at d3.
- n4: 416 at d2; 2281 at d3.
- n5: 17149 at d2; 291014 at d3.
Every comparison agreed. At n3 matching-only restriction lost 15 of 27 instances for each d; n4 28 of 729 each. The exact formula is not reliant on these finite checks.

## Connections and next question
- [Unit-distance contact difficulty](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687): distinct named contacts impose unequal local prices; converting effort into one unweighted count can lose the actual optimum.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): start with the actual cycle space, not a surrogate quotient.
- [Variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): contracted component structure can vary with the named inputs, so do not assume a fixed pair partition.
- The team's [maximal residue strip certificate](https://github.com/eliottcassidy2000/each-problem/commit/3971be8da450ad20ca118cb8a4cb92eee531aaa9) similarly pays once per physical object, after choosing the correct partition.

At d=4, cross-edge pairs enforce sums≥4, but three-block triangles of weight 1 also fail. Thus the independent block-pair minimum cannot be reused. Next test: exact d=4 contraction and weighted quotient triangle constraints. No unrestricted conjecture or complexity lower bound claimed.
