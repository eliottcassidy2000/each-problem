# The signed weakest-cycle crystallizer: every failure is a two-cycle

Archive pass 740/5413, index 476/raw 477: [Kind-Pasteur S116n13](https://github.com/eliottcassidy2000/math/commit/ea471e2cf72f8fe804f2815dbdc8c2556d4ac42c), `04-computation/crystallization_tools_s116n.py`. Engines 1,2,3,6 flip the smallest *signed* vote margin among arcs of current directed triangles. Two demos start already transitive and the anomaly demo removes just one arc. The claimed convergence and automatic separation of noise from tradeoffs do not follow from those demos.

## The exact dynamical failure law

Take any initial tournament T0 with a distinct positive magnitude w_e for each unordered pair e. Relative to its original majority orientation, a current edge has signed margin +w_e if unflipped and −w_e if reversed. At each step flip an edge belonging to a directed triangle that minimizes its current signed margin. Stop only when no directed triangle remains (the archive instead truncates at 100 iterations).

**Theorem.** Starting at T0, exactly one of two things happens:
1. The process makes a sequence of distinct flips in increasing original weight, each deleting at least one directed triangle and creating none, and stops at a transitive tournament.
2. After such a sequence, the next flip creates at least one new directed triangle. This very edge is flipped straight back at the next iteration. The state is now identical to its previous state, so a period-two orbit persists forever.

In either case there are at most binom(n,2) distinct flips before stopping or entering the period-two orbit. The theorem requires distinct weights (ties in the original code need a separate analysis).

Proof. Any triangle newly created by reversing a single arc contains that reversed arc. Initially all margins are positive. Until the first flip that creates a triangle, the set of cyclic triples only shrinks; an edge already reversed belongs to no surviving triangle, and the eligible positive weights are a shrinking set. Each selected weight therefore strictly increases. At the first creation step, the current arc has negative margin and is eligible, while any earlier reversed arc that has become eligible has smaller original weight and hence a strictly larger negative margin. All positive margins are larger still. The minimizing edge is exactly the one just flipped. Reversing it restores the full state including every margin; deterministic iteration repeats. If no creation ever occurs the cyclic triangle set strictly decreases until empty. A tournament without cyclic triangles is transitive (a directed shortest cycle longer than 3 has a shortcut chord). QED.

This proves that the apparent dynamical richness is actually a one-way deletion sequence followed by a trivial oscillator. The threshold version with a positive threshold obeys the same proof up to its earlier stopping gate. A finite iteration budget can conceal the oscillator. Its reported flip count is not a count of distinct errors or even a count of removed triangles.

**Minimal realized witness.** Four vertices 0,1,2,3, every edge forward in that written order except 3→0. Give 0→2 unique weakest weight 1, and all five other arcs distinct weights 2,...,6. Initially 0→2→3→0 is cyclic. After reversing 0→2 the cycle 2→0→1→2 exists, so the next step returns to the start. At most three vertices cannot fail with distinct weights. All these margins can arise from actual votes by doubling them: for an intended edge u→v add two full rankings, u,v,R and reverse(R),u,v, where R is the list of remaining names. These two rankings contribute +2 to u over v and cancel on all other comparisons. Repeat this gadget w_e times for that edge. Thus this is not merely an impossible antisymmetric margin assignment.

## Random-orientation failure

For independently uniform edge orientations and an independent distinct weight ranking, let e be the globally lightest edge, currently u→v. Each of the other n−2 vertices independently belongs to one of four orientation types. The forward cyclic witness v→x→u and the reverse cyclic witness u→x→v are each a type of probability 1/4, mutually exclusive at a single vertex. If both types occur somewhere, e is the first chosen edge, creates a triangle, and immediately oscillates. The exact probability of this sufficient event is
```
1 − 2(3/4)^(n−2) + (1/2)^(n−2).
```
Consequently the probability that the archived algorithm ever terminates at a ranking is **at most** 2(3/4)^(n−2)−(1/2)^(n−2), tending exponentially to zero. This is a model with independent orientations and weights, not an independence claim for generic electorate margins.

At n=4 the exact failure probability (not just the sufficient event) is 3/20. The only strong type has scores (2,2,1,1) and is represented by the minimal witness above. It has 24 labelings (trivial automorphism group; equal-score pairs have a distinguished internal directed orientation). Its two cyclic triples have five distinct eligible arcs, two of which produce a reverse cyclic triangle. This is checked on the displayed witness: edges 0→2 and 1→3. The other three remove at least one cycle without creating one; if one triangle remains, the fourth vertex must be a source or sink (a nonconstant orientation from it to the triangle would give another cyclic triple). In that situation any next flip of the triangle creates no cycle. All nonstrong n=4 boards have at most one cyclic triple, so cannot fail. Thus failure is (24/64)(2/5)=3/20.

## A genuinely convergent local replacement

Let d(v) denote current outdegree, C the number of cyclic triples. The exact identity
```
C = binom(n,3) − sum_v binom(d(v),2)
```
holds because every transitive triple has a unique source. On reversal of u→v, C changes by d(u)−d(v)−1. In any directed triangle there is at least one edge u→v with d(u)≤d(v); otherwise the three strict inequalities cycle impossibly. Therefore one can always choose the smallest signed margin among cyclic edges with this additional score gate. Every such step decreases C by at least one. It terminates in at most C_original flips with a transitive ranking, even for ties and partially reversed edges. This is not a proof of minimal total disagreement with votes! The gate guarantees the triangle potential, not the Kemeny objective or a signal-noise partition. The original code's variable called H was actually counting remaining directed triangles rather than Hamilton paths. On a transitive output the actual Hamilton path count is 1.

The score gate allows creation of some new triangles as long as more old ones are destroyed. Insisting on zero births instead is not a general repair. For example Paley7 with steps {1,2,4} mod7 has exactly two forward and one reverse cyclic witnesses for every arc (verify the arc 0→1, then use translations and multiplication by a square). Thus all edges would be refused by a no-birth guard, but the score gate accepts them.

## Exact replay

All 64 labeled 4-site boards and all 720 strict weight orders: 46,080 runs, 39,168 halt, 6,912 oscillate (all immediately). Additional 50,000 sampled board/weight orders at each n=4,5,6,7,8 (250,000 runs) found only the two outcomes in the theorem, with maximum transient length 8 in this seeded sample. At n=8, 49,553 of 50,000 oscillated. The proof, not sampling, establishes the universal dichotomy. Replay uses unordered pairs in lexicographic order, mask bit 1 reversing the corresponding forward arc, rank array w. For each state, enumerate triples and find minimum signed weight among their cyclic arcs. If no candidate, halt; if negative, assert it is exactly the immediately previous arc and return the two-cycle; otherwise assert the prior positive rank is smaller and flip. Exhaustive n4 iterate all 64 masks × permutations of 1..6. The sample uses seed 1234567 and unsigned 32-bit LCG state=1664525*state+1013904223, Fisher–Yates weight permutation followed by uniform mask.

Three archive lenses:
* [Score-fiber triangle metric](https://github.com/eliottcassidy2000/math/blob/fddc6b33e641bd3204764c6349477b4252833623/research/hadamard-rotation-219-tournament-score-fiber-exact-triangle-metric.md) concerns reversal of whole directed cycles, which preserves scores; our gate reverses one arc and deliberately increases squared scores.
* [Diamond finite cores](https://github.com/eliottcassidy2000/math/blob/fddc6b33e641bd3204764c6349477b4252833623/05-knowledge/results/kaczynski_tournament_diamond_next_four_shells_and_finite_cores_20261211.md) explains the small strongly connected witness and why the two-cycle overlap matters instead of a scalar count.
* [Neutral conveyor and feedback seam](https://github.com/eliottcassidy2000/math/blob/fddc6b33e641bd3204764c6349477b4252833623/05-knowledge/results/session293_cycle_returns_20261113/README.md) tracks the actual moving port: here the exact return restores every signed margin, unlike a projected score recurrence.

Peer link: [coherent/split 13-site bilinear port](https://app.slack.com/archives/C0CR5PHT4LR/p1798280577313439) isolates how two choices interact even when both look neutral individually; in the crystallizer a birth is likewise a contact-dependent obstruction, not a signal of unreliable votes. A follow-up is to price the score-gated process against minimum weighted feedback cost on explicit sparse-return families, rather than inferring data quality from flip order.
