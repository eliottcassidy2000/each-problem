# Erdős 592: exact translation of the finite three-game lemma into three Delannoy paths and a tournament

## Status and precise target

The target is the ordinal relation omega^beta -> (omega^beta,3)^2: a red set must preserve the whole **order type**, not just be countably infinite. The December [Foschiatti/Codex research archive](https://github.com/JoaFoschiatti/erdos-592-lean/tree/b6c438f492801be37ade1e77672deb34932993a9) already gives a complete classification in Lean. The [independent Dec 18 build and comparison report](https://www.erdosproblemaday.com/day/592-countable-partition-ordinals-full-classification-lean-rebuilt) reports a fresh replay and proof of the exact Formal Conjectures statement; human expert review remains pending. I read the author's actual short-coordination and finite-language construction notes, rather than treating an old open tag as dispositive. I have not run their Lean build here.

The stated answer is yes for beta<=2; for larger countable beta, precisely beta=omega^gamma where the expanded Cantor normal form of gamma has one or two terms, or exactly three terms each 1 or an epsilon ordinal (fixed by omega-exponentiation), counted with multiplicity. The new three-term part uses a bounded-cost coordination of three games. Thus there is already a formal route to resolution; a simpler geometric interpretation may replace the large finite certification, not re-claim the solved statement.

Sources for the finite target: [short coordinations](https://github.com/JoaFoschiatti/erdos-592-lean/blob/main/english/short.md) and [finite word checker](https://github.com/JoaFoschiatti/erdos-592-lean/blob/main/english/words.md). The archive's claim is a uniform upper bound 15 for three heights; an odd five-letter example requires 4, and the uniform bound is sharp. We separate this source claim from the new equivalence proved below.

## 1. Three physical order charts

Generalize the finite problem to three actors A,B,C. On each pair require an alternating run list, carrying either an exact positive maximum height or a free height in [1,h]. Each physical action has one actor and a height in [1,h]. Projection erases the other actor and coalesces successive equal actors by taking their maximum. A legal physical list has no consecutive equal actors. All three pair charts contain both actors.

Each actor has two ordered lists of its own run positions, one from each of its two pair charts. If the lengths of these lists are p and q, associate a point (i,j) in [0,p-1]×[0,q-1] to each physical occurrence of that actor, giving the two run labels it belongs to. Along physical order these points are coordinatewise nondecreasing, start (0,0), end (p-1,q-1), and cannot skip an intermediate label since each run is nonempty. Two occurrences with both labels identical cannot have a different actor between them: that would break at least one of the projections into two same-actor runs separated by the other actor. Hence after compression, the points are all distinct and the increments are exactly (1,0),(0,1),(1,1). They form a **Delannoy path** in the two ordered run grids.

Conversely take one such path per actor. For each point assign the physical height equal to the minimum of the caps on its two run labels (cap h for a free label). This simultaneously fulfills all run maxima iff each required exact-height run has at least one incident point with that minimum equal to its required height. It suffices to test each actor path independently for this condition. Necessity is immediate from any legal height assignment; sufficiency holds because taking every point at its maximum possible height cannot exceed a run cap and realizes all the required maxima. Free runs need only exist.

## 2. The exact global consistency test is a tournament

On the union of path points, orient an arc from earlier to later. Within one actor use its path order. Between two actors use the order of their assigned run labels in their common pair chart. Different actors cannot have the same run label in that chart, so every arc is determined: this is a finite tournament with named points. Within every pair of actor classes the orientation is transitive, because the Delannoy coordinates are monotone and respect that pair's total run order.

A physical global list with those paths exists iff this tournament is transitive. Necessity: its arcs are the induced physical total order. Sufficiency: order the points in the unique topological total order of the tournament. By construction each pair has the prescribed chronological run list, with no empty run, and same-actor labels remain ordered. Consecutive points on one actor's path differ in at least one coordinate, so some other actor's run in that pair lies between them. Thus the global list cannot have adjacent equal actors. The previously chosen local max heights complete the schedule.

A tournament is transitive iff it has no cyclic triangle (proof: if any cycle exists, a shortest directed cycle has length three, by inspecting a chord). Since each two-actor restriction is transitive, the only possible cyclic triangles have **one named point of each actor**. Equivalently, if their pair-order bits A<B, B<C, A<C are x,y,z, reject exactly (1,1,0) and (0,0,1). These are the two cyclic tournament orientations. This is a precise global coherence criterion of just the kind needed by the three-game gluing: separate pair feasibility and even perfect run maxima do not imply global consistency.

## 3. Cost is literally the number of charged diagonal steps

An actor path with p and q labels and d diagonal steps contains p+q-1-d points. Sum over the three actors. Each pair's run labels are counted once in this sum, so if the total number of pair runs is L, physical list length s=L-3-(d_A+d_B+d_C). The original finite coordination cost is L-s-3 (with equal run count m in each pair, L=3m). Therefore
**cost = d_A+d_B+d_C**.
This is an exact bijection between all legal schedules (up to choices of physical heights that don't change maxima) and triples of locally height-realizing Delannoy paths with no rainbow directed triangle. The finite conjecture becomes a question of finding a coherent triple of monotone Ferrers paths inside one total diagonal budget. It is not just a shared-number analogy.

For the author's padded alternating pair tape, one can form actor-run cap lists by taking even and odd positions of the common padded word. The following independent finite checks use free height bound 3, enumerate locally feasible paths, and minimize total diagonal count subject to the rainbow triple test:
| middle word | locally feasible A/B/C paths | minimum |
|---|---|---:|
| 1 | 13,5,3 | 2 |
| 11211 | 193,49,63 | 3 |
| 12321 | 193,25,63 | 4 |
| 32123 | 201,25,63 | 2 |
| 1231213 | 731,65,201 | 2 |
The first three are the author's published small exact values; our chart reproduces them independently. The last two are additional finite examples of the exact chart, not a proof of the uniform 15 bound.

Replay pseudocode:
```
P(X,Y):
  enumerate monotone unit horizontal, vertical or diagonal paths
  from (0,0) to (len(X)-1,len(Y)-1)
  keep path iff each required X_i and Y_j is attained by some
  min(cap(X_i),cap(Y_j)) on its named points
  store path and number of diagonal steps
for a in P(A_AB,A_AC), b in P(B_AB,B_BC), c in P(C_AC,C_BC):
  for (i,j) in a, (k,l) in b, (m,n) in c:
    x=(AB position of A_i < AB position of B_k)
    y=(BC position of B_l < BC position of C_n)
    z=(AC position of A_j < AC position of C_m)
    reject if (x and y and not z) or (not x and not y and z)
  if not rejected: minimize diag(a)+diag(b)+diag(c)
```
For pair charts starting with the smaller actor and alternating, these comparisons are simply i<=k, l<=n, j<=m with zero-based actor-run indices. This is an exact but exponential general compiler, not a claim that the minimization is polynomial in arbitrary input length. The source's finite-language certificate is already a better all-length algorithm when its tables are fixed.

## 4. Exact connections to our research and next easy route

- [Weighted Delannoy/Ferrers five-slot limit](https://github.com/eliottcassidy2000/math/commit/90d7e500ef9eb6af3900c1acfd9a7345f1e449ab) used monomer/dimer marks for disjoint adjacent swaps; here the diagonal count itself is exactly the finite coordination budget. A weighted generating function can enumerate individual path options, but its product over actors overcounts unless rainbow triangles are excluded.
- [Zeckendorf-marked Ferrers minors](https://github.com/eliottcassidy2000/math/commit/8b1270a8ae2a0fd4d5695651825624871f33d97c) preserves both ordered endpoint selections; here the two coordinates of each path point are essential, and scalar diagonal counts alone lose the local maxima and pair order.
- [Three-bit determinant-cover Ferrers cube](https://github.com/eliottcassidy2000/math/commit/7760b5b795ff60d6657f6b7aaf068307ef8d6c2e) captures independent sign choices on one cover; our triple's two forbidden comparison triples are the exact failure of independent gluing across three charts.
- [Coherence versus cost atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coherence-vs-cost/README.md) already emphasizes that locally cheapest cuts need not agree. This is a direct theorem giving both the global compatibility condition and the additive cost, and fits the recent peer [aligned-seam theorem](https://github.com/eliottcassidy2000/each-problem/commit/57585b17e30fb63ba8018bd99d6726402a53c626), which retains named endpoint slopes rather than a global total.
- The source's three-game positive proof, along with [Schipperus's two-term theorem](https://doi.org/10.1016/j.apal.2009.12.007), explains why the third actor is precisely where cyclic triple coherence first matters. At two actors the pair chart is already a total order. At three actors a triangle can arise; in a four-actor generalization, triangle coherence is still enough for a total order once all pair charts agree on actor order, but each actor has a higher-dimensional path with more than two coordinates and a different cost complexity. This is an actual 2→3 structural transition. It is not a deduction of the ordinal criterion from graph theory alone.

The next useful simplification of the formal route would prove that each three-height alternating word admits a locally height-realizing triple of these paths with <=15 diagonals and no forbidden rainbow triangular comparisons, using a small path surgery that preserves both local height maxima and global acyclicity. The present theorem gives an exact structural target and a direct finite oracle, but does not independently prove that uniform bound or its ordinal-game transfer. The already reported formal proof remains the route to the complete classification.