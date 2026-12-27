# The reduction DAG has a second, much larger composite stratum

2026-12-27. Chronological record 4734, Boxeph July21 S196. [Archived source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2694-from-boxeph-2026-07-21-boxeph-s196-thm-1955-which-is.md). The 353 strong classes at n=7 were labeled strong primes in the order-join sense. The proposed finer modular-decomposition question is answered here.

A proper nontrivial module M is a subset of size 2..n-1 whose vertices have identical relations to each outside vertex. Its contraction is a smaller tournament; replacing the contracted vertex with T[M] reconstructs T. Thus a strongly connected tournament can still have a smaller modular founder.

Exact isomorphism census:
 n | all | strong | module-prime | strong composite
 2 | 1 | 0 | 1 | 0
 3 | 2 | 1 | 1 | 0
 4 | 4 | 1 | 0 | 1
 5 | 12 | 6 | 3 | 3
 6 | 56 | 35 | 15 | 20
 7 | 456 | 353 | 197 | 156
 8 | 6880 | 6008 | 4008 | 2000

n=7: 156/353 strong classes are still obtainable by proper modules, so the prime interior is 197/456 rather than 353/456. The archived two circulants at n=7 are prime (but prime status and circulant status are independent notions). The source's order-join factor formulas remain correct. Independent generation from smaller representatives: append one vertex with every 2^(n-1) contact word; canonicalize by lexicographic minimum adjacency bits under permutations respecting sorted outdegrees; test SCC by forward/reverse reachability, and test every subset against the module criterion. All known total counts above agree. This does not assert uniqueness of arbitrary recursive decompositions.

## Asymptotic theorem
For a uniform labeled n-tournament, as n->infinity,
  P(nontrivial proper module) = (binom(n,2)+n) 2^(-(n-2)) + O(n^4 2^(-2n)),
  P(not strong) = n 2^(-(n-2)) + O(n^4 2^(-2n)),
  P(strong but decomposable) = binom(n,2) 2^(-(n-2)) + O(n^4 2^(-2n)).
The same expansions hold for a uniform unlabeled isomorphism class. Thus modular refinement recovers a substantial finite stratum (e.g. 156 strong classes at seven sites), but almost all tournaments of large order are genuinely module-prime. Conditional on having a module, the proportion of strong composites tends to 1, with nonstrong proportion asymptotic 2/(n+1).

Proof. A named t-set is a module with probability 2^(-(t-1)(n-t)). For t=2 the expected count is binom(n,2) 2^(-(n-2)); these are twins. For t=n-1 the outside vertex is universal source or sink, expected count n 2^(-(n-2)). The sum t=3..n-2 is O(n^3 2^(-2n)): the endpoint t=3,n-2 bounds are immediate; the remaining exponent is >=3(n-4), and there are at most 2^n subsets. Inclusion-exclusion overlap of two different twins costs O(n^4 2^(-2n)): for overlapping pairs the outside n-3 vertices have at least two independent equalities each; for disjoint pairs the outside n-4 vertices likewise. Two distinct universal vertices (or a universal vertex plus twin) require at least 2n-O(1) independent arc constraints. At most n^4 choices. A nonstrong tournament has a directed cut (take initial SCC); the size-one cuts give the universal vertices, and all cuts with both shores >=2 cost O(n^3 2^(-2n)) by sum binom(n,t)2^-t(n-t). Hence the labeled expansions.

For unlabeled uniform distribution, apply Burnside to the invariant event as well as the entire set. A nonidentity tournament automorphism has only odd cycles (an even cycle gives a pair whose orientation is reversed by a power). If its support is s>=3, among unordered pairs touching the moved set no orbit can have length <3. The orbit deficit is therefore at least
  (2/3)[s(n-s)+binom(s,2)] = s(2n-s-1)/3.
The number of permutations of support s is at most n^s. The s=3 contribution is O(n^3 2^(-2n)), and s=4 is impossible. For 5<=s<=n/2, use the exponent >=s(n/2-1/3) and a geometric sum, hence smaller than O(n^4 2^(-2n)). For s>n/2, total permutations at most n! and the exponent is Ω(n^2). Thus the nonidentity normalized Burnside contribution is O(n^4 2^(-2n)), also bounding its arbitrary invariant-event restriction. The two uniform probabilities differ by at most this amount, so all displayed leading terms persist.

## Archive connections
* [S193 order-join reduction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2683-from-boxeph-2026-07-21-boxeph-s193-thm-1862-order-jo.md): its atom boundary is strong connectivity rather than modular primeness.
* [Module-context profile](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/research/tournament-module-exact-universal-weighted-path-cover-profile.md): a modular founder retains multiple visit registers, unlike an ordinal join.
* [Rare symmetry incidence sectors](https://github.com/eliottcassidy2000/math/blob/a65e152f029df8e27e130df5f88d19cc7e73f83a/05-knowledge/results/metagraph_self_converse_rare_symmetry_sectors_20261210.md): the Burnside correction is genuinely lower order than the twin stratum.
* The peer's [switchable-twin Barba upper bound](https://github.com/eliottcassidy2000/each-problem/commit/00a1e475ecace6bffd29eaf00f9e4429d6135dfd) involves a related but larger switched class. Ordinary modules and switching twins need separate counts; no general Barba result follows.
