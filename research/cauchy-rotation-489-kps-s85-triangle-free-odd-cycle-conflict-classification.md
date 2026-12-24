# Rotation 489 — S85: complete classification of path-like odd-cycle conflicts

[Historical S85 substantive source](https://github.com/eliottcassidy2000/math/commit/5466c209e2ae298bd31deab02b4abd5325ca26dc), [session close](https://github.com/eliottcassidy2000/math/commit/488fdaff147e4a18ede273b282508d4bdf0dc51a), asks when the tournament's odd-cycle conflict graph Omega is a path, motivated by Zeckendorf and Jacobsthal. We answer a strictly broader all-order question.

## Theorem

For any tournament T, the following are equivalent:

1. Omega(T) is triangle-free.
2. Omega(T) contains no K4.
3. Every strongly connected component of T has order at most four.
4. Omega(T) is a disjoint union of isolated vertices and edges.

If there are a three-vertex strong components and b four-vertex strong components, then

    Omega(T) = a K1 + b K2,
    I(Omega,x) = (1+x)^a(1+2x)^b,
    H(T) = 3^a 5^b.

Conversely each such graph occurs, with minimum tournament order 3a+4b. The only connected path conflict graphs realized are P1 and P2 (or P0 if allowing the empty graph). In particular a path-graph Jacobsthal model cannot be the conflict graph of a tournament from P3 onward.

Proof: every directed cycle lies entirely inside one strong component, so the conflict graph is a disjoint union over components. A tournament has no strong component of size two. A strong three-tournament is C3, containing exactly one odd cycle. A strong four-tournament has all degrees 1 or 2; the sum is 6, so its degrees are 1,1,2,2. The triangle identity c3=binom(4,3)-sum binom(d_i,2) gives two cyclic triangles, which must intersect. There are no longer odd cycles. Singletons make no contribution.

For the converse, any strong tournament of order >=5 contains a strong induced subtournament of order 5. Here is an elementary proof of the general existence of a strong induced subtournament of every order 3 through n. Start with a directed triangle (every nontransitive tournament has one). From a strong subset S of size k<n, if an outside vertex has an edge in both directions to S, adding it gives a strong subset of order k+1. If no such vertex exists, outside vertices split into A dominating S and B dominated by S. Strong connectivity requires an arc b→a from B to A, else no path exits S∪B toward A. Then for any one vertex removed from S, the remaining k-1 vertices plus a,b form a strong tournament of order k+1, because A→S→B→A. Iteration proves the existence (the subsets need not be nested in the second case).

A strong tournament on five vertices has all scores between 1 and 3, summing to 10. The largest sum of binom(d_i,2) is 7 (attained by 1,1,2,3,3, by elementary convexity). Thus at least three directed triangles occur. The five-tournament also has a directed spanning five-cycle by the elementary longest-cycle argument in [S81](https://github.com/eliottcassidy2000/each-problem/commit/4ce2991bb4e28696340555cc55922a26f2ee9265). All these four odd cycles intersect pairwise because any two cycle supports have at least three of just five vertices. Therefore Omega contains a K4. This proves (2) implies (3), and the earlier component calculation completes all equivalences. No assumption of triangle-free input was made in the extension step.

The construction by ordinal sums of a cyclic triple and a strong four-tournament per desired component realizes every such matching graph, and isolated spectator tournament vertices can be added in ordinal order without changing Omega.

## Exact generating laws and Jacobsthal correction

An unlabeled tournament in this class is a unique ordered strong-component sequence of singletons, C3, and the unique strong order-four tournament (obtainable by inserting a vertex into a cyclic triple). Hence the ordinary generating function by order, and optionally marks a,b with u,v, is

    1/(1-z-u z³-v z⁴).

For labeled tournaments the exponential generating function is 1/(1-z-u z³/3-v z⁴), since C3 has 2 labeled orientations on three named sites, and the unique strong four-tournament has trivial automorphism group and 24 labelings. (The latter also follows from the score pair split: an automorphism has odd order, and each equal-score block of size two must be fixed.)

This class is extremely sparse among all tournaments: its unlabeled counts are O(c^n) for an absolute c, and its labeled counts <=n! O(c^n). The maximum H at fixed order within the class reduces exactly to the finite integer knapsack 3a+4b<=n; no general Chan–Pak density follows.

For a path graph itself, I(P_m,2)=J_(m+2)=(2^(m+2)-(-1)^m)/3, J_0=0,J_1=1. The archive prints the wrong exponent/sign formula (though it lists the correct values 1,3,5,11,21,43,...). Equality of a numerical H with a Jacobsthal number does not identify a path-shaped conflict graph. Since H=7 would force exactly three odd cycle occurrences with no disjoint pair, its conflict graph would be K3; the theorem forbids K3 as the *whole* graph, while actual tournaments can contain K3 (and then contain K4). This is the missing global constraint from S84 and S85, not a claim that intersecting triples of cycles never occur.

## Finite independent replay

Enumerate all labeled tournaments through order six. For each, Floyd–Warshall reachability yields its component sizes. Independently enumerate all directed 3 and 5-cycles (unique least starting vertex) and test existence of 3 pairwise intersecting cycle supports. Exactly when a component has size>=5 the triangle test is positive; otherwise every conflict vertex has degree<=1. Full 33,867-board exact replay gives:

| n | triangle-free Omega labeled | multiplicities by (a,b) |
|--:|--:|--|
|1|1|(0,0):1|
|2|2|(0,0):2|
|3|8|(0,0):6;(1,0):2|
|4|64|(0,0):24;(1,0):16;(0,1):24|
|5|480|(0,0):120;(1,0):120;(0,1):240|
|6|3920|(0,0):720;(1,0):960;(0,1):2160;(2,0):80|

The proof is all orders, the census is just a check.

Cross-lenses: [historical Zeckendorf path code](https://github.com/eliottcassidy2000/math/commit/5466c209e2ae298bd31deab02b4abd5325ca26dc), [S265 strong-component reconstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S265.md), [rooted-size-change physical fiber](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md). The [peer fixed core sparse monoid](https://github.com/eliottcassidy2000/each-problem/commit/83d5aea25eea0c3a6ec197a011c067cf15e6e2d6) and [aggregate primitive flank bound](https://github.com/eliottcassidy2000/each-problem/commit/c1dc8d2cb45d66575ce26367733559d5fc2e7143) similarly distinguish an actual finite alphabet from a generic positive model; here the alphabet is forced by a forbidden subgraph. No unrestricted Chan–Pak or Gilbreath proof asserted.
