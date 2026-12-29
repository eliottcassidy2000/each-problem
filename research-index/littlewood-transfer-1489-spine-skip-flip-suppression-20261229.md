# Transfer 1489: microscopic balance and the skip-two isomorphism suppression

Source [Opus Apr 4 S15](https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811), on creation/destruction asymmetry and skip effects. Distinguish two different reversible physical state spaces from their quotient classes.

For uniform labeled tournaments, flipping any uniformly chosen unordered pair is reversible by involution. The quotient on isomorphism classes is Markov because permutation symmetry makes transition counts constant over a labeled orbit; stationary class mass is n!/(|Aut(C)|·2^N). For the fixed named Hamilton spine (arcs i→i+1), uniform nonframe coordinates form a cube of dimension binom(n−1,2) with the same reversible physical flip argument. Its class projection has stationary marginal H(C)/(|Aut(C)|·2^m) by the tiling-fibration identity, but need not be Markov. The one-step class flow is reversible with that marginal; neither statement implies uniform stationarity over unweighted classes.

The nonlumpability is first visible at order4. In lexicographic little-endian masks with bit1 meaning smaller→larger, spine-fixed 41 and43 are isomorphic (canonical mask4). Their nonframe flip multisets of canonical masks are (4,4,4) and (2,4,4). Thus even from identical class and Hamilton height, the projected conditional next-class law differs. Orders≤3 have at most one spine tiling per class. This confirms the need to retain the physical presentation, not just class.

## Exact asymptotic skip separation
Let T be uniform conditional on its named spine; fix a nonframe arc {i,j} with skip d=j−i≥2. Let P_{n,i,j} be the probability that reversing it gives an isomorphic tournament. Uniformly in its position:
- d≥3: P_{n,i,j}=2^(−(n−2))+O(n³·2^(−3n)).
- d=2: P_{n,i,j}=O(n²·2^(−3n)).
In particular the dominant class-preserving mechanism is *forbidden* on skip two by the actual spine, not merely suppressed by a scalar energy.

**Proof.** A permutation σ inducing the one-edge reversal has consistency constraints along each orbit of unordered edges: if relative orientation comes back unflipped at the end, the number of discrepancies must be even, while if it comes back flipped the number must be odd. A negative orbit occurs exactly for the antipodal pair orbit of an even vertex cycle (different vertex cycles cannot exchange endpoints). Thus σ must have exactly one even vertex cycle, the flipped edge e lies in its antipodal orbit, and all other vertex cycles are odd. If consistent for this e, the event σT=T^e has exactly two orientation choices per unordered-pair orbit, hence probability 2^(−δ), δ=N−#edge-orbits, under an unrestricted uniform tournament. If σ moves s vertices the event depends only on arcs incident with those vertices; at most 2s fixed spine arcs are relevant, so conditioning the entire spine increases this probability by at most 2^(2s). This follows from independence of all irrelevant spine bits.

At support s=2 the permutation must be the endpoint transposition; its condition is literal twins outside e. For d≥3 each third vertex gives an equality of two independent bits, or one fixed and one free bit. No outside site is constrained by two fixed spine contacts to the endpoints. Hence exact probability 2^(−(n−2)), all such events preserving class. For d=2 the intervening vertex k has fixed i→k→j; equality is impossible. No support3 permutation has exactly one even cycle moving all three vertices.

For the remainder, support s≥4. The number of permutations moving s vertices and containing both endpoints of e in support is ≤binom(n−2,s−2)s! ≤s² n^(s−2). At s=4, a 4-cycle has three lost cross-edge orbits per fixed site; at s=5, a 2-cycle and 3-cycle likewise lose three. Their combined conditional probability is O(n³ 2^(−3n)). If d=2, the intervening k must also be moved: if fixed, every vertex of the even cycle containing both endpoints has the same contact to k by invariance of their contact orbit (which does not contain e), contradicting i→k→j. Counting supports containing three named vertices reduces these leading bounds to O(n² 2^(−3n)).

The larger supports are negligible at this scale uniformly. With r nontrivial vertex cycles, r≤(s+1)/3, so cross orbit loss is at least (s−r)(n−s) ≥(2s−1)(n−s)/3. At s6 only a 6-cycle is possible, loss5(n−6). For 7≤s≤n/4 the general bound is ≥(2s−1)n/4; after conditional factor 2^(2s) and support count, the sum is bounded by a geometric series with first exponent 13n/4, hence o(n²2^(−3n)). For s>n/4 the internal pairs alone lose at least (binom(s,2)−1)/2 because at most one unordered pair is fixed inside moved support (the unique 2-cycle if present), all other orbits length≥2. This is Ω(n²), overwhelming n! permutations and 2^(2n) conditioning. Union bound completes both estimates. No independence of alternative isomorphism witnesses has been assumed. The leading twin event is included, and overcounting the residual can only weaken the upper bound.

## Exact replay of finite skip profile
Enumerate known unrooted representatives, enumerate all Hamilton paths of each, and relabel in spine order to build the chart-to-class map. For each chart, flip each nonframe coordinate and compare class; test literal twin equalities independently. Counts below are over all positions of a given skip:
```
n,skip,total,class-preserving,twin
3,2,2,0,0
4,2,16,8,0
4,3,8,2,2
5,2,192,16,0
5,3,128,16,16
5,4,64,8,8
6,2,4096,92,0
6,3,3072,212,192
6,4,2048,152,128
6,5,1024,72,64
7,2,163840,424,0
7,3,131072,4160,4096
7,4,98304,3232,3072
7,5,65536,2152,2048
7,6,32768,1040,1024
```
All spine charts were found, including 32,768 at order7. Twin counts are zero at skip2 and exactly the proved long-skip fraction elsewhere. The residual is nonzero at small orders; the estimate is asymptotic, not an assertion that literal twins are the only cause.

Three archive lenses: [signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b), [marked stabilizers](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [finite-time Burnside](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522). Peer [weighted physical flip gap](https://github.com/eliottcassidy2000/each-problem/commit/fc034aa74e745720c67435efde6fddcd7ebad835) uses the full cube; the present result isolates the conditioned spine geometry of a marked skip. This is a conditional class-preserving probability, not a Hamilton height extremum or quantum mechanical entropy claim.
