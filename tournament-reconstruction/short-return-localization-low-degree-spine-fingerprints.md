# Bounded-degree fingerprints localize all used return arcs

Use the [fundamental-cycle fingerprint of a Hamilton spine](https://github.com/eliottcassidy2000/each-problem/commit/fadb2927e59eb9584d9c1e779ee4edd808bc57f0): each nonconsecutive pair whose tournament arc goes against the spine is a chord of the fingerprint, and the spine edges are completed by the unique parity choice making the graph even.

Begin with the increasing tournament on 0,...,n-1 and reverse k distinct arcs (returns). If a Hamilton spine has fingerprint maximum degree at most D, then every return u->v actually traversed by the spine satisfies
```
u-v <= 2D+k.
```
This constrains the *used* returns, not the long chords that may remain in the fingerprint. Thus with two returns, any cycle-or-isolates fingerprint can traverse only returns of span at most six. The result extends to arbitrary fixed k and gives a finite local search for all low-degree spine witnesses, independent of ambient order except for reading their final fingerprints.

## Endpoint charge

In the Hamilton order u and v are consecutive. For each integer w strictly between v and u, either it occurs before u, in which case {w,v} is an inverted nonconsecutive pair, or it occurs after v, in which case {u,w} is an inverted nonconsecutive pair. The assigned pair is a chord unless it is another reversed arc observed in its own direction. These assigned pairs are distinct and there are at most k-1 exceptions. Thus at least u-v-k chords are incident to u or v, and the two degrees bound their number by 2D. Adding the parity-completion spine edges can only raise the total degree, not cancel these chords.

## Finite local search

Mark only the numerical intervals of candidate returns of span at most 2D+k; retain all other returns as tournament arcs when evaluating a witness. A cut between consecutive physical labels that is not crossed by any candidate interval cannot be crossed downward by a low-degree Hamilton spine. Hence all labels below such a cut appear before all above it. The order can change only within components of the union of the candidate intervals, with the intervening singleton labels still in order. There are at most k(2D+k+1) labels in those intervals, so enumerate permutations only on this bounded bank, check actual Hamilton adjacency, then evaluate the original fingerprint (including the long unused chords). This is exact for fixed k,D. For k=2,D=2, at most fourteen labels need permutation. If both returns are long, the only possible low-degree spine is the natural one, provided its consecutive arcs are unflipped (long returns guarantee this).

## Exact long-return two-arc case

With two returns of span at least seven, the natural spine fingerprint is the symmetric difference of their two fundamental cycles. Write I_1,I_2 for their physical spine-edge intervals. If I_1 and I_2 overlap in at least one edge, the common path cancels and the surviving chords reconnect the remaining path pieces into one simple cycle of length |I_1 symmetric-difference I_2|+2, with all other sites isolated. This includes strict nesting, crossing, or one shared outer endpoint: in each case the two distinct return chords join the two boundaries of the surviving path pieces. If the intervals only touch at a vertex, the shared vertex has degree four. If they are vertex-disjoint, the fingerprint is two disjoint cycles. In particular a long-return pair does not force a long single-cycle landmark: for nested intervals differing by a single spine edge it gives a triangle. The claim concerns the even fingerprint, not directed triangle counts in the tournament.

Three archive lenses: [triple-danger support bound](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18284-L18290) motivates using the size of an unavoidable support; [physical carrier pullback](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46427-L46433) distinguishes an admissible local chart from a projected summary; [rank surplus versus actual generator](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67527-L67534) keeps a named incidence witness rather than relying on a scalar. The [two-return Hamilton totals](https://github.com/eliottcassidy2000/proven-conjectures/commit/9187736fa0a9e9d5d0df7848243a013191a01c43) retain relative intervals for a different read.
