# Collatz exponent-word permutations: sharp prime carry anti-concentration on pair banks

Archive S119, [weighted cyclic cokernel and ordered arithmetic carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/arithmetic/WEIGHTED_CYCLE_OBSTRUCTIONS.md). Its integral criterion is D|N for D=2^A−3^k, N=sum_{j=0}^{k−1}3^(k−1−j)2^(a_0+...+a_{j−1}). Keeping D and the multiset loses N. The following is a quantitative refinement on a bank of independent adjacent-pair changes, not an exclusion of general cycles.

## Exact carry separation

Take a word of k positive exponents. Select disjoint adjacent pairs of positions (i,i+1); no pair wraps the marked start. Independently reverse each pair or leave it alone. All words in this bank have the same total exponent A and determinant D. Every earlier complete pair has fixed total, so the prefix sum P_i at the start of pair i is independent of every toggle. Only the term at j=i+1 changes in N when that pair is reversed:

    delta_i = 3^(k−2−i) 2^P_i (2^(a_(i+1))−2^(a_i)).

Consequently the full carry is N_0+sum epsilon_i delta_i, exactly, not just modulo D. If q is any prime divisor of |D|, then q≥5 (D coprime to 6). A marked pair is active modulo q iff ord_q(2) does not divide a_(i+1)−a_i. The identity holds even for arbitrary other fixed exponents and both signed rails.

## Theorem: universal concentration tariff for active pairs

Let t be the number of active pairs mod q, and flip the whole bank uniformly and independently. The fraction of words realizing an integral closed cycle is bounded by

    P(D divides N) <= P(q divides N) <= B(q,t)
    B(q,t) = (1/q) sum_{j=0}^{q−1} |cos(pi*j/q)|^t

for t≥1; B(q,0)=1. In particular for every even t=2u,

    B(q,2u) = 2^(−2u) sum_{l congruent u mod q} binom(2u,l).

This is sharp for abstract prime carry banks with arbitrary offset and all coefficients equal nonzero. It does not assert that such equality coefficients are always physically realizable by a Collatz word.

Proof: apply the finite Fourier inversion of the distribution on Z/q. Each active coefficient has multiplier (1+exp(2pi i j delta_i/q))/2, magnitude |cos(pi*j delta_i/q)|. Inactive coefficients contribute 1. The triangle inequality followed by Hölder with t equal exponents bounds the sum of products by the product of t identical l^t norms, since multiplying j by delta_i permutes the residue classes. This yields the bound. For even t, Fourier inversion for sum of t independent unit flips centered at u has real nonnegative centered characteristic function cos(pi*j/q)^(2u); this proves the binomial formula and equality. If t<2q and even, exactly one binomial term contributes, hence B(q,t)=binom(t,t/2)/2^t. General odd t obeys the Fourier bound without an equality claim.

An explicit all-t upper bound is

    B(q,t) <= 1/q + sqrt(2/(pi*t)).

Indeed |cos(pi*j/q)| <= exp(−pi² min(j,q−j)²/(2q²)), by integrating tan(x)≥x over 0≤x<pi/2. Compare the descending positive Gaussian sum to its integral over [0,infinity). Thus many separated active pair reversals yield a sparse carry hit, however many other exponents coincide.

## Sharpness and scope

The single-pair case is even cleaner: if q sees the swap, at most one of the two words is valid. If D divides both carries, every adjacent swap exponent difference is a multiple of ord_|D|(2) (when |D|>1). The order check is sufficient for preservation of the integral criterion for that swap, not for a new positive cycle. For all prime-power constraints, one can use the exact subset-sum bank over Z/|D|, or a CRT product of characters without assuming independence of the local residue events.

Three archive joins: S101 suffix-denominator observer distinguished named valuation words even when the affine product forgot their order; S109 coherent Pisano repair charges each independent minority binomial; S116 dense sedenions reduce seven independent signs to an exact sum but need the marked Smith factor to see odd torsion. Here pair swaps expose a binary carry bank on a cyclic cokernel. This is also the additive analogue of a named reverse-path circulation rather than just a net cut. A global positive-cycle or first-hit proof still needs to force active pair count and exclude the residual carry hits; neither is proved here.

## Reproduction

For small q, t and all nonzero coefficients, enumerate all 2^t sums (or convolve exact count arrays), confirm the maximal bin probability obeys the Fourier ceiling, and for even t verify the centered unit bank equality. Separately evaluate literal ordered numerators for short words and each independent pair swap to verify the linear carry representation. No floating inference is used in the theorem.
