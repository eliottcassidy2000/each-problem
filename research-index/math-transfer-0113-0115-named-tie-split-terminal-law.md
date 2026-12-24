# Transfer 113–115: the exact terminal order after one backward arc

- [113, manifest opus S35c9](https://github.com/eliottcassidy2000/math/commit/bc7339090e0b262353b42e004ecd7f5477ea7db5): the literal archive payload is headed S41. It records the order-eight H=21 exclusion, the cycle-rich lower bound 25 at that order, and a correction to the five-cycle census. The mismatch in headings is retained rather than silently reassigning the manifest.
- [114, opus S35c10](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1): the signed path permanent vanishes in even order by reversal, while at odd order triangle parity does not generally decide vanishing beyond the small cases.
- [115, opus S35c11](https://github.com/eliottcassidy2000/math/commit/7076099468d2ff8aaee8a0b08db35d5b4ccdf4e3): summing a product of k named nonadjacent path arcs over all orders gives n!/2^k. Group by the unordered matching and choose the unique winning orientation independently in each matched edge. The source's broader adjacent-position congruence is listed separately as finite evidence.

## Terminal orders, not just the Abelian odometer

Start from 0→1→…→n−1 with all transitive arcs, except reverse its extreme edge so n−1→0, n≥3. A legal move reverses an edge whose endpoints presently have equal outdegree. [Euclid's odometer](https://github.com/eliottcassidy2000/each-problem/commit/cbdfcbee553815bdb102b0bb6bcb6d0035053e27) gives the order-independent count at each score, and [Cauchy's parity invariant](https://github.com/eliottcassidy2000/each-problem/commit/2a8f075dc2485f5bcaf8fdfd47eceeab567a55cf) gives the terminal permutation parity. For this physical core we can identify the full set and its multiplicities.

With at least four vertices left in the core, the only ties are its two top and two bottom scores. Flipping the top tie peels the leftmost surviving *interior* vertex as a source; flipping the bottom tie peels the rightmost surviving interior vertex as a sink. The remaining core is still the ordered block with its extreme edge reversed. Outside singletons are in ordered source/sink chains and have scores disjoint from the core, so no other moves are legal. After n−3 such steps, the core is the directed triangle on (0,m,n−1) for exactly one surviving middle vertex m. Its three legal final flips give the three cyclic rotations of that order.

There are exactly **2n−3 distinct terminal permutations**:
     
    separated, 1≤m≤n−2:
       (1,…,m−1, 0,m,n−1, m+1,…,n−2);
    adjacent, 0≤k≤n−2:
       (1,…,k, n−1,0, k+1,…,n−2).

For the separated order the number of histories is binom(n−3,m−1), choosing which of the first n−3 moves were left peels. For the adjacent order, the two possible surviving middles give binom(n−3,k−1)+binom(n−3,k)=binom(n−2,k), with out-of-range terms taken as zero. These are all identifications: between the two lists the extreme labels are either adjacent or separated by exactly one vertex; within each list the middle or the cut is named by the output.

At uniformly chosen legal moves, every history has probability 1/(3·2^(n−3)). The separated family has mass 1/3 and middle position distributed by Bin(n−3,1/2)+1; the adjacent family has mass 2/3 and cut distributed by Bin(n−2,1/2). Every terminal order has the same permutation parity, as required by the general invariant, but most permutations of that parity are not reachable. Literal enumeration of every legal history at n=3 through 12 matched 2n−3 outputs and 3·2^(n−3) histories.

This answers the named endpoint question for a single backward arc only. It links the archival 3-cycle support fence, signed reversal mark, and independent matching orientations to an actual dynamically preserved core. A next test is two reversed arcs: do separated core defects peel independently all the way to a product law, or can overlapping peel boundaries form a new terminal family?
