# A universal sink reads every alternating Hamilton rung

For an ordered n-vertex tournament T, let S be its skew sign matrix, and put

    Q_T(z)=Σ_π sign(π) ∏_(i<n) (1+z S_(π_i,π_(i+1))).

It is (1−z)^(n−1) times the [signed forward polynomial](https://github.com/eliottcassidy2000/math/blob/9298ab53bacb6d05959cd2982f4de19705315402/01-canon/theorems/THM-085-signed-F-palindromic.md) at x=(1+z)/(1−z). Append a universal sink last in the label order to form T*. Then *the full polynomial*, not only its leading Pfaffian, obeys

    odd n:  Q_(T*)(z)=2z Q_T(z),
    even n: Q_(T*)(z)=(n+1−z d/dz)[(1−z²)Q_T(z)].

In particular odd-to-even is exactly SF_(T*)(x)=(x−1) SF_T(x). Both transformations are injective: in the even case (1−z²)Q_T has degree at most n+1, and the Euler operator only kills z^(n+1), which by itself is not divisible by 1−z². Thus a full-polynomial distinction survives arbitrarily many iterated sink additions. Ordinary adjacency cospectrality survives too, by triangular extension. The resulting extensions need not be strong.

## Exterior proof

In the exterior algebra on the ordered vertex basis e_i, let P_r be the sum over ordered r-tuples of the path-edge sign product times e_(i₁)∧...∧e_(iᵣ). Reversing a block cancels unless r≡1,2 mod 4. Set E=Σ_(r≡2) z^(r−1) P_r and O=Σ_(r≡1) z^(r−1) P_r. In particular O²=0. At degree k, explicit subsets of selected edges in the permutation give B=n−k consecutive blocks. Thus the coefficient of Q is the z^k coefficient of the top exterior coordinate of E^B at even n and B E^(B−1) O at odd n. The symmetry certificates here are path reversal and anticommutation, not a spectral identity.

Write e_* for the sink mark, placed last. The two new series are exactly

    E* = E + 2z O ∧ e_*,
    O* = O + (1−z²E²) ∧ e_*.

For E*, a sink at an endpoint contributes twice the old odd block, since reversal of the new even block gives the same signed weight. With the sink internal, cutting at it leaves two unmarked paths with lengths summing to 1 mod 4. No two allowed residues from {1,2} sum to 1 mod 4, so they cancel. For O*, the singleton gives e_*. The endpoints for a nonsingleton leave an old block of size 0 mod 4 and cancel. The internal cut leaves two sizes 2 mod 4, with even right length. Moving the sink mark to the end therefore has sign +1, but the two incident edge signs are +1 and −1. This gives −z²E² ∧ e_*. These arguments include disjointness automatically because intersecting exterior monomials vanish.

If n is odd, the new even top-degree coordinate is that of (E*)^B. It gets the sink exactly once, from 2z B E^(B−1) O ∧ e_*, which at degree k+1 gives 2 times the old coefficient at k. If n is even, put B=n+1−k for the new odd coefficient. The sink coming from E* gives O²=0 when multiplied by the old odd term. The contribution from O* is B E^(B−1)(1−z²E²), so the new coefficient is (n+1−k)(Q_T[k]−Q_T[k−2]), as claimed. All coefficient arguments use k from 0 through the new degree cap n, and missing coefficients are zero.

## One named seam for the six-vertex coefficient

This also supplies a compact named-pair form of the six-vertex skew path sum at the first non-Pfaffian rung. Put

    τ_i = Σ_(a,b distinct and not i) S_ab S_bi e_a∧e_b∧e_i
        = Σ_(a<b, a,b≠i) S_ab(S_bi+S_ai)e_a∧e_b∧e_i.

Then P₆=−Σ_(i,j) S_ij τ_i∧τ_j. Cut the path at its central edge i→j, keeping each named triple endpoint. Reversing the second triple to put its marked endpoint last reverses the exterior sign and preserves its two-edge weight. This is a pairing of named three-forms, not a scalar trace. It evaluates the same six-vertex path insertions in the [first Pfaffian expansion](https://github.com/eliottcassidy2000/each-problem/commit/3d7a2191315965da3e64cafdf26b65c7eaa80b84) and its next-rung continuation.

An independent permutation expansion checked both sink formulas on all labeled orders 1–5 and on 250 distinct order-six masks (1349 checks total). For each word multiply the factors (1+zS_ij), and add with its inversion sign before and after appending the sink.

The [missed interaction atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/hidden-mixed-direction) separates joint signed structure from marginal data. Three archive lenses: the [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5b215f83884921d024b1a82e0b2c342) enforces disjointness before summing, the [literal boundary-space audit](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) warns against quotienting before identifying surviving terms, and the [metagraph adjacency chart](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) motivates asking which named flips commute with the sink extension. This is a signed polynomial statement, not a Hamilton-count coverage theorem.
