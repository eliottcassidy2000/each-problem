# Complete one-vertex +2 classification

Rotation 312: [kind-pasteur March 5 S5, arc-flip Claim A strategy](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70). The once-open odd-cycle formula is available from [Grinberg–Stanley, Rédei–Berge symmetric function](https://arxiv.org/abs/2307.05569). Transfer the local complement-stock mechanism to a concrete Chan–Pak obstruction. This also responds to the recent [triangle-neutral Hamilton jump calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798181075626299): a typical small fluctuation and an exact +2 birth are different questions.

## Theorem (complete scope)
For a tournament U on n>=2 vertices, there is a one-vertex extension T with H(T)=H(U)+2 **if and only if U is transitive or an ordinal sum of a transitive prefix, one cyclic triangle, and a transitive suffix**. In particular H(U) is 1 or 3; no U with H(U)>=5 has such an extension, even allowing arbitrary new incidences.

For a fixed labeled U of the first type exactly n−1 choices of new vertex arcs yield +2. For a fixed U of the second type exactly six choices do. The number of labeled pairs (U, new vertex arcs) is n!(3n−5); the number of eligible labeled bases is n!(n+1)/3. This is about adding a vertex without changing any old arc. It does not constrain two-vertex births, old-arc rewiring, or independently constructed tournaments realizing H+2.

## Proof
Let S={u : root→u}, T0={u : u→root}. The odd-cycle packing formula gives

    (H(U+root)−H(U))/2 = sum_{P} H(U−V(P)),

where P ranges over all directed simple paths of odd positive edge length from S to T0. Indeed, closing P through the new root makes a unique odd cycle, and the remaining disjoint cycle pack sums to the Hamilton count of the complement. In particular each summand is a positive integer, including H(empty)=1. Every S→T0 arc gives such a length-one path.

For the sum to equal one, there must be exactly one cross arc a→b from S to T0. Its complementary H must equal one, equivalently the tournament off a,b is transitive: every directed triangle contributes two to H by the same formula, and a tournament with no directed triangle is transitive.

A directed simple crossing path must use a→b exactly once, and cannot cross back (then it could never cross forward again without repeating this arc). Consequently it is a same-shore prefix ending at a, that single arc, then a same-shore suffix beginning at b. An odd path other than the arc exists iff either (i) a length-two path ends at a inside S; (ii) a length-two path begins at b inside T0; or (iii) both a length-one prefix and length-one suffix exist. The forward implication follows by taking two terminal edges of any prefix of length >=2, or two initial edges of any suffix of length >=2; if both components have length <=1 and the whole path is odd but not just the arc, both have length one. The reverse is by concatenating the indicated segments.

Absence of (i) says a is beaten by no vertex in S or exactly one vertex i, which must beat every other vertex of S: two predecessors create a two-edge path, and a predecessor of i creates another. Absence of (ii) says b beats no vertex in T0 or exactly one vertex j which must lose to every other vertex of T0. Absence of (iii) permits at most one exception. All remaining T0 vertices precede all remaining S vertices in the transitive complement because every cross arc other than a→b goes from T0 to S.

No exception: U is transitive in order (T0−b),a,b,(S−a). A single incoming exception i: the only nontrivial block is i→a→b→i, between the remaining transitive prefix and suffix. A single outgoing exception j: the only nontrivial block is a→b→j→a, between transitive prefix and suffix. Conversely these structures admit exactly the specified masks by this complete local characterization.

Count using an ordered pair a,b (n(n−1) choices), a linear order of the other vertices ((n−2)! choices), and a prefix of length k assigned to T0−b, k=0,...,n−2. There is one no-exception arrangement, one incoming exception if the S part is nonempty (its first vertex), one outgoing exception if the T0 part is nonempty (its last vertex). This is one-to-one with successful (U, mask), by the unique cross arc. Summing gives n![(n−1)+2(n−2)]=n!(3n−5). For any fixed transitive U the no-exception case chooses consecutive a,b, hence n−1. For a fixed cyclic triangle block, choose one of its three arcs a→b and either exception, hence six. Eligible bases are n! transitive orders plus n!(n−2)/3 bases having exactly one cyclic triangle block (choose its position, 3 cyclic relabelings are equivalent), proving the count.

## Exhaustive literal-board replay
A subset DP computed H for every subset of every labeled U, followed by the odd-length simple path register and the local test, independently of the block characterization. All cuts n=2..6 checked:

| n | nontrivial root masks checked | +2 masks | eligible bases |
|---|---:|---:|---:|
|2|4|2|2|
|3|48|24|8|
|4|896|168|40|
|5|30720|1200|240|
|6|2031616|9360|1680|

For reproduction: enumerate masks on the n choose 2 unordered edges. Set dp({i},i)=1 and extend dp(S,j) along each j→k with k outside S. H(S)=sum_j dp(S,j), H(empty)=1. For each starting vertex i recursively enumerate simple directed paths with visited-bit mask M; at odd depth ending at j add H(V−M) to W_ij. For each nonempty proper S compute W(S,V−S), compare its equality to one with the unique cross-arc test above. This is precisely the algorithm executed; totals match the closed forms.

## Connections and next test
- [Oracle S4 base-path sink](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1): physical root contacts, not just abstract row-flow, carry a forced orientation. Here the exception is a uniquely located shore source/sink.
- [Mac-mini S19 potential-equilibrium/Monsky](https://github.com/eliottcassidy2000/math/commit/074feda3d411700c2a94abaabcd1dbc71dca8cd8): exact equality in a nonnegative sum is an extremal chamber; analogy only, no p-adic proof transfer.
- [KPS S128 odd-cycle drift coordinate](https://github.com/eliottcassidy2000/math/commit/035e094a7474ee51a65411c4e0319c68bce95f13): the length-three internal path creates a length-five root cycle, and it is this extra positive correction that kills the apparent +2, even though the triangle count alone sees only one crossing.
- [Prior smooth-rail trap and ordinal-triangle escape](https://github.com/eliottcassidy2000/each-problem/commit/e66a0836989672994284b0c4c063c2d037f88206): this theorem shows why the escape cannot merely preserve the old base and append a single site. Multi-port replacement is essential at large counts.

Next: classify gain four and gain six at arbitrary n, seek a sharp minimum number of new vertices or old arcs changed in a unit increment on large bases. No unrestricted Chan–Pak conclusion.

## Corollary (arbitrary induced extension, not just one vertex)
The +2 obstruction is actually hereditary. If a tournament V contains U as an induced subtournament and H(V)=H(U)+2, order V−U arbitrarily and add its vertices one at a time. Hamilton counts are nondecreasing even differences by the positive rooted odd-cycle formula. Exactly one step has gain two and earlier steps are neutral. Its base therefore has H=1 or 3, which equals H(U). Thus NO induced extension of a base with H>=5 realizes H+2, regardless of the number of appended vertices. This answers the multi-birth question directly. For neutral steps there is no S→T0 cross arc at all, so the root is inserted at a common ordinal component boundary. This sharpens the one-vertex theorem without any extra assumption; unit corrections on large bases necessarily alter the base or change the realization.
