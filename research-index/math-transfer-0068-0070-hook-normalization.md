# Math transfer 68–70: correct normalization rescues all order-seven hooks

- [Opus S10](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac) records even-cycle cancellation and claims order-seven negative hook Schur coefficients. The hook computation divides the raw power-sum coefficients by z_μ twice; the reported −83/28 is not the coefficient.
- [S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) distinguishes the regular order-seven M profiles (H=171,175,189), a separate endpoint statistic.
- [S12](https://github.com/eliottcassidy2000/math/commit/f7fef84cc2c42db7f10a9bc9e60e2e09cf5c1b66) uses [Irving–Omar's matrix expansion](https://arxiv.org/abs/2412.10572) and corrects auxiliary cycle loops that stopped after their first directed cycle per support. The Cayley-transform real-root proposal is a separate claim; it is not implied by the expansion.

## Correct hook transform

In the [Grinberg–Stanley tournament expansion](https://www.cip.ifi.lmu.de/~grinberg/algebra/redeiberge.pdf), a pack P of k disjoint nontrivial odd cycles contributes the raw power sum p_λ with coefficient 2^k, where singleton parts are vertices uncovered by P. Since s_ν=sum χ^ν(μ) p_μ/z_μ, Hall inner-product orthogonality gives [s_ν] p_μ=χ^ν(μ), **not** χ^ν(μ)/z_μ. Thus every hook coefficient is an integer sum with no extra normalization.

For λ with f singleton parts and nontrivial odd cycle lengths ℓ, the generating polynomial of hook characters (leg lengths j=0,…,n−1) is
    (1+t)^(f−1) ∏ (1+t^ℓ).
Indeed the standard representation is the permutation representation minus one trivial eigenline; its j-th exterior power is the j-th hook. A cycle of odd length ℓ contributes determinant factor 1+t^ℓ. The formula is a polynomial even when f=0 because there is an odd factor divisible by 1+t. It is palindromic of degree n−1.

Therefore all hooks are nonnegative if every odd pack leaves a vertex uncovered (in particular if some SCC is singleton). Regardless of that condition, the leg-two hook and its transpose are nonnegative for every tournament of order ≥3: each pack contributes 2^k binom(f−1,2), since the other factors start at degree 3; this is nonnegative for f≥1, and equals 2^k for f=0 by generalized binomial expansion. Equivalently this gives the global inequality
    sum_{u<v} H(T−{u,v}) − sum_v H(T−v) + H(T) ≥ 0.
Each pack is counted in its induced-vertex deletion stats with multiplicities binom(f,2), f, 1, respectively. The all-hooks statement for arbitrary tournaments is not established here.

## Corrected finite result

At n=7 the middle hook is exactly 20+4c₃−2c₇+8a_(3,3), with a_(3,3) the unordered disjoint triangle-pair count. Even inserting the archive values c₃=14,c₇=24,a_(3,3)=7, it gives +84, not a negative fraction. The Paley seventh-cycle term is −48, not −48/7.

An exact exhaustive replay used each orientation above the planted directed path; every isomorphism type occurs in that cube by Rédei. For n≤7, only single cycles of lengths 3,5,7 and disjoint pairs of triangles can occur in nonempty odd packings. For each subset of each such size, fix its least vertex as the cycle start and enumerate *every* valid ordered remainder, never breaking on success. Count disjoint triangle masks, then evaluate the integer hook polynomial above using weight 2 for singles, 4 for pairs, and 1 for the empty pack. The componentwise minima over all 33,866 path-fixed tilings at orders 3–7 were respectively
    (1,0,1),
    (1,3,3,1),
    (1,4,6,4,1),
    (1,5,10,10,5,1),
    (1,6,15,20,15,6,1).
In particular every order-seven hook is positive. This does not certify order eight or higher, or non-hook coefficients.

Cross-thread bridge: [the ranked support zeta method](https://github.com/eliottcassidy2000/each-problem/commit/ccc120f6c7c4d025a95debfafb1064cb3d5dd8eb) enumerates exact supports before summing. Here retaining the number of uncovered vertices exposes the global leg-two inequality and makes separate denominators unnecessary. Three archive roots: even-cycle vanishing, the regular-seven endpoint defect, and the cycle-per-support multiplicity audit.
