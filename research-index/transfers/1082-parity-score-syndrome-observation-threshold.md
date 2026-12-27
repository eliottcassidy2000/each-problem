# Pass 1082: actual score parity code, sharp raw-read threshold, and the analytic monodromy audit

Source [Kind-Pasteur 2026-03-22 S20ba](https://github.com/eliottcassidy2000/math/commit/41b8068f0680795be7771abd37aeed6de16f6ca5), manifest index 818 raw 819. The archived "grand dictionary" proposes exact equivalences between integer scores, code syndromes, lattice paths and modular monodromy. There are real structural links, but the claimed universal identifications fail. Below is a sharp coding-theoretic observation bound plus the actual monodromy of its stated hypergeometric equation.

## 1. The genuine parity syndrome and dual code

For n vertices, M=binom(n,2), take x_ij∈F₂ equal to 1 when i→j for i<j. The *named integer* score is affine in the signed incidence matrix over Z. Its reduction modulo two is an affine binary syndrome

    S mod 2 = Bx+c,

where B is the unsigned vertex-edge incidence matrix over F₂ (ones at both endpoints) and c accounts for the reference all-zero orientation. It has rank n−1 (a spanning tree is independent and the total row sum is zero), so each admissible parity vector has exactly 2^(M−n+1) labeled boards, uniformly under fair input. The kernel is the binary cycle code and its dual is the cut code consisting of δ(U), the set of edges crossing a vertex subset U. These are literal cosets; the exact integer score fibers are not binary linear cosets.

For any fixed revealed edge bank K, the conditional expectation given (parity syndrome, raw x_K) keeps precisely those Walsh characters whose supports are in the F₂ span of the cut code and coordinate vectors of K. Proof: uniform solutions of the affine linear constraints form a coset; summing a character over its kernel vanishes unless the character annihilates that kernel. Thus a support F is retained iff F=δ(U) xor T for some T⊆K. Without the syndrome, only F⊆K survive. The change in explained variance is the sum of squares of precisely the additional retained coefficients. This is a genuine information statement, not an error-correction rate inferred from a regression.

For the arc data itself, if |K|≤n−2 then no nonzero cut is contained in K (the cut-code minimum nonzero weight is n−1); hence x_K and the named parity syndrome are independent under fair input. Even stronger utility distinctions arise for H.

## 2. Sharp mixed observation threshold for the Hamilton mean

Let H count directed Hamilton paths. Its normalized Walsh coefficients for nonempty supports are nonzero precisely for linear forests in which every nontrivial component has an even number of edges. See [pass 1070](https://github.com/eliottcassidy2000/each-problem/commit/b3f73edba8764ec09affc7151841b52c3840a25b) for the contraction and sign-reversal proof. For n≥4, the minimum Hamming distance between a nonzero cut and such a support F is exactly n−3.

To prove it, take cut shores of sizes k and n−k with 1≤k≤n/2. If k=1, F uses at most two edges at the marked vertex, so the symmetric difference has ≥n−3 edges. Equality is attained with a cut star and a two-edge wedge centered there. If k≥2, F uses at most 2k cut edges, since each small-shore vertex has degree ≤2. Hence

    |F xor δ(U)| ≥ k(n−k−2) ≥ n−3,

where the last difference is (k−1)(n−k−3)≥0 for n≥5. At n=4 the cut of type 2+2 has four edges and F has at most two edges (even total, forest), so the distance is ≥2>n−3.

Consequently, for *every* fixed raw arc bank of at most n−4 bits,

    E[H | parity syndrome, x_K] = E[H | x_K].

At n−3 raw edges, the identity first fails: take K as n−3 edges of one vertex star, leaving exactly two unobserved star edges. Their two-edge wedge is a nonzero H character not contained in K, but is the symmetric difference of the full star cut and K. It is recovered by the parity-plus-raw read. Orthogonality ensures a strictly positive explained-variance gain. This is a sharp threshold for gaining any extra Hamilton mean information, not reconstructing H itself.

There is a simple structure at the threshold. For n≥7 the bound in the multi-vertex-shore case is strict (n−k≥4), so only star cuts can be at distance n−3. Equality there requires F⊆δ(U), |F|=2; its symmetric difference with the cut is exactly the remaining star edges. Thus at |K|=n−3 the parity vector adds information **iff** K is a star subset. In that case it adds exactly one previously invisible wedge coefficient. In H/μ units that coefficient has magnitude 2/(n)_2, so the incremental explained variance is exactly 4/(n)_2². The same star-only statement holds n=6: k=2 bound >3; for k=3 a forest has at most four edges of its nine-edge cut, so distance >3. At n=5 extra 2+3-cut witnesses occur; the sharp universal threshold remains n−3. At n=4 the extra wedge supports can be multiple for a one-edge bank, because the single coordinate belongs to two stars. The stated exact gain is only for n≥6.

This is a static fair-input theorem for fixed raw banks. Adaptive selection can change the query model; no extension to arbitrary adaptive banks is assumed.

## 3. Exact small code-distance census

Enumerate every nonempty subset of unordered edge coordinates at n4..7; retain precisely linear forests with even nontrivial components via edge count, component size, maximum degree and absence of cycles. Compare each support with all 2^(n−1)−1 nonzero cuts. The counts at minimal distance are pairs (support, cut), with cuts counted once modulo complements.

| n | nonempty even-block linear forests | min distance to cut | pairs attaining min distance |
|---:|---:|---:|---:|
| 4 | 12 | 1 | 12 |
| 5 | 90 | 2 | 90 |
| 6 | 510 | 3 | 60 |
| 7 | 4515 | 4 | 105 |

At n≥6 the observed number equals n·binom(n−1,2), representing exactly one choice of center and wedge. The all-order proof above establishes the threshold regardless of brute-force size. Compare [pass 1071](https://github.com/eliottcassidy2000/each-problem/commit/cf5adb88d055da4b11b8de9e18d5f11bfdb8f0f1): the fixed raw-only bank has an exact variance-loss bound, and this sharper threshold says when adding the binary syndrome first changes the observer.

## 4. The actual hypergeometric monodromy (not PSL(2,Z))

The source's scalar identity is true:

    2F1(1/2,1;1;z) = (1−z)^−1/2.

Its ODE is also correct: z(1−z)y''+(1−5z/2)y'−y/2=0. But the monodromy of this reducible equation is not the modular group. Reduction of order using y1=(1−z)^−1/2 gives as independent second solution

    y2 = y1 log((1−t)/(1+t)),  t=√(1−z).

Indeed the order-reduction integrand exp(−∫P dz)/y1² equals 1/[z√(1−z)], whose integral is the displayed logarithm. Choose a basepoint 0<z<1, positive t, with the real branch of the logarithm there. A loop around z=0 fixes y1 and sends y2→y2+2πi y1 because the logarithm is log(z/4)+O(z) near zero. A loop around z=1 sends t→−t; near t=0 the log is an odd analytic function, so y1→−y1 and y2→y2. In the basis (y1,y2/(2πi)), the two generators are an order-infinite unit translation and a reflection. Their conjugation relation is RUR=U^−1; the resulting group is infinite dihedral, as seen directly on the line of logarithm translations. The same infinite dihedral group remains projectively (no nontrivial scalar among these elements). On the distinguished algebraic solution alone the monodromy is just the order-two sign action, as discussed in [pass 1078](https://github.com/eliottcassidy2000/each-problem/commit/614a8d7dbc992d1843ff979a7629b7e5dc9bdb8a).

The fundamental group of a thrice-punctured sphere is free on two generators, not PSL(2,Z); the latter has torsion relations. Neither monodromy group above supplies a modular action on tournament primes. The actual linear code and the actual ODE group are two distinct mathematically grounded links replacing the proposed equivalence.

## 5. Other audited dictionary entries

The additive staircase product enumerates the stated weighted proxy, not the exact Hamilton distribution when several bits interact. Earlier [transfer 1066](https://github.com/eliottcassidy2000/each-problem/commit/8fa5f4fb66b71801a07ce01078cc1ed26309a11a) separates its exact entropy from the size-biased actual Hamilton-path tiling law. E H=n!/2^(n−1) is an expectation, sometimes noninteger (3/2 at n3), so it cannot be the cardinality of the proposed coset space. The exact run/return and sorted Landau score transformations are useful combinatorial models, not a blanket RSK or representation-character identification. The correct neutrality criterion is oriented score difference exactly 1, not absolute difference ≤1; the two endpoint outside degrees are independently Bin(n−2,1/2), not full outdegrees sampled independently.

## Cross-links

- [Binary cut/cycle split even-order warning](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) preserves the distinction between affine integer scores and binary incidence.
- [Walsh mixed-sign quartic mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) motivates retaining literal supports in the observer code.
- [Marked cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) explains why a fixed star cut acts differently from other cuts.
- [Peer's finite-register score gap grid](https://github.com/eliottcassidy2000/each-problem/commit/b3b4dda8e25f1165e355f2e7322a5b6e9ab15728) keeps actual realizability separate from rank.

Next test: for higher Hamilton moments, what is the sharp number of raw edge reads needed in addition to the parity syndrome, and can adaptive read selection beat the fixed-bank threshold? Searches across abstract-structures, numerology, translations and each-problem for the joint syndrome-bank threshold and monodromy gave no indexed matches. No general algebraic equivalence or unrestricted Chan–Pak claim.
