# Marked tournament realization of the full renewal companion

The [exceptional-root ladder](https://github.com/eliottcassidy2000/each-problem/commit/ff949d98d1737e295bd5450d9ef78d8994731d46) asks for actual tournament carriers rather than an equality of roots. The following realizes its entire generating function by vertex-disjoint **named directed odd cycles**. It does not identify that restricted read with the ordinary Hamilton-path count.

## Carrier and interval bijection

For n macro-sites 0,...,n−1 use tournament vertices 0,...,2n−2. For u<v orient u→v unless v=u+1, when orient v→u. Macro-site i is vertex 2i; the other vertices are spacers. For every cut between r and r+1 the only backward arc is r+1→r. Consequently any directed cycle that crosses the cut must use that arc. A cycle with min a and max b must therefore use every consecutive backward arc from b to a, followed by a→b. Conversely that gives the unique cycle on [a,b] whenever b−a≥2.

Select only cycles with even endpoints and 2j−1 physical vertices for 2≤j≤k. The macro interval [i,i+j−1] has exactly one such cycle, on [2i,2i+2j−2]. Two selected cycles are vertex-disjoint iff their macro intervals are disjoint. Completing any pack with singleton macro-sites is therefore a bijection to renewal tilings, with blank tile of weight one and each marked interval of weight x. For n=0 take the empty pack.

For n≥3 the macro ordering can in fact be recovered intrinsically from the unlabelled carrier. Sort by decreasing outdegree. The only two ties are the first pair and the last pair, and in each tie put the head of its internal arc first. This follows from the score sequence N−2,N−2,N−3,...,2,1,1 with N=2n−1. So endpoint parity needs no externally chosen ordering on this family. The cutoff k is still a parameter of the observer. For n≤2 the selection is unambiguous without ordering.

## Transfer and exceptional point

Let R_n be the pack polynomial. Set R_0=1 and R_n=0 for n<0. The first tile gives R_n=R_(n−1)+x sum_(j=2)^k R_(n−j). Thus the generating function is 1/[1−t−x(t²+...+t^k)] and its denominator is t^k P_k(1/t;x). At either real exceptional coupling of the source, the associated nonzero repeated eigenvalue d yields an actual pole of order two at 1/d: the numerator is 1 and cannot hide that mode. Its partial fraction contributes a nonzero multiple of (n+1)d^n. This is signed/weighted specialization at the negative fugacity, not a negative combinatorial cardinality.

The unrestricted odd-cycle packing polynomial already differs for five physical sites: for k≥3 there are two marked triples and one marked five-cycle, giving 1+3x; allowing all cycles admits the unmarked middle triple and gives 1+4x. This construction does not assert the full unmarked odd-cycle or ordinary Hamilton-count recurrence.

Independent finite audit: depth-first traversal rooted at each cycle's least vertex, on n=1,...,6, found 95 cycles (all lengths) with the stated shape. Exhaustive disjoint subfamilies of marked odd cycles matched the recurrence coefficientwise for all 36 pairs n=1,...,6, k=2,...,7.

## Three archive parallels

- [Metagraph adjacency blind spot](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): cycles are determined from literal cut arcs, not from an aggregate score as a substitute for the graph; the special score read here is used only to recover the seam order.
- [Multi-killer shape completeness](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a): auditing all outside shapes is necessary before removing restrictions; the middle triple is an explicit discarded shape, not a heuristic loss.
- [Gilbreath unique extreme paths](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4): retention of literal endpoint support produces a certificate; here every crossed cut has one forced return edge, enforcing interval support.

Atlas: the tournament perspective ladder distinguishes a reference frame from a numerical read; this carrier supplies a literal interval map and then recovers that frame intrinsically. The next question is whether a different orientation or gadget can eliminate the unselected cycles rather than only recognize the selected ones.
