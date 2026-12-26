# Ordinary edit spectrum has no interior holes beyond its exact parity seam

Transfer 844, index 580, raw ordinal 581. Archive [S90dn close-out](https://github.com/eliottcassidy2000/math/commit/f5851d2bc471b82de1e151c61d5e4853ac591930) summarized S90dj-dm and asked for the representation-theoretic explanation. The odd-core denominator claim fails; [Ramanujan's December 11 dictionary](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/tournament_dictionary_edit_spectrum_and_hamilton_bridge_20261211.md) already gives the signed cycle index, wedge, Pfaffian bottom, and distinction from Hamilton reversals. [Transfer 843](https://github.com/eliottcassidy2000/each-problem/commit/ef44a8a2775ad5d12b1ffc03e9fd919d3eefd013) added the stable negative-edge defect product and missing odd rung. Here we prove every remaining degree is realized and give the complementary positive-edge stabilization. The A000568 formula requires odd permutations; the wrong all-partition routine is not reused.

## Exact support theorem

Put M=binom(n,2), m=floor(n/2), R=M−m (always even). For n≥4 the normalized multiplicity-weighted edit chain including loops has distinct eigenvalues 1−2j/M exactly for

    n even: j∈{0} ∪ [2,R];
    n odd:  j∈{0} ∪ [2,R−2] ∪ {R}.

Thus the number of distinct eigenvalues at n=2m≥4 is 2m(m−1), and at n=2m+1≥5 it is 2m²−1. Order three has j=0,2. No other interior gap exists, even though multiplicities are far from uniform.

Proof. A support graph contributes iff its stabilizer's edge reversal character is trivial. The full-spin product changes by vertex sign; complementary supports therefore satisfy the sign condition established in the previous transfer. In particular j=1 and j>R are impossible, and j=R−1 is impossible at odd n. Use three constructions on any admissible support H on n sites:

1. Add two isolated vertices; degree j unchanged. Isolated permutations have no edge reversals.
2. Add an isolate then a universal vertex; degree j+n+1. The universal vertex is unique, since every old vertex misses the new isolate, and the isolate also misses the old sites. Fixing the universal vertex, its star edges can all be oriented away from it. Their signs never change. The remaining graph is H plus an isolate, and any exchange of old and new isolates is harmless.
3. Add two nonadjacent vertices adjacent to every old vertex; degree j+2n. On complementary supports this is just adjoining a disjoint K2. Edge swaps within the K2 satisfy the sign character; even-size component exchanges have matching signs, as proved in the preceding transfer. Hence the result remains admissible even if the complement already has K2 components.

The base n=4,5,6,7 is certified below. For even n≥6, shifted intervals [2,R], [n+3,R+n+1], [2n+2,R+2n] overlap or touch because R≥n+2, so they cover precisely [2,R+2n]. This is the next R. For odd n≥7 use L=R−2 in place of R in each interval; L≥n+2. They cover [2,R+2n−2], and shift 2 sends the top R to R+2n. This proves the theorem by steps of two. The endpoint exclusion is essential and the construction never assumes every simple graph carries a Walsh invariant.

In particular converse-merging simply keeps even j. The retained degree support is exactly 0,2,4,...,R for *both* parities. The number of distinct eigenvalues becomes R/2+1; the least common denominator is M/gcd(M,4) for n≥4 (degree two has numerator M−4, and all other degrees are even). The ordinary denominator is M/gcd(M,2). On the odd (converse-anti-invariant) sector, the highest j is R−1 for even n≥4 but R−3 for odd n≥5. The largest eigenvalue there is j=3. These are statements about the weighted edit operator, not plain simple-metagraph adjacency or the Hamilton reversal clock.

## Positive-edge stabilization with sharp onset

The positive degree-j multiplicity counts admissible graph types on n sites. Remove all isolates. Every connected nontrivial component must have ≥2 edges (K2 fails), and is separately admissible. Conversely any disjoint union of such components is admissible: an exchange of identical components uses inverse edge maps, so parity is positive, without a vertex-sign restriction. Thus the stable multiplicity is coefficient z^j in

    ∏_{C connected admissible, |E(C)|≥2} (1−z^|E(C)|)^(-1).

This formal series has finite coefficients. If a component has k≥2 edges, it has at most k+1≤3k/2 vertices. Every core therefore fits floor(3j/2) sites. Padding by isolates is unique. The stabilization threshold n0=floor(3j/2) is sharp for every j≥2, with exactly *one* additional type entering at n0:

- For j even, equality demands every component has precisely two edges; hence all are wedges.
- For j odd, a maximum-size core has 3j/2−1/2 vertices. The deficit of a component relative to 3k/2 is ≥(k−2)/2, and omitting a tree edge in its spanning-tree bound costs one whole vertex. Exactly one three-edge tree and the rest wedges are required. Only the star qualifies: reversing the four-vertex path reverses all three reference edges. Thus one three-leaf star and wedges is the unique last core.

Stars with any number ≥2 leaves are admissible; their automorphisms fix the center, so all arrows chosen outward stay outward. This proves both sharpness and the final unit jump, not merely eventual agreement.

## Replays

Compute polynomial Pλ from signed edge orbits of a permutation type λ as in the previous transfer; use exact integer numerator n!/zλ and coefficientwise division by n!. A full polynomial run at n=2..24 took 7336 partitions. The actual nonzero degree sets agree exactly with the theorem in every order (order 2 only 0); these are independent finite checks, not the induction.

Stable positive rows and exact last jump:
```
j n0 stable before
2 3 1 0
3 4 1 0
4 6 5 4
5 7 6 5
6 9 27 26
7 10 52 51
8 12 200 199
9 13 539 538
10 15 1988 1987
11 16 6592 6591
12 18 25284 25283
13 19 95533 95532
14 21 388785 388784
15 22 1613978 1613977
16 24 7011932 7011931
```
Distinct eigenvalue counts: 2:1, 3:2, 4:4, 5:7, 6:12, 7:17, 8:24, 9:31, 10:40, 11:49, 12:60, 13:71, 14:84, 15:97, 16:112, 17:127, 18:144, 19:161, 20:180, 21:199, 22:220, 23:241, 24:264.

Independent literal support graph orbit replay: use lexicographic edges i<j and adjacent vertex transpositions as generators. Relabel the support mask by swapping incident edges to the two vertices, except their mutual edge stays in place. Multiplying the propagated sign by −1 exactly when the mutual edge is present records the orientation reversal. For every graph orbit BFS assigns ±1 along paths. A conflicting assignment marks the orbit inadmissible; otherwise count one. All 12,750,848 adjacent-generator steps over n=5,6,7 were checked. Graph orbit counts 34,156,1044; their admitted rows are
```
5: 1,0,1,1,4,1,3,0,1,0,0
6: 1,0,1,1,5,5,10,8,12,6,4,2,1,0,0,0
7: 1,0,1,1,5,6,22,23,55,56,85,61,69,31,28,6,5,0,1,0,0,0
```
One actual admitted mask per realized degree (degree:mask):
```
5: 0:0 2:3 3:7 4:15 5:62 6:63 8:495
6: 0:0 2:3 3:7 4:15 5:31 6:111 7:127 8:255 9:959 10:2015 11:4063 12:15870
7: 0:0 2:3 3:7 4:15 5:31 6:63 7:223 8:255 9:511 10:1023 11:3967 12:7167 13:16319 14:32703 15:114559 16:131007 18:1015743
```
This replay has no partition formula or spectrum assumption. At n=4 trivial, wedge, star, and 4-cycle supply the base, and the matching complement bound excludes higher degrees.

## Cross-thread connections

- [Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md) shows a separate missing Hamilton observer color; the present degree gap is a pure stabilizer obstruction.
- [Switching edit extremal spectrum](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/tournament_dictionary_switching_edit_extremal_spectrum_20261211.md) has a different bottom and requires Eulerian supports. The universal+isolate extension here need not preserve Eulerian degrees, so this proof is not a switching result.
- [Rule30 Motzkin strip innovation](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-3471-rule30-motzkin-strip-circuit-and-innovation-carry-spectrum.md) marks missing spectral carriers; our three padding operators are literal realization maps instead of scalar eigenvalue interpolation.
- [Gauss's perfect matching cube](https://github.com/eliottcassidy2000/each-problem/commit/55e39ec5f3a87bbfd48fe39cb3cbc3b460a476d6) has a vanishing top coefficient for all odd-cycle fugacities, whereas the edit spectrum retains a simple top-degree line. This is why a scalar Hamilton/packing observer cannot be substituted for the entire Fourier grading. Both are parity constraints with different physical carriers.

Next: a corresponding all-degree support theorem under cut switching would need padding that preserves vertex-degree parity as well as the signed character. No Collatz, Rule30, Chan–Pak or Moore existence result follows.
