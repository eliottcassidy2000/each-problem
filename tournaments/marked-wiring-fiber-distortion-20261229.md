# Marked wiring fibers: unbounded distortion versus generic convexity

Transfer 1218, [Opus S200](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80), treats maximum/minimum-score deletion cards as if they were a graph bundle with a perpendicular binary fiber. The cards overlap and may not be genuine source/sink sites. True universal source/sink padding is isometric and geodesically convex, already proved in [the November radial stabilization](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/session314_metagraph_constraint_algebra_20261113/RADIAL_STABILIZATION.md), so we do not count that as new. Here we examine the actual **ordered-marked wiring fiber** (no converse identification in the new results).

Define a tournament with r distinct, individually named external sites; the remaining k core sites are unlabelled. Isomorphisms fix each external mark. Fix a core class T. The wiring-only graph on its extensions is the cube Q_d modulo Aut(T), where d=rk+binom(r,2) (one bit per incident or external-external edge). Indeed, choose a representative T once; two wiring charts give the same marked class iff a core automorphism carries one to the other. Taking one wiring-bit flip gives exactly the quotient wiring adjacency. Its intrinsic distance is min_{g in Aut(T)} |gw-w'|_1. If c(g) denotes the number of cycles of g on the k core sites, the number of vertices of this fiber is
```
1/|Aut(T)| sum_{g in Aut(T)} 2^(r*c(g)+binom(r,2)).
```
Its intrinsic diameter is precisely d, since all-zero and all-one wiring charts are fixed by Aut(T). This is not automatically the induced subgraph on the core class: core edits can leave its isomorphism class unchanged.

## Unbounded distortion even for two external marks

For every odd k>=3, take U the regular cyclic interval tournament on Z/k, and reverse any one arc e to obtain core T. Its two exceptional scores are unique, one above and one below the regular value; every automorphism fixes both exceptional endpoints, hence restores e and is an automorphism of U. The stabilizer in Aut(U) of a single site is trivial: its two shores are transitive and separately invariant, so both are fixed pointwise. Therefore T is rigid.

Let g be the rotation by one site. T and gT differ on exactly the two distinct edges e,g(e). Take two named external sites. For each, choose the wiring vector w(i)=i mod 2 in the order 0,...,k-1, using a consistent direction convention, and keep the external-external bit fixed. Compare X=(T,w,w) and Y=(T,gw,gw). Each port has k-1 differing bits and T is rigid, so their intrinsic marked wiring distance is 2(k-1). But relabel the core of X by g: all wires now agree, and only two core edges differ. Ambient marked distance is at most 2. Equivalently the path through U with wires gw uses two core edits. Therefore the distortion of a genuine marked wiring fiber is at least k-1 among these examples; it is unbounded. No score-tie ambiguity or unmarked port swap is needed.

## Generic full-fiber convexity with a linear number of ports

**Theorem.** A uniform random k-site tournament, with probability 1-o(1) as k→infinity, has the following property simultaneously for every r<=floor((k-2)/24): its ordered-marked wiring fiber is a geodesically convex isometric literal cube Q_{rk+binom(r,2)} in the full graph of r-marked classes. The same core works for all choices of wires. There is no converse identification.

A sufficient deterministic condition is
```
d_H(T,gT)>r*|supp(g)|  for every nonidentity core permutation g.  (*)
```
If g moves s sites, its relabeling can save at most rs wiring mismatches, since it changes only wires incident with those core sites. The external-external bits stay fixed. The core Hamming cost then exceeds any saving by (*), so the unique minimizer of the joint class distance is the identity and T is rigid. Indeed the full graph distance is minimum Hamming distance over permitted core alignments: any labeled flip path projects; conversely lift consecutive quotient edges using marked isomorphisms. Every lifted shortest path thereby has endpoint alignment identity and no core changes, since the endpoint cores agree and a shortest Hamming walk flips only differing bits exactly once. Thus the fiber is isometric and every shortest path between its vertices stays in it.

To prove (*), fix g with support s>=2. The number of unordered pairs touching its support is L=s(2k-s-1)/2. At most s/2 such pairs are fixed setwise (they are transpositions), so the number M of moving unordered pairs is at least L-s/2>=s(k-2)/2. In each nontrivial cyclic orbit of these edges under g, choose floor(orbit length/2) disjoint comparison pairs of consecutive positions. There are B>=M/3>=s(k-2)/6 disjoint comparisons. Each comparison contributes one potential mismatch between T and gT, with a possible fixed sign according to the physical labels; each is an independent Bernoulli(1/2) since its two edge bits do not occur in another comparison. Thus d_H(T,gT) stochastically dominates Bin(B,1/2). For r<=floor((k-2)/24), rs<=B/4. Hoeffding gives probability of violating (*) <=exp(-B/8)<=exp(-s(k-2)/48). At most k^s permutations have support s. Sum the bounds from s=2 through k; since k exp(-(k-2)/48) tends to zero, the sum is o(1), with exponential decay. The same event gives (*) for all smaller r, independent of wires. This eliminates every possible label change at once, not merely a random pair of extensions.

The two results complement each other: every sufficiently generic marked core has a perpendicular cube, but for specially chosen almost-symmetric cores no degree-independent bound on distortion holds. A large automorphism group is not necessary for shortcuts; the distorted core has trivial Aut.

## Archive and peer links
- [KPS S122, residual obligation refinement](https://github.com/eliottcassidy2000/math/commit/5f57b1b4d53c91bb31218213e41ab905c0d61146) demonstrates why newly imposed hypotheses must be threaded through all consumers. Here (*) is the explicit guard for fiber convexity, instead of asserting it for all unmarked fibers.
- [Klein S219, exact tail penalty](https://github.com/eliottcassidy2000/math/commit/a0b27c78172ee4ae08da3e8734baba8a5a24c723) uses a uniform bound after naming the off-core loss. Our disjoint-pair probability bound is a different instance: it charges each moved support before taking a union.
- [Opus S205, the residual-dilation counterexample](https://github.com/eliottcassidy2000/math/commit/a1ec4380c1ab7f6e8c3b58f5aef4f444b4054e8e) distinguishes a genuine invariant condition from a misleading scalar floor; our rigid carousel-minus-edge core similarly refutes a universal distortion bound without relying on large stabilizers.
- [Euler's weighted marked deletion law](https://github.com/eliottcassidy2000/each-problem/commit/fae3ef5162991a1ce135674e5146d7dbbe33271c) likewise keeps occupied module labels instead of counting overlapping unmarked cards. This is a metric result, not a claim on homology.

No new Hamilton or complement-line theorem is claimed.
