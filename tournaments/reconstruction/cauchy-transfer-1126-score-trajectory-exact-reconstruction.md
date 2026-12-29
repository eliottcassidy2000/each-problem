# A named score trajectory is an exact orientation decoder, with a forest cutoff

Transfer 1126, opus S161, [archive](https://github.com/eliottcassidy2000/math/commit/70d4b05b00844a636f527cafd22a38d151cd4988). The archive's streaming-score claim mixes two different observations: sorted score vectors and named scores at known single-arc moves. Their information loss is radically different. Its criterion saying that reversing an arc between equal scores preserves the sorted multiset is reversed: the tail must have exactly one more win than the head.

## Exact inverse trajectory and fixed-bank lower bound

Let an arbitrary unknown labeled tournament T have outdegree vector d(0). At step t exactly one unordered arc is reversed, and the observer sees the full named vector d(t) before and after, without errors. The difference has unique entries −1 at the former tail and +1 at the former head. Hence it identifies both the physical arc and its original orientation at that step. In particular the *first* observation of each coordinate gives its initial orientation. For a fixed sequence of flips, repetitions do not reveal additional unknown coordinates. Let F be the graph of never-flipped unordered pairs; after reading all the flips, subtract known initial outgoing arcs from d(0) to obtain the prescribed outdegrees on F.

- If F is a forest, the unknown orientations are uniquely recovered by leaf stripping: a leaf's one remaining incident edge is forced by its residual outdegree, subtract and delete it, continue.
- If F contains an undirected cycle, there exist two distinct initial tournaments with the very same complete named score trajectory: orient that unobserved cycle cyclically in one and reverse its whole cycle in the other; every named outdegree is unchanged, and all observed arcs are identical. The fixed flip transcript is consequently identical.

Thus for a universally correct **fixed** flip bank with initial named scores the exact criterion is that the never-read graph be a forest. The sharp number of distinct flipped arcs is

    binom(n,2)−(n−1) = (n−1)(n−2)/2,

attained by retaining a spanning tree, with no requirement to traverse the full cube. The observed arc differences identify the initial orientations of all other arcs without knowing them in advance. Without initial named scores (only the differences), all unflipped orientations are entirely missing. No matching lower bound is asserted for arbitrary adaptive policies.

More generally, for a particular input the remaining orientations over F with given outdegrees are connected by directed-cycle reversals. Indeed the differing arcs between two completions, oriented as in the first, form a balanced directed graph at every site and decompose into directed cycles. Conversely reversing a directed cycle keeps all degrees. A particular transcript therefore has exactly one completion iff its remaining oriented F is acyclic. This explains why score-specific adaptive policies can sometimes stop earlier, even when the underlying F is not a forest.

The archived unsigned edge–triangle incidence is not itself the physical directed-cycle indicator: a directed triangle is a nonlinear predicate of its three orientation bits. A generic unknown single-flip step requires log₂ binom(n,2) bits to name the coordinate (unless the Gray schedule is preshared). The named score increment is an exact alternative register, not an independent one-bit encoding of arbitrary graph trajectories.

## Exact sorted-score preserving rate and the next fluctuation regime

For an actual arc u→v let the two named outdegrees be d_u,d_v. The flipped multiset changes only the selected pair, so it is unchanged iff {d_u−1,d_v+1}={d_u,d_v}, i.e. d_u=d_v+1. Equal scores are not sufficient and in fact change the multiset.

For a uniform labeled tournament and fixed physical arc site, use skew signs a_ij and s_i=sum_j a_ij. The event E of preserving the sorted score multiset is exactly S_u=S_v where S_i is s_i with the common edge omitted. Since S_u−S_v is the sum of 2(n−2) independent equal signs,

    Pr(E)=binom(2n−4,n−2)/4^(n−2) ~ 1/sqrt(pi(n−2)).

It is invariant under the marked flip. The [exact flip decomposition](https://github.com/eliottcassidy2000/each-problem/commit/16dcae6ef79be4c38697830184f82df56304cdfb) gives ΔP₂=0 precisely on E, where P=H/EH. By its global Walsh bound,

    E[(ΔP)² | E] ≤ E[(ΔP−ΔP₂)²]/Pr(E)=O(n^(−7/2)).

Thus for score-preserving physical flips the ordinary n^(−3/2) fluctuation disappears: n^(3/2)ΔP tends to zero in conditional L², and the conditional mean absolute increment is O(n^(−7/4)). This is an upper bound on the next scale, not a sharp limiting law. It can be strict for some fixed score fibers. Named score preservation is impossible under any nontrivial single-arc reversal; the event here concerns the multiset.

Three archive lenses: [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5f63a07d563517f76), [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183), [cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md). Hardy's [adaptive class-private depth](https://github.com/eliottcassidy2000/each-problem/commit/bd80e245c3fc50487017ff60dfb782106f87fc9f) is an inverse task: preserving class uncertainty under chosen queries rather than reconstructing the whole labeled board. The [rooted adaptive doubling subclass](https://github.com/eliottcassidy2000/each-problem/commit/d70d198f97700fd268140655cd409386b86840fd) illustrates that a sparse observed forest can hide class information while a sparse *unobserved* forest plus its named degree residual is exactly reconstructible. No claim on Chan–Pak or total variation optimality.
