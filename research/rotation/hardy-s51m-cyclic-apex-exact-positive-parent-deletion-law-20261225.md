# Positive-H1 parents have exactly n, n−1 or n−2 positive deletions

Source [Opus S51m](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) notes that a positive-H1 parent may have all n positive deletions. Here is a complete all-order description of the possible deficit in that count, for n≥4.

Call v a cyclic apex when its outshore A and inshore B are both nonempty and all cross arcs A→B. Then T=C3[v,A,B]. The [relative H1 criterion](https://github.com/eliottcassidy2000/each-problem/commit/72f5aa4d3a5b3887892667b3887169b67b47374c) gives H1(T,T−v)=Z exactly at such an apex and zero otherwise. If H1(T)=Z, the LES and connected trade cards give surjection from parent H1 onto relative H1. At an apex the card is an ordinal join B→A with H1=0; at every other root the inclusion from the card surjects onto H1(T), so it is an integral isomorphism by the rank-one classification. Thus zero-H1 deletions are *exactly* the cyclic apex vertices.

**Apex multiplicity.** If v is an apex with shores A,B, and a∈A has another element x∈A, then either a→x, when v→a→x and v→x are a transitive configuration bipartitioned across the shores of a, or x→a, when choosing any b∈B gives x→a→b and x→b transitive across those shores. In either case a is not a cyclic apex. If A has only one vertex, that vertex is a cyclic apex. The dual argument holds for B. There are therefore exactly 1+1[|A|=1]+1[|B|=1] apex vertices when any exists. At n≥4 the only possibilities are zero, one or two, and at n=3 the directed triangle has three. In particular for n≥4 positive parents have n,n−1 or n−2 positive deletion cards, and no other counts.

## Exact labeled counts by deficit
Every cyclic-apex composition has H1=Z by module contraction. Count marked apex choices by picking v, choosing a nonempty proper outshore of size a, and choosing arbitrary interiors (the other shore has size n−1−a). The count of parent boards with two zero-H1 deletions is

    n(n−1) 2^binom(n−2,2),

because each such board has exactly two apex marks. The count with exactly one zero-H1 deletion is

    n Σ_{a=2}^{n−3} binom(n−1,a) 2^[binom(a,2)+binom(n−1−a,2)].

Here the sum is empty at n=4. The remaining positive-H1 parents have no zero-H1 deletion. This gives the distribution without needing to classify all non-apex parents.

Independent exact verification over all labeled n3..6 tournaments yielded histograms keyed by zero-H1 deletion count: {"3":{"3":2},"4":{"2":24},"5":{"0":24,"1":120,"2":160},"6":{"0":960,"1":1920,"2":1920}}. For example at six vertices 1920 parents have two zero deletions, 1920 have one, and 960 have none. The odd carousel family has no cyclic apex and attains all n positive deletions at every odd n≥5. Uniformly blow up its vertices by transitive fibers, and whenever all coarse slots survive the same positive H1 inherited from the carousel persists, in particular every single deletion when all fibers have size at least two; this is an exact modular-carrier effect, not a universal bound.

This sharpens [Gauss's ordinary H1 substitution](https://github.com/eliottcassidy2000/each-problem/commit/a2c90b802e4ad9a29d61d106d96cd66f935a13e0). For positive parents the all-deletion behavior is almost the opposite of the conjectural ≤3 positive deletion cards for H1-zero parents. The H1-zero hypothesis is indispensable. This classification concerns H1 only and does not prove the latter conjecture or absolute H2 vanishing.
