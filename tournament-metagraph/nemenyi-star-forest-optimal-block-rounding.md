# Exact block-rounding certificate for star-forest uncertainty graphs

Archive S138 [uncertainty graph rounding](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/rounding_graph/PROOF.md) gives arbitrary edge-order certificates and matching-support sharp constants. We extend the tractable uncertainty class to disjoint stars with arbitrary variances and binary cross orientations. There is an explicit optimal order among whole-star rounding strategies, and the dimension-sharp candidate inequality holds for all such graphs with at least one binary-isolated vertex.

Let the uncertainty graph of weighted tournament A be a disjoint union of nonempty stars with m_i≥1 edges, plus t isolated vertices. Put

    W_i=Σ_(e in star i) A_e(1−A_e),
    f_i=(1+2^(−m_i))/2, d_i=1−f_i,
    V=ΣW_i, D=Σd_i.

For a uniform independent binary rounding T, Δ=H−det(I+A)−|det A|. We use the archive's exact edge-order bound with remainder coefficient μ(J)=2^(1−r)min(I_even(J),I_odd(J)).

## Exact certificate for any whole-star order

In a star with m leaves the independence polynomial is (1+z)^m+z. Its total count is 2^m+1 and parity difference −1. For a disjoint union of such stars with at least one isolated vertex, the parity counts are equal, so the normalized remainder μ is precisely the product of f_i over its nonempty stars.

Round an entire star at a time, in order π. When deleting the endpoints of an edge in that star, its center vanishes and every other leaf of that star becomes isolated. Already completed stars contribute only isolated vertices; unprocessed stars retain their original factors. If the original graph has any isolated vertex, every remainder does, and the certificate is

    Δ(A) ≥ EΔ(T)+Σ_(i=1)^s W_(π_i) ∏_(j>i) f_(π_j).       (1)

Even without an initial isolated vertex, the same is true except for the very first rounding step if it comes from a one-edge star. In that case the remainder has no isolates, its independence parity difference has absolute value1, and its correction is reduced by exactly 2^(−(n−2)) W_(π_1). After any first edge is rounded there is an isolated leaf that persists in all later pair-deletion remainders. Formula (1) with that one subtraction is therefore the precise graph-polynomial certificate.

## Optimal order in this class

For adjacent blocks i,j, with later product P, putting i before j rather than j before i changes the bound by

    P [W_j(1−f_i)−W_i(1−f_j)].

So optimal whole-block orders sort the ratios W_i/d_i in nondecreasing order, by the adjacent-swap argument. With no initial isolate, try each possible first block, subtract its exact penalty if it has one edge, and sort the remaining blocks by this ratio. This gives the best *whole-star* certificate in O(s² log s) rational operations, and does not claim optimality over interleaved edge orders.

## Uniform lower bound and minimax equality

For the sorted order the sequence W_i/d_i and the suffix product P_i=∏_(j>i)f_j are both nondecreasing. Weighted Chebyshev's inequality with weights d_i gives

    Σ W_i P_i ≥ V [Σ d_i P_i]/D
               = V [1−∏ f_i]/D.                       (2)

The last equality telescopes. This is the sharp minimax coefficient of the unpenalized block-order method for fixed star sizes: if W_i is proportional to d_i, every permutation has exactly (2) with equality. Such weights are admissible by choosing the common positive proportionality factor sufficiently small, then distributing within each star. This does not make the weighted tournament determinant itself an equality case.

Now d_i=(1−2^(−m_i))/2≤(m_i+1)/8 for every m_i≥1, with equality for m_i=1,2. Thus D≤(n−t)/8. The elementary exponential bound ∏ f_i≤e^(−D) yields for every star forest

    Δ ≥ EΔ(T) + V[(8/n)(1−exp(−n/8))−2^(2−n)],

where the penalty may be removed if there is an isolated vertex. This is near 8/n with an exponentially small error rather than a polynomial one for this restricted support class.

**Stronger finite-order matching-candidate comparison with an isolate.** Put r=floor(n/2), and assume t≥1. Then D≤r/4 and the number s of nonempty stars is ≤r. AM-GM after padding f_i with r−s ones gives ∏f_i≤(1−D/r)^r. Consequently

    [1−∏f_i]/D ≥ (1/r)Σ_(j=0)^(r−1)(1−D/r)^j
                  ≥ (4/r)[1−(3/4)^r].

This is at least the S138 dimension-candidate κ_n=(4/r)[1−(3/4)^r−[n even](1/4)^r] for every n≥3 (where n=3 has r=1). Thus star-forest support with an isolate cannot furnish any missing-order counterexample to that candidate, even if the binary cross orientations are highly cyclic and edge variances unequal. For star forests without isolates the explicitly priced first-step penalty remains, and we claim no exact all-order κ_n result on that whole class.

Three archive joins: S137's edge coefficient and star interpolation, S125 concentrated leaf-arrival cofactor extrema, S123 sharp scalar merger tariff. This extends matching support to an explicit optimizing block law; the order of variance-weighted physical stars is the indispensable register. It is not a resolution of the remaining full uncertainty-graph range n=10..275.
