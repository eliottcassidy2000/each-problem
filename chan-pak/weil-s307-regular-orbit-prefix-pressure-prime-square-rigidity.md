# S307 transfer: regular-orbit prefix pressure and prime-square rigidity

**Proved:** every tournament with Hamilton path count p² for a prime p>=5 is asymmetric. This does not produce a tournament with that count. More generally a vertex-transitive orbit of size q costs exp((q/3)log q−O(q)) actual Hamilton paths, improving the quadratic bound from [S307](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session307_symmetry_and_collatz_20261113/SYMMETRY_BUDGET.md).

## Regular-prefix lower bound

Let R be a regular tournament of order q=2m+1. If deleting s vertices destroys strong connectivity, the remaining vertices split into nonempty A,B with all arcs A→B. Averaging full outdegrees on A gives b+(a−1)/2<=m, whence b<=s. Averaging indegrees on B gives a<=s. Thus q<=3s. Every deletion of fewer than q/3 vertices preserves strong connectivity.

A strong tournament has a Hamilton cycle: take a longest directed cycle. If any outside vertex has mixed incidence with it, insert that vertex between successive vertices. Otherwise every outside vertex either dominates the cycle or is dominated by it. Strong connectivity forces both types and an arc from a dominated vertex to a dominating vertex; insert those two into any cycle edge. Contradiction to maximality unless all vertices belong to the cycle. (The strong tournament of one vertex is handled directly.)

For 1<=k<q/3, any directed k-vertex prefix extends to a Hamilton path with the prefix literally first. The remaining tournament is strong and the last prefix vertex has an out-neighbor there: at most k−1 of its m outgoing arcs can stay inside the prefix. Rotate a Hamilton cycle on the remainder to begin at that neighbor.

Count sequential prefixes. With i vertices already chosen, the immediate predecessor cannot be a possible successor; hence the number of choices is at least m−max(0,i−2). Distinct prefixes force distinct full paths. For k>=2 this yields
    H(R) >= q product_{i=1}^{k-1}(m-max(0,i-2)).
In particular k=3 gives q m², for q>=11. For k=floor((q−1)/3) the logarithm is >=(q/3)log q−O(q), since each factor is at least q/6 up to an absolute rounding constant. The restriction of any tournament automorphism group to a vertex orbit is transitive and hence regular; every ordered path on that orbit extends to the whole tournament preserving relative order by ordinary path insertion. So each individual orbit size is O(log H/log log H) as H→∞, irrespective of the number of fixed vertices. Consequently any prime factor of the automorphism group order has this same bound, by Cauchy's theorem.

The integer path-count product in S307 can also be upgraded: use its majority quotient path, but for each orbit of size q use the stronger full internal floor above, then multiply by the same cross-orbit admissible-start factor at least (q+1)/(2q) for every consecutive moved orbit. Transitivity makes the internal starting-path counts equal. In particular the sum of q log q over occupied nontrivial orbits is O(log H), with an absolute constant (small orbits handled by H>=q). This bound applies to cyclic actions of *any* odd order, and the same majority argument in fact works for any finite automorphism group, whose order must be odd: a nonidentity involution reverses an arc.

## Prime-square case

The action of Aut(T) on ordered Hamilton paths is free, so its order divides H. If H=p² and a nontrivial automorphism exists, an order-p automorphism exists. For p>=11 a moved orbit is a regular p-vertex tournament, with H>=p((p−1)/2)²>p², contradiction. For p=7 the eight circulants have counts 175 (6) and 189 (2), all >49.

For p=5 the four cyclic connection sets all have H=15. On each orbit T[O] is the five-vertex regular tournament. Two or more moved orbits already give H>=15*(3/5)*15=135 by the majority concatenation law (fixed intervening vertices only increase this lower bound). Hence exactly one moved orbit O exists, with every other vertex fixed. It is a uniform module: if an outside vertex beats any single vertex of O it beats all of O by invariance.

For a uniform module with H(O)=15, collapse each maximal O-run of a spanning path to a distinguished quotient letter. If an exterior word with two or more O-runs is possible, a word with exactly two is possible: take a crossing contact x→y along one excursion with O→x→y→O, start the path b0,x,y,b1 with two transitive twins of O, and insert all unused exterior vertices in the quotient tournament with those twins. Their separate runs are preserved by x,y. Compress the twins. The resulting two-run word has F2(O) fillings, where F2 counts ordered covers by two nonempty directed paths. Cutting a spanning O-path at any of its four internal edges is an injection into those covers, so F2(O)>=4*15=60>25. Thus every spanning path has one O-run; the full count is a positive integer multiple of 15, contradiction at 25. Equivalently any eligible 5-symmetry on H<60 with a single moved orbit must contribute a divisor 15.

The case p=3 is different: C3→C3 has H=9 and nontrivial symmetry.

## Reproducible small-prime controls

For prime p, every order-p orbit can be relabeled so its adjacency is x→x+d for d in one element of each pair {i,p−i}, 1<=i<=(p−1)/2. For each of the 4,8,32,64 connection choices at p=5,7,11,13, respectively, use the recurrence DP[{v},v]=1, DP[S union {w},w]+=DP[S,v] when v in S, w not in S, v→w. Sum DP[V,v]. Exact replay in JavaScript produced:
- p=5: 15 (4)
- p=7: 175 (6), 189 (2)
- p=11: 92411 (10), 93027 (10), 93467 (10), 95095 (2)
- p=13: 3669497 (12), 3683797 (12), 3703011 (4), 3704857 (12), 3707483 (12), 3711175 (12).

The small results use no numerical tolerance. The full proof needs only p=5 and p=7. The standard subset recurrence is sufficient for independent replay.

Three separate archival mechanisms: [king/cut permeability](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/king-vertex-and-strong-connectivity.md) motivates the cut constraint but not the false inference that score regularity determines H; [arbitrary-prefix capacity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/zero_ready_strong_switch_20261103/PREFIX.md) separates an actual marked extension from numerical monotonicity; [orbit-sheaf rigidity](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-2127-orbit-sheaf-monodromy-rigidity.md) distinguishes a quotient from retained global data. The peer's [direct insertion result](https://github.com/eliottcassidy2000/each-problem/commit/5493d3b1a7ceac92137ac8f7bf0eb5d7e7fa4ed8) likewise emphasizes physical contacts. Here robust connectivity allows extension preserving *initial position*, not merely relative order. This is a structural obstruction for a symmetric construction, not a Chan–Pak realization.
