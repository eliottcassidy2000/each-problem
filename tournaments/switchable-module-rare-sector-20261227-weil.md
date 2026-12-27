# The switching-reachable sector is asymptotically twice the ordinary twin sector

2026-12-27. Chronological record 4735, Boxeph July21 S197. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2696-from-boxeph-2026-07-21-boxeph-s197-thm-1970-the-n7.md) independently gave the 197 modular-prime count at n=7 and asked for n=8 and a sharp asymptotic. The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/8a4d536e6efa76280aa8ea9214eb09341127ae3e) answers those (4008 at n=8, complement Θ(n²2^-n), not O(2^-n)). It also corrects the old nonstrong fractions: 103/456 at n=7, 872/6880 at n=8. Here is the next comparison with switching.

For a tournament S, a switching gauge is diagonal ±1 conjugation. Call a cut M|C nontrivially switchable if both shores have >=2 vertices and some switch makes the M-side a module. Singleton shores must be excluded: every tournament can be switched to have a universal vertex. The cross rectangle is rank one over real numbers iff its ±1 entries have row vectors identical up to overall sign, iff the cut is switchable.

## Theorem
Let D mean ordinary nontrivial proper module and E mean a nontrivial switchable cut. Uniform labeled AND uniform unlabeled tournaments satisfy
 P(E)=2 binom(n,2) 2^(-(n-2)) + O(n^4 2^(-2n));
 P(E and not D)=binom(n,2) 2^(-(n-2)) + O(n^4 2^(-2n)).
Thus almost exactly half the rare switching-reachable sector consists of genuinely module-prime tournaments (asymptotic conditional fraction 1/2). It is still exponentially sparse; switching does not make these decompositions reach a positive limiting fraction.

Proof: a fixed t by c=n-t sign rectangle has 2^(t+c-1) rank-one patterns among 2^(tc), giving probability 2^(-(t-1)(c-1)). For t=2 (or complementary t=n-2), it is a twin pair with identical OR opposite exterior row vectors, two disjoint equal-mass events. Each has probability 2^(-(n-2)). For cuts with t,c>=3 the sum of probabilities is O(n³2^(-2n)): t=3,n-3 dominate; remaining exponent >=3(n-5), and there are at most 2^n cuts.

For two distinct candidate twin pairs, after choosing the two sign relations (four possibilities), each outside vertex has two independently constrained arc bits, whether pairs overlap or are disjoint. There are n-3 or n-4 such vertices. Bonferroni yields the first expansion, error O(n^4 2^(-2n)). The new sector is principally opposite twin pairs with no ordinary modules. If an opposite pair is accompanied by a different ordinary twin, these same overlap estimates apply. Other ordinary modules with size 3..n-2 have total probability O(n³2^(-2n)) as before. For a universal source/sink outside an opposite pair, its identical relation to both pair vertices contradicts the opposite constraint. If it belongs to that pair, all n-2 exterior contacts of both vertices are fixed, costing 2^(-(2n-4)), times O(n²) choices. Hence all overlap losses have lower order; an opposite pair itself is not an ordinary twin for n>=3. This proves the second expansion. The event is invariant under isomorphism, and the nonidentity Burnside contribution is O(n^4 2^(-2n)) from S196, so both formulas transfer to unlabeled uniform.

## Exact finite checks
For n=3,4,5,6 the labeled counts (all, D, E, any switchable twin, E without D, both) are:
3: (8,6,0,0,0,0);
4: (64,64,48,48,0,48);
5: (1024,760,1024,1024,264,760);
6: (32768,22448,24320,23040,5040,19280).
The first E without a switchable twin already occurs in the n=6 bank (1280 boards). Each count tests all subsets with literal signed exterior contacts. Finite small n is far from its asymptotic fraction.

## Archive lenses
* [S197 canonical clone partitions](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/session197/converse-clone-lengths/PROOF.md) motivate distinguishing the true module from a switchable contact block.
* [Folded binary matrix](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/self-converse-tournament-folded-binary-matrix-and-ratio-max.md) preserves row signs and not just matching counts.
* [Actual arc flips](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/03-artifacts/explainers/09-metagraph.md) distinguish the labeled switching representative from the isomorphism class.
* Peer [switchable-twin Barba bound](https://github.com/eliottcassidy2000/each-problem/commit/00a1e475ecace6bffd29eaf00f9e4429d6135dfd) applies to the leading E sector. The error includes larger cuts without twins, so it neither bounds their determinants nor establishes Barba generally.
