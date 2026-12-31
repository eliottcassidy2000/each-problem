# S591 — the exact minimum circular grid and all anchored embedding counts

Source [Opus S591, HYP-2133](https://github.com/eliottcassidy2000/math/commit/a11b0e5802dd13a27304c7e1e3d004211bd9760d). This sharpens the prior [negacyclic round classification](https://github.com/eliottcassidy2000/each-problem/commit/1afff58857807dfa6de70e39b7e361b20480b4f1): the question is not merely which tournaments admit the half-turn comparator, but the exact smallest integer clock and the number of physical embeddings. No optimal-time or global LRC classification is asserted.

## Statement

Let T be a labeled tournament on n>=2 vertices admitting distinct circular positions x_v mod1 with no antipodal pairs, and u→v iff 0<(x_v−x_u) mod1<1/2. Let t count unordered pairs {u,v} having identical arcs toward every other vertex (twins; their mutual edge is unrestricted).

The smallest odd denominator q for such a representation is exactly n+t, which is odd and at most 2n−1. The smallest even denominator is 2n. In particular the overall minimum is n+t. For each fixed root vertex, the number of labeled placements at actual integer residues modulo q with the root at 0 is
```
odd q >= n+t : binom(n−1+(q−n−t)/2, n−1);
even q >= 2n : binom(q/2−1, n−1);
otherwise    : 0.
```
For unanchored placements multiply by q. There is no division by automorphisms because placements are labeled.

Contract the maximal twin paths to transitive modules: their quotient is the regular carousel on r=n−t odd vertices (including r=1). Every such tournament has dichromatic number <=2, with equality precisely if nontransitive. In particular all strictly circular nontransitive boards have chi=2, whether regular or sporadic. Any Paley tournament of prime-power order q>=7, q≡3 mod4, is excluded.

## Events, duality, and twins

Mark the 2n distinct circular events x_v (+) and x_v+1/2 (−). In their cyclic order the half-turn shifts exactly n events and swaps signs: each open half circle anchored at an event contains exactly one member of each other antipodal pair. Consider a twin pair u→v. In the short forward arc (u,v), an actual vertex w would have u→w→v and violate the twin condition; an antipodal event of w would give w→u and v→w, also a violation. Hence the pair consists of consecutive positive events. Conversely consecutive positive events have forward gap less than 1/2 (otherwise the first one's antipode intervenes), and no actual or antipodal event between; all arcs to third vertices coincide. This is an exact bijection of twin pairs with ++ gaps, including n=2. The -- gaps are their half-turn translates.

The cyclic 2n gaps are periodic in pairs of half-turn translates, so every n successive gaps contain t same-sign gaps and n−t sign changes. The number of sign changes is odd because the starting and ending marks are opposite. Thus r=n−t>=1 odd.

For odd q write doubled coordinates modulo 2q. Actual events are even, antipodes odd. Same-sign gaps are positive even integers, hence >=2; opposite-sign gaps positive odd integers, >=1. The sum along half the circle is q, so q>=2t+(n−t)=n+t. Conversely prescribe exactly these minimum gap lengths from any valid signed event word, starting at a positive event at doubled coordinate 0. Their sum across n gaps is n+t=q, gaps repeat on the second half, and parity matches the signs. Every minus is the antipode of its named plus. All events and arc tests are unchanged. This realizes q=n+t, including cases where the original coordinates were irrational. For an even q, all events already lie in the q-tick grid and must be distinct, hence q>=2n. Equally spaced events with q=2n realize the same word.

## Unique anchored event word and exact count

Normalize root at 0. The first half [0,1/2) consists of root and one signed marker from every other vertex. Outneighbors have positive markers and inneighbors negative. For two markers of identical sign their order is the original arc order (their gap is less than half a turn, and the same shift applies to both). For +v and −w in this half, +v precedes −w iff w→v: the actual location of w is its negative marker plus 1/2. Thus every pairwise comparison of the first-half markers is fixed by labeled T. The second half is determined by antipodality. There is a unique such anchored event word, regardless of representation.

On an odd grid write each of the n half-gap sizes as its minimum (1 or 2 above) plus 2k_i. The nonnegative k_i sum to (q−n−t)/2, and every weak composition gives exactly one placement by cumulative gaps. On an even grid use original coordinates, and each of the n half-gap lengths is 1+k_i with sum q/2. Weak compositions give the stated binomial coefficients. Translation by arbitrary root residue gives the unanchored formula.

## Quotient and dichromatic law

Maximal plus runs are transitive; their consecutive elements are the twin pairs just proved. Equality of external arcs along the twin path makes each run a module. No other twin pair exists. Contract plus runs and their antipodal minus runs, preserving the alternating sign sequence. There are r positive runs; signs alternate, half-turn shifts r entries, so the quotient has (r−1)/2 successive outneighbors per run in cyclic order, exactly the carousel. This also proves that every regular circular tournament is the uninflated odd carousel: a twin pair would have unequal named scores.

Any representation splits into two transitive sets by a semicircle and its opposite (move the boundary off the finite vertex set). Thus chi<=2; a transitive tournament has chi=1, all other circular tournaments chi=2. This resolves S591's chi question on the nontransitive sporadics, but not tightness itself. Paley's doubly regular parameter gives each vertex outneighborhood a regular tournament of order (q−1)/2>=3 (the outdegree inside is (q−3)/4); such a neighborhood is nontransitive. A circular outneighborhood is transitive, so Paley q>=7 cannot occur. At q=3 it coincides with the directed triangle.

## Replay

For q=3..15 enumerate every subset of grid points with size>=2 and no antipodes. Independently compute twin pairs from adjacency, construct signed event word, replace gaps by their parity minimum and check all labeled arcs. All 46,834 subsets pass. Restrict to root at 0; order actual vertices clockwise from it and bucket by the resulting labeled board, then independently compare bucket counts to the formulas. All 2,807 (q,board) buckets encompassing 22,923 placements pass. Exact integer arithmetic only.

Three archive lenses: [S570 negacyclic classification and literal realization](https://github.com/eliottcassidy2000/each-problem/commit/1afff58857807dfa6de70e39b7e361b20480b4f1) identifies the accessible classes; [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) prices defects from a fixed-root comparator; [spectral entropy of interval boards](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c) distinguishes head and tail, whereas the minimum clock is read from named twins. The [S590 first higher-threshold blocker](https://github.com/eliottcassidy2000/each-problem/commit/a542fcc7755b1cdf44707802a74bf4fd01ab1b81) is a restriction on a specified residue bank, not this freely constructed coordinate assignment. The new n+t identity measures the exact discrete geometry price of the actual board. At a transitive board t=n−1, it reaches the Farey companion 2n−1; at an odd regular carousel t=0, it equals n.

Independent audit confirmed twin-event bijection, parity realization, module contraction, uniqueness of anchored marker ordering and both enumerations. This is a scoped exact tournament-embedding theorem, not general Chan–Pak or Lonely Runner.
