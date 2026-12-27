# Mixed prime zero runs, with exact height two before the first zero

Let m≥3 and let D>1 be odd. Put g=D−1 and take the 2m offsets
\[
 U_{m,D}=\{2iD,\;2iD+g:0\le i<m\}.
\]
The gaps alternate g,g+2. The absolute second-difference row of the values is identically 2, and the next row is identically zero. The latter gives 2m−3 exact zeros at depth 3, or 2m−r at every depth r≥3 with r<2m. A prime realization is necessarily mixed mod 3 once 3|D: the two rails are different residues and both must avoid zero. This construction therefore tests the mixed branch, not the homogeneous strings furnished unconditionally by the known consecutive-prime theorem.

## Exact wheel criterion

The tuple is admissible iff both of the following hold.

1. Every odd prime p≤m divides D.
2. For each prime m<p≤2m with p not dividing D, put d equal to the least residue of (D−1)/(2D) mod p. Then d is not in [p−m,m].

At p=2 all offsets are even. For odd p≤m, if 2D is invertible then the first rail alone hits every residue; otherwise the two rails hit only 0 and −1. The same two-residue observation applies to p|D anywhere. At a remaining prime p≤2m, scaling by (2D)^−1 gives the cyclic intervals [0,m−1] and [d,d+m−1]. They cover the circle iff both cyclic spacings d and p−d are at most m. For p>2m the tuple cannot cover. This proves the criterion and shows that the literal two-rail pattern with prime entries all greater than 2m must pass it, even without consecutiveness.

Thus, for g_min(m) the smallest admissible g in this alternating family,
\[
 \prod_{3\le p\le m}p \le g_{\min}(m)+1\le \prod_{3\le p\le 2m}p .
\]
The exact answer is the first positive odd multiplier of the lower primorial whose residue at each remaining prime passes test 2 (and D>1). For m=3,4,5,6,7,8,9,10 the multipliers are respectively 3,5,1,1,3,3,9,13. For instance at m=3, D=3 fails at 5; D=9 passes, yielding the known admissible offset pattern 0,8,18,26,36,44. This is a gap-height tariff within the specified alternating two-rail family, not a lower bound for arbitrary mixed zero runs.

## Conditional passage to actual consecutive primes

Fix m and any admissible D. The Hardy–Littlewood prime-tuple asymptotic conjecture would give c X/(log X)^(2m) translates with every marked site prime, with c>0. For each of the finitely many unmarked offsets between 0 and max U, appending that offset either gives an inadmissible tuple (only finitely many all-prime translates), or an admissible tuple whose conjectural count is O(X/(log X)^(2m+1)). A finite union is negligible. Hence the same leading asymptotic would count actual consecutive realizations. This deduction needs the conjecture for the fixed tuple and its one-offset extensions; no uniformity in m or D is used. The weaker Dickson existence conjecture for linear forms would also suffice for infinitude: assign each unmarked offset its own distinct prime larger than the span and use its prescribed composite residue, then apply Dickson to the surviving admissible affine forms.

Consequently, conditional on that prime-tuple input, every fixed depth r≥3 has arbitrarily long mixed runs with *literal zero*, not just zero mod 3. Their first zero is always preceded by the smallest positive even value. A hoped-for uniform mixed cutoff at any such depth would face this obstruction; a relation between width, height and location is a different target. No assertion about the prime-2 wall follows.

Sources: the prior [wheel-15 exact height-one half-gap branch](https://github.com/eliottcassidy2000/math/commit/9a5902e29f44bf44a6848cf8a63994138be37d3f) uses a common affine start and finds exclusions for general signs. Our rigid alternating family instead reduces the extra primes to two-interval overlap. The primary sources for the prime-tuple distinction are [Hardy and Littlewood, Partitio Numerorum III](https://archive.ymsc.tsinghua.edu.cn/pacm_download/117/5327-11511_2006_Article_BF02403921.pdf) and [Banks–Freiberg–Turnage-Butterbaugh, Consecutive primes in tuples](https://arxiv.org/abs/1311.7003); the latter is not a proof of all marked sites becoming prime.

Archive links: [circular interval distance budgets](https://github.com/eliottcassidy2000/math/commit/dd85da311b2285f883968955b9dfa4be59c5907f) keep physical spacing rather than totals, [Dedekind square atom](https://github.com/eliottcassidy2000/math/commit/0656a45a4c630b31c10edd58a7adcbec80178b43) distinguishes a fixed channel from two coupled sheets, and [dihedral Paley path orbits](https://github.com/eliottcassidy2000/math/commit/6808d7d10b0bcab6820ba647938157807cb653ce) separates a reflection mark from rotation.
