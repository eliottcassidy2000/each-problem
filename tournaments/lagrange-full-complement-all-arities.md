# Empty cliques to unused vertices in every arity: an exact Johnson-layer transport

Fix r≥2. On countably many vertices put an unrestricted orientation on every r-set: one binary sign on the increasing tuple, extended by alternation. Use nontriviality, positivity, cancellation, vertex-permutation invariance and full-complement P6 as in the [two-dimensional proof](https://github.com/eliottcassidy2000/each-problem/commit/7fc816fa1a50d7f02cbc20ac260107564b6ae975). Full-complement means that in taking sections on an infinite co-infinite vertex set, **all** remaining coordinates, including all mixed hyperedges, are fixed. Then fair iid orientation signs give exactly the comparison order on all Borel events. No P5 or copy axiom is assumed. The converse follows by product integration.

The key is to sort by the number of occupied *blocks*, not the number of vertices. In particular a coordinate can have two or more vertices in one block.

## Proper copies and one-sign flips

An allowed operation is a vertex permutation acting only on r-sets internal to an infinite co-infinite bank, leaving all other coordinates untouched. This preserves equivalence of every event by sectionwise symmetry and full P6, and preserves the reference fair law μ.

To flip one orientation R, take r infinite disjoint spare sets plus an infinite reserve disjoint from R and the spare sets. For each nonempty subset J of the spare indices apply the same transposition in R internally on R together with the selected spare sets. All these operations commute. The sign on R flips 2^r−1 times. Any other affected r-set uses t≥1 spare sets with t≤r−1, so the underlying transposition acts 2^(r−t) times there. Edges using the reserve are untouched. Thus every single-coordinate flip preserves equivalence.

The [induced-copy representation](https://github.com/eliottcassidy2000/each-problem/commit/a12e4c91ceb7bda3884704d0e0af12acb7b3e2a8) applies on a co-infinite copy unchanged. Indeed the construction uses disjoint copies of Borel probes, on which [Glazer's binary theorem](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L144-L158) applies, and an exactly fair probe supplied here by a transposition within one r-set. Finite cylinders still generate and are consistent under restriction. The proof of the copy's own injection invariance and induced-only section rule only requires infinitely many spare vertices. Single flips now force every law representing that copy to be fair on cylinders, hence fair. We only use the consequence that events ignoring infinitely many vertices are qualitatively null if μ-null. We do not reflect comparisons of lifted sections back into the original space.

## The transport lemma

Suppose an event ignores all r-sets internal to an infinite W. Shrink W so that its complement is infinite. Partition W into 2r−1 countably infinite blocks and let the complement be block number 2r. A coordinate's support is the set of block names it meets. For each k≤r the k-th layer has binom(2r,k) support cells, of which at least binom(2r−1,k) are entirely unused by the event. We can transport the unused cells to include all those containing block 1, which number binom(2r−1,k−1) ≤ binom(2r−1,k).

Here is the allowed operation implementing a transposition on layer k. Choose two support names X,Y and a disjoint set I of k−1 other names. Fix a bijection exchanging the blocks X,Y by an involution. For each J ⊆ I, including the empty set, apply that involution internally on the entire blocks with names in {X,Y} ∪ J. These are proper banks since k+1≤r+1<2r. An r-set that uses a name outside {X,Y} ∪ I is untouched. Otherwise, if its support is S, the involution acts 2^(|I minus S|) times: all operations preserve which names in I are occupied. Hence it acts effectively only when all of I is occupied, and has no effect if neither X nor Y is occupied.

Consequently:

* All lower layers are fixed pointwise.
* On layer k the two entire cells I∪{X}, I∪{Y} are exchanged, including all multiplicity patterns. All other cells of that layer are fixed.
* The only possible higher-layer action is within the cell I∪{X,Y}. It preserves that cell as a set.

The adjacency graph on k-subsets given by these single-name replacements is connected (replace differing names in succession). Its transpositions generate every permutation of the cells. Perform the sorting on successive layers k=1,…,r. Whole-cell nonuse survives internal actions, and lower layers stay fixed. All coordinates incident to block 1 are now unused. Thus an event missing an infinite clique is carried to an event ignoring infinitely many vertices by finitely many allowed operations.

With whole-cell routing, 2r blocks are sharp for transporting the full missing clique on all but one block: with n blocks, at layer r one needs binom(n−1,r) ≥ binom(n−1,r−1), requiring n≥2r (for n≥r). This is not a lower bound on arbitrary transports that can subdivide cells.

## Global nullity and comparison

Enumerate coordinates by the largest vertex. In the [four-set sparse-cover argument](https://github.com/eliottcassidy2000/each-problem/blob/7fc816fa1a50d7f02cbc20ac260107564b6ae975/tournaments/lagrange-full-complement-borel-fairness.md) use t_j=binom(v_j,r), starting at v₀=r−1. The block-projection bound still costs 2^t_j. Taking one vertex from each omitted block makes every r-set of those vertices unused, by its latest vertex. The transport lemma therefore makes every μ-null event qualitatively null.

Finally the free-group vertex action on Walsh characters is a signed free permutation on finite nonempty hyperedge supports: a stabilizer would stabilize a finite nonempty vertex union. The same expansion and [Borel matching](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L835-L858) argument of Section 4 of the two-dimensional proof gives exact comparison. A vertex transposition is fixed-point-free on the space because any r-set containing both transposed labels has its sign reversed; one such sign gives the fundamental half. No claim is made for constrained orientations, for example chirotopes satisfying additional incidence axioms.
