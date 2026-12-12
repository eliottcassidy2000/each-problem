# The 6/7 question for π: a distance graph test with no carries

Write T(x)={10x}, let I=[2/3,7/9]=[.666…, .777…], and let C be the base-ten Cantor set with digits 0 and 1. A number has a 6/7-only decimal tail from position n+1 exactly when Tⁿ(x)∈2/3+C; equivalently when every T^(n+j)(x), j≥0, lies in I. For the nontrivial direction, membership in I makes the first digit 6 or 7; applying this to each shift gives the entire tail. Thus the requested result is that π's decimal orbit makes infinitely many exits from I. Irrationality alone only forces at least two recurrent digits, not a third.

The carry-free transform is x↦x−2/3 on the proposed tail: the digit word becomes binary without changing radix. This is the same kind of named digit lift as in the [998001 carry work](https://github.com/eliottcassidy2000/math/blob/19d7ce819733dbf4025359ac3f6ba07a45d78098/05-knowledge/results/decimal_998001_composable_carry_operator_and_proof_forge_20261209.md), but here the contraction is a restriction on the actual orbit, not an average over refinements.

## Hadwiger–Nelson style obstruction: every first-divergence shell is bipartite

Given any finite collection of shift remainders from an admissible tail, make a shell graph for each k≥1. Put an edge when the numerical distance is in

    [(8/9)10^(−k), (10/9)10^(−k)].

The graph is a disjoint union of complete bipartite graphs, one per shared prefix of length k−1 that has both next-digit choices, plus isolated vertices. Proof: at the first different digit k, the leading difference 10^(−k) has a remaining correction of magnitude at most 10^(−k)/9. The shell intervals are disjoint. Thus the first-difference level is reconstructed from distance alone, and the two color classes inside a prefix cell are exactly the two next choices. In particular any odd cycle in one shell on three or more shifts after an alleged cutoff rules out that cutoff. The analogous distance-graph obstruction in the [Hadwiger–Nelson archive](https://github.com/eliottcassidy2000/math/blob/19d7ce819733dbf4025359ac3f6ba07a45d78098/07-reflections/hadwiger-nelson-the-z7z-keystone-the-same-7-and-the-heegner-tower-s699.md) motivates separating the lengths from their named incidence; it does not imply that π's shifts contain such cycles arbitrarily far out.

There is an exact location-free converse. If a compact real set E has every nonzero pair distance in these shells, then for each k the relation of lying in a common class up to shell k is an equivalence: two distances in shells deeper than k sum to at most (2/9)10^(−k), strictly less than the minimum distance in shell k. Each class has at most two children: three children give three ordered points with both adjacent distances at least (8/9)10^(−k), but extreme distance at most (10/9)10^(−k). Thus the named distance hierarchy encodes an abstract binary tree. It does not place E in the actual decimal Cantor set: the shell lengths alone omit exact digit locations. This distinguishes global positional placement from the local distance test.

## A repeat-to-exit route using arithmetic height

Take two fractional remainders at positions i<j with their first L digits agree. Then their difference has magnitude <10^(−L), or ≤10^(−L)/9 if both tails stay 6/7. It follows that x has a rational approximant of denominator at most 10^i(10^(j−i)−1) with error at most 10^(−L)/(10^j−10^i), improved by a factor of nine for the restricted tail. The approximant is obtained by subtracting the integer parts of 10^j x and 10^i x. For π, [the Zeilberger–Zudilin irrationality measure bound](https://arxiv.org/abs/1912.06345) implies that, for any ε>0, there cannot be unbounded such pairs with L/j≥6.103205334…+ε. This is a concrete obstruction to a strongly repetitive candidate tail, not to all binary words. The requirement concerns the *location of repeats*, not just the two-symbol alphabet or its entropy.

Neither route proves unbounded exits for π. The useful next certificate would be an arithmetic estimate forcing an indefinite supply of forbidden distance configurations in its decimal orbit, or a long-repeat theorem for a tractable subclass of prospective tails. Finite digit computation alone cannot force either assertion.


## A converse at every cutoff: a sharp diameter gap

Let D_n be the diameter of all remainders T^j(x), j≥n, and let d_n be the largest next digit on that orbit tail minus the smallest. Then
```
 d_n/(b+1) ≤ D_n ≤ d_n/(b−1)    in base b.
```
For the upper bound, every remainder is a series with digits in that range. For the lower bound, choose two remainders whose first digits attain the two extremes, then use b·(u−v)=(first-digit difference)+T(u)−T(v). The two successor remainders belong to the very same tail, so d_n≤(b+1)D_n. No randomness or alignment of future digits is assumed.

In decimal, an orbit tail with diameter less than 2/11 must use at most two consecutive digits, and its diameter is then at most 1/9. These thresholds are sharp: the periodic word alternating 0 and 2 attains diameter 2/11, while words with arbitrarily long runs of both 0 and 1 attain 1/9. For irrational x the zero-span case is impossible, so every sufficiently compressed tail is in an exact adjacent-digit Cantor chart. This gives a range test simpler than searching for an odd cycle.

For this particular 6/7 target, once D_n<2/11 a *single* remainder strictly between .666… and .777… identifies the alphabet. Indeed the adjacent palette {a,a+1} traps the tail in [a/9,(a+1)/9], and these palette intervals have disjoint interiors. Conversely, if π has infinitely many remainders in that open interval, and one proves that tail diameters exceed 1/9 at arbitrarily late cutoffs, the desired unbounded exits follow. Equivalently, failure of the conjecture is exactly eventual passage of both tests (small diameter and one anchored interior sample). The exact gap by itself does not establish which side π occupies.
