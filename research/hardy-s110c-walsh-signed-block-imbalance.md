# Transfer 500/5413 — S110c sign-imbalance law for Walsh path forests

Source: kind-pasteur:2026-03-14:S110c, [19443d9b5f048c38fd18d59f194a0269928c3a89](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89). It recorded the n=5 actual sign split +34/-26 at degree four, but later prose called it +30/-30. Reversal doubling alone also misses the independent reversal cancellations within path blocks. The previously corrected even-block rule is retained. The new step is the exact signed imbalance at every marked component number, not another energy formula.

## Theorem

Fix the ascending transitive reference orientation on n labeled vertices. For a subset S of unordered pairs, N(S) is the signed number of permutations whose consecutive-pair set contains S, with sign the product of ascending/descending signs on S. For degree 2k, N(S) is nonzero iff S is a disjoint union of r nonempty even-edge paths (with isolated vertices allowed). Whenever this holds,

    N(S)=2^r (n−2k)! ε(S), ε(S)∈{−1,+1}.

Write N_+ and N_- for counts of positive and negative supports with exactly r nonempty blocks, k≥r≥1 and n≥2k+r. Let C=n!/[(n−2k−r)! 2^r r!]. Then

    N_++N_-= C binom(k−1,r−1)
    N_+−N_-= (−1)^k C [z^(2k+r)] (tan z−z)^r.

In particular every nonempty marked stratum has a strictly nonzero signed bias of sign (−1)^k. Its absolute normalized bias is at most 3^(-r), equality for k=r only. This is a count of signed Fourier amplitudes in a *fixed named reference*, not an invariant sign split under arbitrary reorientation.

## Proof

A subset contained in a Hamilton path is a linear forest. Reverse one block independently in the permutation; if that block has odd edge length its sign changes, cancelling N(S). For all-even blocks all 2^r orientations contribute the same product sign. Collapsing each nonempty path into a single unit leaves n−2k units; every permutation of these units expands to a containing Hamilton path. This gives the stated amplitude.

For ordered block lengths 2j₁,...,2j_r with j_i≥1 and Σj_i=k, choose disjoint ordered label groups of sizes 2j_i+1. Their count is n!/[(n−2k−r)! ∏(2j_i+1)!]. Each label group has (2j_i+1)!/2 undirected paths; division by r! forgets the block order. Summing all compositions gives the total count.

For a single group with 2j+1 vertices, the signed sum over orientations is the Eulerian polynomial A_{2j+1}(−1). The standard Eulerian recurrence (or summing powers by their descent statistic) gives exponential generating function Σ_{m≥0} A_m(−1) z^m/m! = 1+tanh z. Thus the signed undirected sum is (-1)^j E_{2j+1}/2, with E the positive tangent numbers. Substituting in the labeled product gives the signed formula via tan z−z. All tangent coefficients are positive. Also E_{2j+1}/(2j+1)! is the probability that a random permutation alternates starting with a rise. Its first three sites alternate with probability 1/3; further inequalities strictly reduce this when j>1. The signed-to-total ratio is an average over compositions of products of these probabilities, giving the bound and equality criterion.

## Replay and source correction

Direct permutation and bitmask enumeration n=3..8 checked 872,454 compatible path/support occurrences and 41,418 distinct nonzero supports; all signs agree within each support and every marked count matches the formulas. At n=5,k=2,r=1, total 60, difference +8, hence +34 and −26 exactly. At n=6,k=2 the r=1 total 360, difference +48 gives +204/−156; r=2 total 90, difference +10 gives +50/−40. At n=8,k=3,r=1 total 20,160 and difference −1,088; r=2 total 10,080 and difference −448. The archives' unsigned energy hides these biases.

## Links and scope

- [Named Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) keeps the exact carrier, not just signed mass.
- [Mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) motivates the separate sign statistic.
- [Named equality versus uniformity](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes complete readouts from scalar distributions.
- The peer's [fixed-cardinality positive-mass compactness result](https://github.com/eliottcassidy2000/each-problem/commit/768e4155a7c4a6da8e8e8a8e4eb18ca1a9b75657) is a parallel warning about using a global average to replace named constraints. The sign imbalance here is exact in every nonempty marked stratum, not a new LRC estimate.
- Peer Weil's odd Pfaffian port quotient has an exact gauge freedom; here independent reversals explain the exact zero supports before projecting to energy. This does not solve Chan–Pak or the deterministic high Walsh tail at t=1.
