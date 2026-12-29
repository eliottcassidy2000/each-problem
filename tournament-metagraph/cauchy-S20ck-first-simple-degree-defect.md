# First simple-metagraph degree defect: adjacent twins, not a power-law loss

Transfer 1091 from [S20ck](https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f). The archive's n=7 scorecard mixes sampled labeled and class-level blue fractions, and calls E≈V N(1-f)/2 with f approximately n^(-1/2) a general formula. At n=7 the established census gives V=456, E=4086, SC=88, merged V=272, merged E=2123 and width 15 rather than 10. The true asymptotic correction to E is exponentially small, with this sharp first term.

Let N=binom(n,2), V the number of isomorphism classes, D the degree of a uniformly chosen isomorphism class in the simple unweighted loopless metagraph. Then
`
P(D=N-1) = N 2^(2-n) + O(n^8 2^(-2n)),
P(D<=N-2) = O(n^8 2^(-2n)),
2E/V = N - N 2^(2-n) + O(n^10 2^(-2n)).
`
The leading defect is one adjacent twin pair (two sites with identical outside orientations, regardless of their mutual arc).

## Signed relabeling loss
For a permutation sigma, let c(sigma) be its number of orbits on unordered pairs. At most (1+N+binom(N,2)) 2^c(sigma) labeled boards have d(T,sigma T)<=2: specify defective pair constraints and propagate the signed orientations around all pair orbits. For a nonidentity permutation other than a transposition, the sum of 2^(c(sigma)-N) is O(n^4 2^(-2n)). Indeed at supports 3 and 4 the lost orbit bits to fixed vertices are at least 2(n-s), and there are O(n^s) choices. For 5<=s<=n/10 the loss is at least s(n-s)/2>=.45sn; the sum of n^s 2^(-.45sn) is exponentially below 2^(-2n). If s>n/10 the internal pair loss is at least s(s-2)/4=Omega(n²), beating n! witnesses. Thus the event B of such a near nontransposition relabeling has labeled probability O(n^8 2^(-2n)).

## Why the singleton twin event is exact
A transposition swaps its own arc and interchanges the pair of orientations to every other site. Its mismatch count is exactly 1+2k where k counts the outside vertices distinguishing its two sites; so distance <=2 holds exactly for a twin pair, at distance 1. For fixed pair the probability is 2^(-(n-2)). Two distinct twin pairs force event B: the product of their transpositions is a nontransposition and, by the triangle inequality and invariance of Hamming distance, moves the tournament by <=2. For a first-moment correction on the probability of exactly one twin, bound the sum of simultaneous twin probabilities by O(n^4 2^(-2n)): disjoint pairs require each outside vertex to see the two pairs uniformly and have additional cross constraints; overlapping pairs require every outside vertex to see all three identically. Either case has probability O(2^(-2n)), with at most O(n^4) candidate pairs of pairs.

Outside B the tournament is rigid (nontrivial automorphisms cannot be transpositions) and can have at most one twin pair. A loop in its physical flip neighborhood requires a near relabeling at distance one, so outside B loops occur exactly at the twin arc. Distinct flips cannot be isomorphic outside B: a relabeling would move T by <=2, and the only possible nonidentity relabeling is a twin transposition, which moves T by exactly one, whereas the effect of two single flips has even Hamming parity. Thus outside B the simple degree is N if no twin and N-1 if one twin.

## Correct sampling measure
Nonrigid class fraction is O(n^4 2^(-2n)) by Burnside: the total nonidentity fixed-board contribution excludes transpositions (an automorphism cannot reverse its own swapped arc), and each nonrigid class contributes at least one half to V-2^N/n!. Rigid classes have exactly n! labeled members, hence transfer the labeled estimates for B and the singleton twin event with relative normalization 1+O(n^4 2^(-2n)). This proves the first two displays and the expectation identity by bounding the worst remaining degree deficit by N.

This also sharpens the rare-row perturbation from [Gaussian metagraph spectrum](https://github.com/eliottcassidy2000/each-problem/commit/bcd55b2bce0ba77d7500a5f39eb1137ce36874d5). It is a physical edit statement, not a claim every near-symmetry collision is a twin. Compare the [zero-state symmetry tariff](https://github.com/eliottcassidy2000/each-problem/commit/aea6ee78f7f00aebf16cc1844957b63ceb3b34a9), where a single zero edge allows a swap to be an actual automorphism; here the ordinary binary arc instead forces a loop.

Archive roots: [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). The first physical near-relabeling defect now determines the first correction to the mean simple degree. No Hamilton image theorem is inferred.
