# S333: asymptotic enumeration of functional marked tournament charts

[Source functional trijection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/FUNCTIONAL_TRIJECTION_AND_ROOT_RETURNS.md). Its exact Burnside enumerator also gives a simple asymptotic separating the price of the carrier from the loss to relabeling.

Let m=n−1, fix the sink r, and let A_m count labelled functional carriers: each nonroot chooses one successor different from itself, with reciprocal choices forbidden. Let U_m be the number of functional marked tournament completions up to isomorphism. Then

    A_m = Σ_j (−1)^j m!/[(m−2j)! 2^j j!] · m^(m−2j)
        = (e^(−1/2)+o(1)) m^m,
    U_m = (1+O(m^-1)) A_m 2^binom(m,2)/m!.

In the first identity apply inclusion-exclusion to forbidden two-cycles. Intersections can only involve disjoint pairs, leaving m choices for each unrestricted tail. The jth normalized summand tends to (−1)^j/(2^j j!) and is dominated by 1/(2^j j!), so the limiting sum is e^(−1/2). This is a fixed factor, not an exponential cost in the number of vertices.

For the second identity use the equivariant chart to count pairs (functional carrier, arbitrary tournament on the m nonroots). For a nonidentity permutation g only odd cycle lengths can contribute. Let s be its support size; s≥3. The loss of pair-orbit exponent between its support and its fixed points is at least 2s(m−s)/3 because the support has at most s/3 cycles. On pairs internal to the support, there is no fixed pair (neither endpoint is fixed, and g has no 2-cycle), hence each orbit has length at least three. The loss there is at least 2 binom(s,2)/3. Total loss is at least s(2m−s−1)/3≥s(m−1)/3. The carrier fixed count is trivially at most A_m. Summing relative to the identity contribution, over at most m^s permutations at support s, bounds the nonidentity contribution by Σ_(s≥3)[m·2^(-(m−1)/3)]^s = O(m³2^-m). In particular the true relative error from relabeling is exponentially small. The weakened O(m^-1) above is uniform asymptotic notation, not a claimed first correction.

Consequently almost every pair in the equivariant chart is asymmetric: the union bound for any nonidentity stabilizer is the very same estimate. This does not imply that an unmarked tournament identifies its carrier; different carrier marks on the same tournament remain distinct unless related by a marked isomorphism. The chart's free-pair count is exact on each carrier; the factor e^(−1/2) comes from excluding reciprocal arcs when the carrier itself is allowed to vary.
