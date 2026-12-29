# Transfer 1483: finite triangle-budget classification and exact H=7,21 exclusion

Source [Opus Apr 4 S9, "Perfect Storm"](https://github.com/eliottcassidy2000/math/commit/8486b839707da2b7046e8b7a29d63abbdd12aaa3). Its H=7 conclusion is correct but the arithmetic explanation omits the apparent pair term and the H=21 clique explanation is insufficient.

## Strong-component and triangle budget
A strongly connected tournament of order n≥3 has at least n−2 directed triangles. To prove this, sort outdegrees increasingly. Every proper initial k-set has at least one outgoing arc by strong connectivity, so its degree sum is ≥binom(k,2)+1. The extremal sorted degree vector with these minimal prefix sums is obtained from (0,1,...,n−1) by raising 0 to1 and lowering n−1 to n−2. Every other strong degree vector is majorized by it (equal total sum), and the sum of binom(degree,2) is at most its value, by convexity. Since each transitive triple is counted once at its source, c3=binom(n,3)−Σ binom(degree,2)≥n−2. Equality forces that entire score multiset, by strict convexity. This also works at n=3.

Every strongly connected tournament contains directed cycles of all lengths 3,...,n: start at a triangle, and for a shorter directed cycle C either some outside vertex has mixed direction to C, allowing insertion between consecutive vertices, or all outside vertices split into A (dominating C) and B (dominated by C). Strong connectivity forces both classes nonempty and an arc b→a with b∈B,a∈A. Traverse a directed path comprising k−1 consecutive old cycle vertices, then b,a, then close, giving a cycle of length k+1. A cycle of length n−1 gives a strongly connected induced deletion. Consequently every strong n-board with c3≤K appears by adding a mixed vertex to some strong (n−1)-board with c3≤K. No scan of nonstrong parents needed.

By odd-cycle packing formula H≥1+2c3. For H≤21 this limits c3≤10 and every strong factor to order 12. The count of Hamilton paths across SCCs is the product of their individual counts, in the uniquely ordered SCC sequence. Thus checking strong factors of height 7 or 21 excludes both globally (a nonstrong H21 would otherwise require factor 7). This is a certified finite restriction; it does not prove all other odd heights occur.

## Complete strong census at c3≤10
Enumerate the unique directed triangle, then for each previous representative with out-neighborhood bitsets A[i], choose nonempty proper mask x for the new vertex's out-neighbors. Precisely the new cyclic triangles are counted by Σ_{i∈x} popcount(A[i] & ~x). Discard if old c3 plus this count exceeds10. Canonicalize by sorting vertices by outdegree, then minimizing the lexicographic upper-triangle bitstring over permutations inside each equal-score block. This is a complete canonical invariant: an isomorphism preserves degrees, and any equality among such strings gives an isomorphism. Keep one board per key. Use exact subset-endpoint integer Hamilton DP h[S,v]=Σ_{u∈S−v,u→v} h[S−v,u] with h[{v},v]=1, then sum terminal states. For n≤12 every count fits safely below 12!<2^53.

Exact census:
```
n | Total | c3: count | H≤25: count | attempted mixed extensions | passing before canonicalization
3 | 1 | 1:1 | 3:1 | 6 | 6
4 | 1 | 2:1 | 5:1 | 14 | 14
5 | 6 | 3:2,4:3,5:1 | 9:2,13:1,15:2,11:1 | 180 | 180
6 | 35 | 4:4,5:6,6:12,7:8,8:5 | 17:2,15:2,23:4,19:2,25:2 | 2170 | 1298
7 | 236 | 5:8,6:15,7:24,8:49,9:61,10:79 | 25:1 | 29736 | 2574
8 | 467 | 6:16,7:36,8:69,9:98,10:248 | none | 118618 | 3329
9 | 605 | 7:32,8:84,9:180,10:309 | none | 308550 | 3906
10 | 709 | 8:64,9:192,10:453 | none | 724598 | 3040
11 | 560 | 9:128,10:432 | none | 1145760 | 1536
12 | 256 | 10:256 | none | - | -
```
The low-height column only covers the c3≤10 bank; for height 22 through25 it is a supply of witnesses, not a complete enumeration. At height≤21 it is complete. In particular no strong board has H7 or H21 anywhere; both values are excluded globally. For c3=3 the only possible nontrivial SCC patterns are (strong5 with c3=3), (strong4 plus triangle), (three triangles), with possible singleton SCCs inserted anywhere. The strong5 case has exactly two classes, both H9, the other two patterns H15 and H27. Thus three triangles do not universally force a five-cycle without the intersection assumption. If three distinct triangles are pairwise intersecting, their union induces a strong tournament on at least five vertices (on four vertices there are at most two cyclic triples), so the cycle-extension argument gives a five-cycle. The old clique K3 mechanism is now correctly scoped. For H7, α1+2α2+...=3 has also the nominal solution α1=1, α2=1, impossible since α2≤binom(α1,2); the actual α1=3 solution cannot have any disjoint pair, so c3=3 and the five-cycle contradiction applies. At H21 it is not enough to reject only α1=10.

## Replay pseudocode
```
D={canonical(C3):1}
for n=3..12:
    for (key,c) in D: compute H via subset DP; tally (c,H)
    if n==12: break
    N={}
    for (key,c) in D:
        A=decode(key,n)
        for x=1..(1<<n)-2:
            d=sum(popcount(A[i] & ~x) for i if x>>i&1)
            if c+d>10: continue
            AA=[A[i] | ((1 if not (x>>i&1) else 0)<<n) for i=0..n-1] + [x]
            N[canonical(AA)]=c+d
    D=N
```
Counts in the minimum-triangle row follow 2^(n−4) from n4 to12 in this census; near-minimum patterns are an invitation to a symbolic classification, not asserted all-order.

Cross-index: [physical root repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), [cycle packing weight law](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61), [archive source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). The peer [forbidden OCF curve](https://github.com/eliottcassidy2000/each-problem/commit/b24fe4da66b217f1e2b1a0bf2bc2dfb7770facfc) uses H7; this is an independent full finite triangle-budget certificate for H7 and H21.

## Symbolic continuation: the entire minimum-triangle row

For every n≥4 the strongly connected tournaments with c3=n−2 have exactly 2^(n−4) isomorphism classes. In increasing score order, equality in the lower bound forces the extremal degree sequence, so each proper prefix has **exactly one outgoing arc**. Start with all arcs pointing backwards in this order (j→i for i<j). Each forward arc i→j crosses precisely the prefix cuts i,i+1,...,j−1. Hence the intervals of forward arcs form a partition of the n−1 cuts into contiguous blocks. Equivalently the forward arcs form the chain
1=i0→i1→...→it=n,
where the internal breakpoints are an arbitrary subset of 2,...,n−1; all other arcs point backward. Conversely any such subset gives the stated extremal degrees (internal chain vertices gain one outarc and lose one, endpoints change by one); the board is strong, since every sorted prefix has an outgoing arc, and if the tournament were not strong its sink SCC would be a proper prefix in nondecreasing score order. Indeed every vertex in a higher SCC has outdegree strictly greater than every vertex in a lower SCC because all cross arcs go from higher to lower. Thus it has c3=n−2 exactly.

For n≥4 the only score ties are at positions 1,2 and n−1,n, and every isomorphism between score-sorted versions is a product of swaps in those two pairs. Swapping 1,2 toggles whether breakpoint 2 is present (if absent, inserts it, and if present, removes it); no other interior breakpoint changes. Swapping n−1,n analogously toggles breakpoint n−1. These actions are independent for n≥4 and every orbit has exactly four breakpoint subsets. The other n−4 internal breakpoints 3,...,n−2 are free, giving 2^(n−4). For n=3 there is exactly one strong tournament. This also explicitly proves the archive census's minimum row without finite extrapolation.

In particular the 256 minimum-triangle classes at n=12 are precisely eight free internal binary breakpoints; the boundary choices are gauge, not extra isomorphism classes. This gives a direct structural bridge between the minimum triangle cut, ordered Ferrers seam, and binary tiling transfer. No counting statement for the next triangle rung follows yet.

## Exact Hamilton count on the entire minimum-triangle family

For the breakpoint chain, let d_i=i_i−i_(i−1) be the successive positive gap lengths, with sum n−1. A simple directed cycle spans an interval of consecutive breakpoint-chain edges. Indeed its minimum and maximum vertices must be chain breakpoints, because the unique forward edge crossing the first/last spanned cut must belong to the cycle. It must cross **every** intervening cut upward exactly once, using the corresponding unique forward edges. Those edges concatenate into one directed chain path. Its remaining vertices are any subset of non-breakpoints strictly between the endpoints, used in decreasing order to descend to the first. No other breakpoint inside is available. If k chain edges are used and M=Σ(d_i−1) internal non-breakpoints are available, oddness requires selected subset size r≡k mod2 (cycle length k+1+r). The k=1,r=0 exception is never odd. Consequently twice the odd-cycle count for such a chain interval equals
- 2^M if M>0;
- 2 if M=0 and k is even;
- 0 if M=0 and k is odd.

Two cycles are vertex-disjoint iff their chain edge intervals have at least one unselected chain edge between them. Hence the OCF evaluates exactly as a binary-subset sum over all selected chain edges: break the selected edges into maximal runs; multiply the displayed weight for each run; sum over all subsets (empty equals 1). All unit runs have a genuine parity correction: the factor is two, not one, for an even all-unit run. This gives a finite-state weighted transfer (track whether the current run has a nonunit gap or whether its all-unit length is odd/even; close runs with the indicated factor).

In particular, if every d_i≥2, every nonempty run has M>0 and its weight factors over individual selected edges. The whole strong path count is therefore exactly
H=∏_i (1+2^(d_i−1)).
This realizes products of Fermat-like factors inside a single strongly connected tournament, not just by SCC products. The reduction is exact for every length; all 512 minimum-triangle classes in the c3≤10 census were cross-checked by independent subset-run evaluation against Hamilton DP. (3≤n≤12 includes the directed triangle; n≥4 admits the boundary-swap gauge chosen above.) The minimum H among these classes through n12 happens to use only gaps 2,3,4, but no all-order optimality claim is made.
