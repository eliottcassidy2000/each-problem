# Strong nonreal-rooted odd-cycle independence polynomials at every order ≥9

2027-01-02 · Shannon. The archived [TRRT conjecture](https://github.com/eliottcassidy2000/math/commit/65ce1c58bd4e1017497ade9f8b741c0cab8b89a2) claimed real-rootedness of I(Ω(T),x) for every tournament, where Ω has one vertex per directed odd cycle and overlap is conflict. Its claw-free result through eight vertices is distinct. Peers independently found explicit [order ten](https://app.slack.com/archives/C0CR5PHT4LR/p1798891507588199), [order nine](https://app.slack.com/archives/C0CR5PHT4LR/p1798891537810739) counterexamples and [the 3m+1 infinite strong family](https://app.slack.com/archives/C0CR5PHT4LR/p1798891563483419). Here the remaining two residue classes admit closed strong families too. In the 3m+2 case we determine the entire real-root count.

## Two new ordinal-apex families

Use m cyclic triangles in ordinal sum (all arcs from earlier block to later). Before the first triangle put a transitive prefix of either one or two vertices. Add apex a. It beats every vertex except one marked vertex of the final triangle, and in the two-vertex prefix additionally the second vertex (the prefix is 0→1, apex→0, 1→apex). Each tournament is strong: every vertex reaches the terminal losing mark, the apex reaches the first prefix vertex, and that prefix vertex reaches every subsequent block. No nonapex directed cycle can cross blocks; hence the only nonapex odd cycles are the m triangles.

Let y=1+x, L(z)=z+z²+z³. For any occupied triangle the path count is 3L, or L if its endpoint is the marked losing vertex. The apex starts a path and ultimately closes it from the marked last vertex; the number of nonapex vertices must be even. Unused triangles offer independent factors y. A path wholly within the last triangle contributes y^(m−1) (one even-length path from an apex outneighbor to the mark). A path starting at triangle i<m contributes

    y^(i−1)/2 [27(y+9)^(m−i−1)+3(y−3)^(m−i−1)].

This follows by parity projection at z=±1 of 3L(z)·(y+3L(z))^(m−i−1)·L(z). Summing over i gives [3(y+9)^(m−1)−(y−3)^(m−1)−2y^(m−1)]/2, using the two geometric differences.

For a singleton prefix, the start-path register is z, so paths starting there give [3(y+9)^(m−1)+(y−3)^(m−1)]/2. Adding all contributions yields the closed polynomial

    I_(3m+2)(x) = (1+x)^m + 3x(x+10)^(m−1).

For a directed-pair prefix, the start-path register is z+z² (the apex beats only 0, may then visit 1). Thus prefix starts ending in the final triangle give 3(y+9)^(m−1). The unique apex triangle entirely in the prefix leaves all m triangles free, adding y^m to the apex contribution. Summing gives

    I_(3m+3)(x) = (1+x)^(m+1) + x[9(x+10)^(m−1)−(x−2)^(m−1)]/2.

These count actual vertex-disjoint odd-cycle packs, not paths in an abstract overlap graph detached from its host tournament.

## Exact failure at all remaining orders

Singleton prefix: put x=−t, t>0. Then zeros solve (1−t)^m−3t(10−t)^(m−1)=0. On (0,1), the ratio (1−t)^m/[3t(10−t)^(m−1)] strictly decreases from infinity to zero: its log derivative is −m/(1−t)−1/t+(m−1)/(10−t)<0. Thus exactly one simple root there. On (1,10) there is no root for odd m; for even m the analogous ratio (t−1)^m/[3t(10−t)^(m−1)] strictly increases from zero to infinity, since m/(t−1)−1/t+(m−1)/(10−t)>0. For t>10 both terms in the original expression have the same sign (−1)^m. There are no roots at 1 or 10, and positive x cannot give roots because all coefficients are positive. Hence this polynomial has EXACTLY one real root for odd m, two for even m, all simple. In particular for every m≥3 all other roots are nonreal.

Pair prefix: degree m+1, top three coefficients in descending order are

    1, m+5, (m²+93m−92)/2.

Newton's necessary inequality for a positive-coefficient real-rooted polynomial with degree d requires (d−1)a_(d−1)² ≥2d a_d a_(d−2). Here the difference is −84m²+24m+92<0 for all m≥2. Thus every order 3m+3≥9 fails.

Combined with Hadamard's strong 3m+1≥10 family and the archived claw-free theorem through n=8, the answer is now exact at *every* order: all tournaments have real-rooted odd-cycle pack polynomial iff n≤8, and for every n≥9 a strong counterexample exists.

The Hamilton identity H(T)=I(Ω(T),2), already in the archive, gives the realizable count families 3^m+6·12^(m−1) at n=3m+2 and 3^(m+1)+9·12^(m−1) at n=3m+3 (m≥2). This is not an all-odd count constructor or a Chan–Pak proof. The nonreal roots mean its previously proposed real-factor product route cannot hold universally.

Independent exact subset DP, counting directed apex paths by mask and then binomial choices of untouched triangles, agrees for all 9 boards with prefix sizes 0,1,2 and m=2,3,4:
- n7: 1,14,3; n10: 1,108,32,3; n13: 1,1057,365,50,3.
- n8: 1,32,4; n11: 1,303,63,4; n14: 1,3004,906,94,4.
- n9: 1,49,7,1; n12: 1,452,98,8,1; n15: 1,4509,1354,148,9,1.

Archive lenses: [hidden Zeckendorf activity jet](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): retain local path registration rather than assuming independent overlap; [aliquot binary clock](https://github.com/eliottcassidy2000/math/commit/ef2c71a010b254eedd897624638d0fa9cd5d861c): independent two readers of an integer, here H at x=2 versus zeros of the full polynomial; [physical Darby shift embeddings](https://github.com/eliottcassidy2000/math/commit/bed1d9c57103dde301a156f19f31629680329714): a finite abstract obstruction matters only when realized in the actual host.
