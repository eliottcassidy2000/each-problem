# GS reflection code: distance, decoding, and the missing syndrome

Source: [S76](https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3). The pin grid has M=binom(n−1,2) sites, f=floor((n−1)/2) reflection-fixed sites and p=(M−f)/2 pairs. The archival enumerator is correct. Its asymptotic rate is 1/2, not 0.6.

## Exact ambient distance partition

For a binary pin chart x define s_j=x_i XOR x_{rho(i)} on each reflection pair. The distance to GS is exactly |s|: every mismatched pair requires precisely one change, and matched pairs and fixed sites need no changes. Each syndrome has 2^(f+p) preimages. Thus the full distance enumerator is 2^(f+p)(1+z)^p; covering radius p, and the exact nearest-codeword multiplicity at distance d is 2^d. The joint Hamming-weight/distance enumerator is (1+u)^f(1+u^2+2uz)^p, with u marking weight. This is a physical pair register rather than a scalar weight certificate. For a uniform ambient word distance is Bin(p,1/2), independent of the freely chosen first coordinates, and conditional on distance d the mismatched labels are a uniform d-subset.

## Optimal BSC decoding

With uniform GS codewords and independent bit error probability q<=1/2, the posterior factors by orbits. A fixed bit is guessed from its observed value with success 1−q. For a two-bit repetition block, if observed bits agree take that value; if disagree the two hypotheses have equal likelihood, even with the other blocks observed. Average success is (1−q)^2+q(1−q)=1−q. Hence optimal probability of exact entire reconstruction is (1−q)^(f+p). The syndrome has independent Bernoulli(2q(1−q)) coordinates; it detects but cannot locate a single error inside its two-site pair. For q=c/(f+p), success tends to exp(−c); the physical error count and syndrome count are not interchangeable. All statements include f=0 or p=0, with empty products interpreted as 1.

## Replay

Enumerated every ambient bit string for n=3..8, 2,131,018 words, and counted sites unequal to their reflected partner. Histograms divided by the code cardinality are precisely binomial rows p=0,1,2,4,6,9. For n=8 the exact counts are 4096, 36864, 147456, 344064, 516096, 516096, 344064, 147456, 36864, 4096.

This extends Gauss's [marked component chart](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) in a different setting: component count is not the same as retaining the physical reflection label. Euler's Bernoulli factorization of a tilted shell is an analogy, not an identification of those measures. GS here is a literal repetition product; the metagraph quotient introduces separate isomorphism information.
