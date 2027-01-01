# Exact high-order finite P5 threshold under switching and vertex exchangeability

Source: [Shannon S116f](https://github.com/eliottcassidy2000/each-problem/blob/ea4f933edbf03e560d1481f659c7c30f91649863/research/archive-2026-03-15-s116f-rapidity-unanimity-switching-p5-obstruction.md) actual text read. Prompt: Nemenyi's [five-wise symmetric failure and near-top-scale question](https://app.slack.com/archives/C0CR5PHT4LR/p1798822409351379). This resolves the requested finite model near the entire edge count, NOT infinite exchangeability or the full Borel P5.

Let n≥4, M=binom(n,2); tournaments on fixed labels carry binary variables x_ij=±1 for i<j, extended antisymmetrically. For an undirected simple graph E on these vertices define its Walsh monomial X_E=product_{ij∈E,i<j}x_ij. The invariant Walsh subspace under all switches and relabelings has a nonzero degree-d direction if and only if some E of size d is Eulerian (all vertex degrees even) and every automorphism of E has orientation sign + on X_E. Necessity: a singleton switch kills odd support degree; any automorphism with minus sign kills the coefficient. Sufficiency: average X_E over all vertex permutations. Its coefficient at E is positive (all stabilizer terms have + sign), so the resulting homogeneous Walsh polynomial F is nonzero. It is automatically switch-invariant. The orientation sign of an automorphism preserving E is independent of the chosen reference directions on E.

## Maximum possible nonconstant degree D(n)

For even n≥4, D=M−n/2. For odd n≥5 the exact list is:
- n=5: D=M−6=4.
- n=7: D=M−7=14.
- n≡1 mod4, 9≤n≤33: D=M−n.
- n≡3 mod4, n≥11, or n≡1 mod4, n≥37: D=M−n+1.

Proof. Work with the complement graph H=K_n\E. For a permutation preserving H, the sign on E equals the permutation sign multiplied by the orientation sign on H, since the complete edge product transforms by permutation sign. This is a useful marked complement rule.

If n even, H has odd degrees, hence at least n/2 edges. A perfect matching attains this bound and every automorphism has the required sign: swapping endpoints of one matched edge negates BOTH signs; swapping two whole matched pairs has positive vertex parity and preserves the chosen matched-edge orientations, and these generate its automorphism group. This proves the even case.

If n odd, H has even degrees. It cannot have two isolated vertices: their transposition preserves H without any orientation sign there and has odd vertex sign. Therefore |H|≥n−1. At equality it is exactly an isolated vertex plus a disjoint union of cycles. For any such disjoint union with at most one isolate, the sign condition is equivalent to all cycle lengths being pairwise distinct and congruent to 3 modulo 4. Indeed an even cycle's rotation has odd vertex parity and preserves the directed cycle orientation; an odd cycle's reflection has vertex sign (-1)^((l−1)/2) and edge-orientation sign (-1)^l, whose product is + iff l≡3 mod4. In the latter case every rotation is even. Swapping equal odd cycles gives odd vertex sign and can preserve both cyclic orientations. Conversely for distinct allowed lengths there are no component swaps and all dihedral generators satisfy the sign requirement.

Hence n−1 must be a sum of distinct integers ≡3 mod4, each at least3. If n≡3 mod4 this first happens at n=11 (use 3 and n−4, distinct), since at n=7 one cannot use repeated 3. If n≡1 mod4, the number of such summands is divisible by four, so the first possible sum is 3+7+11+15=36, n=37; for every larger n in this class use 3,7,11,n−22. This yields all claimed D=M−n+1 cases.

For n=7, choose H=C7 with no isolate, its dihedral signs all allowed. For n≡1 mod4, 9≤n≤33, choose H comprising a 6-cycle and an (n−6)-cycle meeting in one common vertex, plus one isolated vertex. It has n edges and even degrees. The two loops have distinct lengths and the degree-four shared vertex is fixed. The automorphisms on each loop are identity or reflection fixing the common vertex. On the 6-cycle such reflection exchanges two pairs of vertices (sign +) and reverses six edge orientations (sign +). On the odd (n−6)-cycle its length is 3 mod4, so the earlier sign calculation applies. All stabilizers satisfy the requirement. For n=5 use H consisting of two triangles meeting at one vertex. The two loop reflections have the allowed sign and swapping the loops is a product of two vertex transpositions, preserving coherent cycle orientations. It has six edges. A complement with five edges at n=5 cannot work: with no isolate it is C5 (reflection forbidden); with one isolate, even degrees would force a vertex of degree4 among four nonisolated vertices, impossible. This finishes the maximum-degree proof.

## Sharp independence threshold

If an invariant law is D-wise independent fair, its every nonempty Walsh coefficient vanishes: support degrees above D cannot exist in the invariant subspace; degrees at most D vanish by hypothesis. Hence it is exactly the uniform cube.

Conversely choose a maximizing E and its homogeneous nonzero invariant orbit sum F. Its uniform mean is zero, so max F>0. Then

p(x)=2^(−M)(1−F(x)/max F)

is a probability law, nonnegative, invariant under both switches and permutations, and all subsets of fewer than D edges have independent fair marginals. At a maximizing x the full pattern is forbidden. Take a minimal forbidden restriction of such a pattern. Its size is at least D (all smaller banks fair), and each proper subrestriction has positive probability. Split it into any two nonempty disjoint proper subbanks; their marginal events have positive probabilities but their joint has zero probability. This is the stated finite P5 failure with (D−1)-wise fairness.

The two symmetries thus force full uniformity at exactly the degree D(n) threshold, and the preceding near-full fairness can still fail the finite P5 implication. This is a finite support law, not an infinite exchangeable extension. In particular it does not contradict the peer's positive fourth-trace argument for coherent infinite laws.

Archive: [quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [hidden cycle lifts](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05).
