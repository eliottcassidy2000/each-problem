# Rooted tournament deficit: exact Burnside asymptotics through two orbit defects

Transfer S25g (kind-pasteur 2026-03-06), [archive](https://github.com/eliottcassidy2000/math/commit/d8f3d98a2b1440b68565bbca07f06cdfa0918ecc). The archive identified P(n) as the count of rooted tournament isomorphism classes. We give a precise asymptotic comparison to A000568, not a formula for individual large values without computation.

Let A_n be the number of unlabeled tournaments on n vertices, P_n the number of isomorphism classes of a tournament with one marked vertex, and B_n=2^binom(n,2)/n!. Then

(n A_n−P_n)/B_n =
6 binom(n,3) 2^(−2n+4)
+120 binom(n,5) 2^(−4n+12)
+240 binom(n,6) 2^(−4n+14)
+O(n^9 2^(−6n)).

In particular P_n/(n A_n)=1−(n−1)(n−2)2^(−2n+4)+O(n^5 2^(−4n)).

**Proof.** For permutation sigma, let f be its fixed-point count and o its number of orbits on unordered pairs. A fixed tournament exists iff all cycles of sigma have odd lengths: an even vertex cycle has opposite positions swapped by a power, which would reverse their arc. Conversely odd order ensures no pair orbit ever reverses itself, so each unordered pair orbit supplies exactly one free bit. Thus the number of fixed tournaments is 2^o for odd-cycle permutations (and zero otherwise). Burnside on a marked vertex multiplies by f. Subtracting gives exactly
(n A_n−P_n)/B_n = sum_{sigma odd-cycle} (n−f)2^(o−binom(n,2)).
The identity contributes zero.

The first nontrivial move is a 3-cycle. Its internal pair-orbit defect is 2, and cross defect is 2(n−3), totaling 2n−4. There are 2 binom(n,3) such permutations, each weighted by 3. A 5-cycle has defect 8+4(n−5)=4n−12, multiplicity 24 binom(n,5), weight 5. Two 3-cycles have internal orbit count 1+1+3=5 on 15 pairs, defect 10+4(n−6)=4n−14, multiplicity 40 binom(n,6), weight 6.

For a general odd-cycle permutation moving m vertices, its c nontrivial cycles have lengths at least 3. The cross defect with fixed vertices is (m−c)(n−m). Internal pairs among moved vertices have orbits of odd length at least 3, hence internal defect at least (2/3)binom(m,2). In particular total defect ≥m(2n−m−1)/3. For m=7,8,9 the difference m−c≥6, so these terms are O(n^9 2^(−6n)); for m=10,11,12 the difference m−c≥8, giving exponentially smaller terms (since m−c is even). For 13≤m≤n/2, the general defect is ≥m(n/2−1/3), and the count of permutations moving m sites is at most n^m. Hence the weighted sum of these terms is a geometric tail bounded by O(n^14 2^(−6.5n)), again smaller. For m>n/2 use defect ≥m(n−1)/3≥n(n−1)/6, and total weighted count ≤n·n!, negligible. This proves the expansion.

The same Burnside sum without m weights gives A_n/B_n=1+O(n³2^(−2n)); divide by nA_n to obtain the claimed rooted fraction (the product error is O(n^5 2^(−4n))). Thus an unlabeled tournament almost always has n distinct rooted types, with the first precisely quantified exception coming from one three-cycle, not a transposition. The next correction sees two independent 3-cycles versus one 5-cycle: different physical slot support but the same leading exponential scale.

This is a rigorous rooted-versus-unrooted asymptotic law. It does not infer exact A000568 terms from a score or binary representation and does not claim an enumeration of actual full automorphism groups.
