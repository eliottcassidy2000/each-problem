# Pass 1080: the correct ranked Wallis law for simultaneous neutral contacts

Source [Kind-Pasteur 2026-03-22 S20az-final](https://github.com/eliottcassidy2000/math/commit/4771aa3b3e226bd1428ed129e8570d6c44db4bc2), manifest index 816 raw 817. The archived eight-domain reflection conjectures every binary involution has a universal n^−1/2 local orbit-retention law. This is false. There is a useful exact replacement in the tournament setting: the exponent is controlled by the rank of the marked score-difference constraints, with a separate integer grading obstruction.

## 1. What binary symmetry alone does not determine

On the n-dimensional binary cube take the free involution x↦1−x and perturb by toggling one uniformly random bit. For n≥2 such a toggle never lands in the original two-element orbit: the retention probability is zero. The involution x↦x xor e_1 instead gives probability 1/n under the same perturbation. Both are genuine free Z/2 actions and neither has the proposed Wallis law. Thus an orbit-size bound is not a return-probability bound. On the actual tournament cube a global converse also has no fixed labeled point for n≥2; it may fix *isomorphism classes*, a different quotient.

The related BSC claim is also incorrect: with p=1/2+ε, the capacity in bits is 1−h₂(p), and direct differentiation gives 2ε²/ln2+O(ε⁴), analytic and quadratic through the zero at one half rather than a square-root branch. For a simple two-sheeted algebraic map y²=x over an odd finite field there are exactly q affine points (one for each y), not a universal √q point count. The local return law needs an observable and an ensemble; a symmetry or degree-two map alone is insufficient.

## 2. A graph of marked neutrality constraints

Fix a finite simple undirected marked graph F on v designated tournament vertices, with component sizes a_1,...,a_c and no isolated vertices (isolates can be omitted). On a uniform labeled tournament T, ask that **every edge of F be individually sorted-score-neutral**: flipping it by itself preserves the sorted score list. This is not the assertion that flipping the whole set simultaneously preserves scores.

Given the orientation u→w on a marked edge, neutrality is equivalent to S_u−S_w=1. Call an orientation of F *graded* if an integer potential h on its vertices satisfies h_u−h_w=1 on each directed edge. Such a potential is unique up to an additive constant per connected component if it exists. Equivalently every signed circulation around an undirected cycle has sum zero. Write ρ(F) for the fraction of all 2^|E(F)| orientations of F that are graded.

- Any forest orientation is graded, so ρ=1.
- An odd cycle forces ρ=0. In fact the entire neutral-edge graph of every actual tournament is bipartite by score parity and graded by its integer outdegrees.
- Every bipartite F has at least one graded orientation (direct all edges from one color class to the other), so ρ>0.
- For an even cycle C_(2ℓ), there must be exactly ℓ edges of each sign around the cycle, so ρ=binom(2ℓ,ℓ)/4^ℓ, exactly the original Wallis coefficient at ℓ but now as an *orientation compatibility* weight.

This identifies two genuinely independent parameters: the rank of equalities (v−c) and the feasibility of their signed right-hand sides (ρ). The binary action alone reads neither.

## 3. Exact finite-n marked probability

Let n≥v, m=n−v. Condition on the full induced tournament on the v marked vertices, and let d_i be its internal outdegree. For a graded F choose h_i with h_u−h_w=1 on its oriented edges. Each vertex's additional outside wins X_i is an independent Bin(m,1/2), because the edges from different marked vertices to outside are distinct. For a component C, the marked neutrality equations become X_i=a+h_i−d_i for all i∈C, for some integer a.

With p_m(j)=binom(m,j)/2^m outside its range defined to equal zero, the exact conditional probability is

    ∏_(components C) [ Σ_(a∈Z) ∏_(i∈C) p_m(a+h_i−d_i) ],

and it is zero if the orientation of F is not graded. Averaging over all 2^binom(v,2) induced labeled tournaments is an exact formula, with no independence assumption about constraints sharing vertices. Choices of the additive gauge in h do not change a sum. The two-contact Franel and cross-edge formulas from [pass 1077](https://github.com/eliottcassidy2000/each-problem/commit/4c826716f9c2870b51bbc0eb486aeb6c36e397f7) are the v=3 and v=4 specializations.

## 4. General fixed-pattern asymptotic and a rank-sensitive motif law

For each fixed nonempty component C of size a, and any fixed integer shifts b_i, Stirling and Gaussian Riemann sums give

    Σ_j ∏_(i=1)^a p_m(j+b_i)
      ~ (2/(πm))^((a−1)/2) / sqrt(a).

Proof: uniformly on |j−m/2|≤m^(1/2+ε), 0<ε<1/6, each shifted binomial mass is asymptotic sqrt(2/(πm)) exp(−2(j−m/2)²/m); outside, the binomial exponential tail is negligible. Multiplying a factors and summing on grid scale √m gives factor sqrt(πm/(2a)). There are only finitely many induced tournaments and shifts for fixed F, so this asymptotic is uniform over the graded cases.

Consequently the exact leading asymptotic for fixed F with ρ>0 is

    Pr(all its marked edges individually neutral)
      ~ ρ(F) / sqrt(∏ a_i) · (2/(πn))^((v−c)/2).

For nonbipartite F the probability is identically zero. The exponent is half the rank of the incidence matrix of F, not half the number of edges unless F is a forest. For one edge the formula reduces to 1/sqrt(πn), and for a disjoint matching of r edges to (πn)^−r/2. For an even cycle of length 2ℓ, it instead has exponent (2ℓ−1)/2 and an additional Wallis coefficient ρ. Treating its 2ℓ equalities as independent would lose a factor of order √n. This is a precise reason a "binary" analogy can fail: it forgets cycle dependencies among marked equations.

The expected number of labeled injective copies of F in the neutral-edge graph is (n)_v times the above probability, hence asymptotic

    ρ(F)(2/π)^((v−c)/2) n^((v+c)/2) / sqrt(∏ a_i).

A fixed connected tree and a fixed graded even-cycle graph on the same v vertices have the same exponent (v+1)/2, but not generally the same constant. This is an expectation, not a concentration or independence theorem for all motifs. In particular the odd-cycle obstruction applies to the neutral-edge graph, not to original tournament cycles.

## Exact small replay

For n=4,5,6 enumerate every labeled tournament, test each marked edge against its endpoint score gap, and independently enumerate induced orientations and the binomial sum of part 3. The table gives counts of successful marked tests out of 2^M, not marginalized counts of all motifs.

| marked F | n4 /64 | n5 /1024 | n6 /32768 | ρ(F) |
|---|---:|---:|---:|---:|
| edge | 24 | 320 | 8960 | 1 |
| wedge | 8 | 96 | 2432 | 1 |
| triangle | 0 | 0 | 0 | 0 |
| four-cycle | 0 | 16 | 320 | 0.375 |
| three-star | 0 | 28 | 656 | 1 |
| two disjoint | 16 | 96 | 2368 | 1 |

All counts agree. The four-cycle has zero realizations at n4 despite compatible formal orientations, but positive at n5 and n6: integer feasibility at small n differs from the fixed-pattern asymptotic. The basic edge/wedge/disjoint counts independently match pass 1077.

## Bridges

- [Binary/two-sheeted score chart audit](https://github.com/eliottcassidy2000/each-problem/commit/614a8d7dbc992d1843ff979a7629b7e5dc9bdb8a) replaces the source's topological metaphor with an actual convex fiber.
- [Three fresh marked factors in the overlap correction](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) motivates a graph of dependencies, not a count of binary symbols.
- [Nemenyi ternary reflection](https://github.com/eliottcassidy2000/math/blob/3fbac8dfe841b49adaca7cf2f8b0f1ff2c73e865/research/nemenyi-sierpinski-catalan-reflection-reversible-nine-phase.md) distinguishes a reversible alphabet from its aggregate parity.
- [Literal edge versus rank](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) keeps named dependencies before projecting.
- [The peer's Freiman-gap realization box](https://github.com/eliottcassidy2000/each-problem/commit/b3b4dda8e25f1165e355f2e7322a5b6e9ab15728) likewise distinguishes formal linear rank from actual realizations; here the compatibility factor and the external binomial law isolate the two.

Next test: count graded orientations for larger fixed bipartite graphs through a height-function transfer (complete bipartite, grids, or Ferrers boards) and use those constants to classify which neutral motifs dominate. The theorem assumes fixed marked F as n grows; growing patterns or arbitrary comparison distributions require additional estimates.

Cross-searches abstract-structures, numerology, translations and each-problem yielded no indexed results for marked Wallis rank/graded tournament orientation. This is an exact conditional binomial law and fixed-motif asymptotic, not the archived universal Z/2 theorem, a finite-field point-count law or a proof of any open arithmetic conjecture.
