# Rooted carousel repair factors over individual switched strong components

This refines the existing [paired clean-cut optimum](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) and [6C active kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0). The root deletion and cross-shore switching representation appears in Sikora–Kuc, [A Parity Identity for Tournaments and the Inducibility of Carousels](https://borowiecki.dev/pdf/2612.14000), §1.3 and §5, used there for counting. Here we derive an edit-distance and multiplicity decomposition; the existing first- and second-excess ledgers are not replaced by it.

Let T be regular of order n=2m+1, fix root r, in-shore I and out-shore O. Delete r and reverse every I–O arc, giving a two-colored tournament S. A root-preserving labeled target carousel corresponds exactly to a transitive order of S with alternating colors I,O,I,O,... . Indeed in the cyclic labeling r=0, the switched target is the transitive order m+1,1,m+2,2,...,2m,m; conversely assigning any alternating order to those positions constructs a rooted carousel. Switching is an edit isometry on the nonroot arcs.

**Theorem.** Let C_1,...,C_k be the individual strongly connected components of S in forward order. Every minimum root-preserving labeled target puts each C_i contiguously in that order. Its optimum distance is the sum of the independent component minima in their prescribed alternating color slots, and the number of labeled optimal targets is the product of the local multiplicities.

**Proof of slot balance.** In any forward cut of the switched tournament, let the prefix have i I vertices and o O vertices. Since between components every S arc points forward, undoing the switch gives outgoing minus incoming across the cut of nonroot sites
 i(m−i)+o(m−o)−i(m−o)−o(m−i)=−(i−o)^2.
The original arcs to the root contribute i−o. The sum of signed scores in this prefix is zero by regularity, so δ=i−o satisfies δ−δ²=0. Hence δ=0 or1. Every SCC prefix occupies exactly the I and O slots of an alternating prefix of the same length, even when the cut lies between two nominal paired indices.

**Proof of forced contiguity.** Suppose x in an earlier component and y in a later component have the same color, but y precedes x in a proposed alternating target order. Swap x,y. The arc x→y now agrees. For each z between their former positions, 1[x→z]≥1[y→z]: z outside both components follows from the component order; inside x's component, y loses to z; inside y's component, x beats z. Thus the total disagreement on their two arcs to z cannot increase. Every other arc contributes no increase, and the x,y disagreement decreases by one. This strictly improves the target while preserving the color slots. Therefore every minimum has each color sorted by component order. The established prefix slot balance then forces the whole component into its contiguous slot block. Cross-component arcs are all correct, so costs add and labeled optimum multiplicities multiply. QED.

A former paired clean boundary is also a forward cut, but the new SCC split may be strictly finer. Example at n=9, use carousel arcs i→i+1,...,i+4 mod9 and reverse the directed triangle 1→3→6→1. Root 0. The prior paired active window has six sites; switched component sizes are 1,5,1,1. Both methods give distance 3, exactly two labeled minima, and the new method splits inside a nominal paired window.

## Exact subset solver

For a switched component C of b labels, list the required alternating color slots in its assigned prefix position. With U⊆C already appended, store minimum cost D(U) and its multiplicity N(U), initially D(empty)=0,N(empty)=1. Append any unused x of the next prescribed color, charging #{y∈U:x→y in S}. Min-plus update D(U∪{x}); on ties add N(U), otherwise replace count when strictly improving. This counts each labeled minimizer once and has O(b² 2^b) time without optimized popcounts. Compute components first, solve separately, and combine by sum/product. The previously proved 6C bound on active vertices still applies; this is an exact finer bound determined by component sizes, not a claim that nonminimum edits never cross a boundary.

## A limited unrestricted certificate

For two regular tournaments on the same labels, their differing arcs directed as in the input form a balanced digraph. Every touched vertex has at least one outgoing differing arc. Hence d edits touch at most d vertices. If d<n, some root is untouched. Therefore if the minimum of all n fixed-root optimal distances is below n, it is also the unrestricted optimum. Every unrestricted nearest target can then be recovered from the union of fixed-root minima by deduplicating labeled boards. Conversely unrestricted distance below n implies this condition. In particular [the chart upper bound](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) certifies this regime if some root has 6C<n. No unrestricted distance claim at or above n.

## Independent verification

Enumerated all 2^21 labeled order-seven tournaments, kept exactly 2,640 regular ones, and visited every root (18,480 instances). For each root independently tested all 3!² alternating orders; computed SCC by reachability and checked every globally optimal order respected SCC boundaries; independently enumerated the local prescribed alternating orders inside each component and compared sum/product of minima. All instances agree, 10,080 positive-distance instances split across multiple components. The n=9 strict example independently gave (distance,count)=(3,2), component sizes [1,5,1,1]. Algorithm:
```
for each regular labeled T:
    for root r:
        I,O = in_shore(r),out_shore(r)
        S = switch_cross_shore_arcs(delete(r))
        C = forward_order(SCC(S))
        targets = interleave(permutation(I),permutation(O))
        best,count = min_and_count(disagreements(S,L) for L in targets)
        assert every minimizing L is nondecreasing in component index
        local = [min_and_count(orders of B honoring its slots) for B in C]
        assert best == sum(local_minima)
        assert count == product(local_counts)
```

The [second-excess radius ledger](https://github.com/eliottcassidy2000/each-problem/commit/afcd3b404fe0491aa2193ea86d4bba9c63bf9609) remains necessary for nonminimizing targets; our exchange proof establishes only exact minima. No Hamilton extremal or carousel inducibility theorem follows.