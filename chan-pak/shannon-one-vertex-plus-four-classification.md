# The next exact birth: gain four

Rotation 313, [S6 swap polynomial identity](https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173). The archived finite OCF proof can now inherit the general [Grinberg–Stanley odd-cycle packing formula](https://arxiv.org/abs/2307.05569); because both sides are multiaffine in the independent upper-triangle variables (replace opposite orientation by 1−x), agreement on all Boolean assignments also gives the real polynomial identity. Work instead on the first new physical consequence of the [gain-two classification and induced-extension corollary](https://github.com/eliottcassidy2000/each-problem/commit/dce6f5f82030b074c833f324439d761008f68287).

## Theorem
For n>=3 a one-vertex extension gains exactly four Hamilton paths iff its base admits one of the following marked forms:
- transitive base, with the new vertex out-shore/in-shore word having exactly two forward cross arcs;
- a transitive prefix, one strong four-vertex tournament, and a transitive suffix, with one of five compatible new-root masks described below.

A transitive board has exactly 2(n−2) gain-four masks. Each base of the second kind has exactly five gain-four masks. Their Hamilton counts are respectively 1 and 5. For n>=4 the total number of labeled successful (base, mask) pairs is n!(7n−19); for n=3 there are 12. In particular **no induced extension of any size gains two or four from a base with H>=7**. The bound can equivalently be stated H>=9 because seven is an independently excluded count. It is not a general gap in the image of H.

## Proof
Use S,T for the two shores, W=(H(new)−H(old))/2, the sum of positive complementary Hamilton stocks over all odd positive length S→T simple paths. The stock of each path is odd. W=2 forces exactly two such paths, both stock one, hence their complements are transitive.

### One cross arc a→b
The complement off a,b is transitive, with T−b before S−a. A crossing path uses a→b only once and has no return across the shores. Let p_i count length-i prefixes in S ending at a, q_i length-i suffixes in T starting at b. Exactly one additional odd path is possible; it must have length three, since a longer odd path supplies a length-three truncation involving the same cross arc. Necessary:

    p2+q2+p1*q1=1.

Number the transitive order S−a from zero at its first site, T−b from zero at its last site (reverse order). Then p2 is the sum of the ranks of the vertices beating a in S, and q2 the sum of the ranks of those beaten by b in T. There are exactly three possibilities:
1. p2=1, q2=0, q1=0. The predecessors of a are either the second vertex alone or the first and second vertices of S−a.
2. Reflected: q2=1, p2=0, p1=0, successors of b are either the second-last alone or the last and second-last vertices.
3. p2=q2=0, p1=q1=1. The first S vertex beats a and b beats the last T vertex.

In all cases the affected four vertices form a strong tournament, the only strong four-vertex type; all other vertices form ordinal transitive prefix/suffix. There is exactly one length-three crossing path, no larger one (prefix or suffix can extend at most two edges in cases 1–2, or one edge each in case 3), and both complementary stocks are one. For completeness the strong four-vertex block has exactly two directed triangles and no larger odd cycle, giving H=5. There are n! times [2(n−3)+2(n−3)+(n−3)] such masks: choose ordered a,b, order the remaining vertices, and split that order into T-rest prefix and S-rest suffix. Case 1 requires at least two in S-rest, case 2 at least two in T-rest, case 3 at least one each. The block has trivial automorphism group (its two degree-one and two degree-two vertices are distinguished within each pair by their arc); thus each n-vertex labeled ordinal base with one such block has exactly five masks by the same four-site analysis, or by removing its spectator prefix and suffix.

### Two cross arcs
There can be no length-three crossing path or longer odd crossing path. If the arcs have distinct endpoints a→b,c→d, then b→c is a reverse cross arc, so a→b→c→d is forbidden. Thus they share one end. Up to converse let both start at a, with b→c in T. Any predecessor of a in S makes a forbidden length-three path, so a beats all of S−a. No two-edge path in T begins at either b or c, else prepending a→b or a→c gives a forbidden path. T−b and T−c are transitive by complementary stocks. Any remaining triangle in T would contain b,c and would give that forbidden path. Therefore T is transitive; b,c must be its final two vertices. S−a is transitive too. The whole U is transitive in order (T−{b,c}),a,b,c,(S−a). Converse handles shared sink. In a fixed transitive order, shared-source cases are the n−2 ways to mark consecutive a,b,c: all before a are in T, a, then b,c in T, remaining in S. Shared-sink cases give another n−2; the two are disjoint.

This proves the asserted counts and classification, including the converse. Induced extensions follow by adding new vertices in any order; a first nonzero step must have gain two or four if the total gain is ≤4, and neither is possible from H>=7. Neutral steps preserve H.

## Independent exact finite replay
Same subset Hamilton DP and odd-path register as the preceding theorem, without the classification as input. Through n=6 the only successful pairs (H(old), number of forward cross arcs) and counts are:

| n | (1,2) | (5,1) |
|---|---:|---:|
|2|0|0|
|3|12|0|
|4|96|120|
|5|720|1200|
|6|5760|10800|

Every nontrivial shore mask of every labeled board was evaluated; 2,063,284 masks total. The exact counts are 2(n−2)n! and 5(n−3)n! for n>=4.

## Distinct source lenses
- [S73 role of five](https://github.com/eliottcassidy2000/math/commit/196b74d9563912add077ba05b7155cb85a7e6b44): the first nontrivial base at the new gain-four threshold really has H=5; the Lucas/Jacobsthal coincidence is only a numerical echo.
- [S201 drop/add Haar square](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46395-L46412): keep both named contacts instead of a total. Two disjoint crossings force a third-order physical connection that destroys a budget-two repair; analogy, not a runner estimate.
- [S419 tight defect one/two classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2812-from-klein-2026-07-24-klein-s419-two-self-containe.md): exact positivity at a sharp threshold is more restrictive than the nearby threshold. Here both complementary stocks must be one, not just bounded in mean.
- Related ongoing discussion [unit-birth corollary](https://app.slack.com/archives/C0CR5PHT4LR/p1798181317807479).

Next: gain six allows either three unit path stocks or one stock three. This is the first genuinely mixed complement budget; classify both and locate the smallest base for which local birth no longer gives the next attainable odd count. 
