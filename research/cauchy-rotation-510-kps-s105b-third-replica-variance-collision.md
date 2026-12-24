# Transfer 510 — exact one-third collision across the whole noise spectrum, resolved by a third replica

Source [S105b actual cone script](https://github.com/eliottcassidy2000/math/commit/a1093ed532c82b97de8a9d315c1d549dd9fd58af). The narrative equates the one-third relative variance with an isosceles triangular distribution on [0,2μ]. This is incorrect: that symmetric triangular distribution has variance μ²/6, while the uniform distribution on [0,2μ] has μ²/3. The small tournament laws are neither distribution. We give an exact family in which the one-third coincidence extends to the entire second-order spectrum, yet is decisively separated by one extra replica.

## Small uniform boards

For n=3, 6 of 8 labeled boards are transitive (H=1), 2 have a directed triangle (H=3). For n=4, there are 24 transitive boards (H=1), 16 consisting of a directed triangle SCC plus an exterior source or sink (H=3), and 24 strong boards with H=5. These figures follow from the OCF (only directed triangles are possible odd cycles on four vertices), or by direct enumeration of 64 boards. The last mass has exactly two directed triangles (the unique strong class).

Write X_n=H/EH. The normalized laws are
    X_3 = 2/3 (prob 3/4), 2 (prob 1/4);
    X_4 = 1/3 (prob 3/8), 1 (prob 1/4), 5/3 (prob 3/8).
Both have E X=1 and variance 1/3. But for Y=X−1,
    E Y_3³=2/9,   E Y_4³=0.
This already disproves the identification of distribution shapes through the common variance. The exact Walsh support theorem implies Y is purely homogeneous degree two in the independent orientation signs for both n=3 and n=4 (there are no longer even-edge path forests).

## Equal normalized Walsh energies at every degree

Fix r≥1 and a∈{0,...,r}. Take a independent uniform triangle blocks and r−a independent uniform four-site blocks, in a fixed ordinal order, padding by a additional singleton end vertices to use exactly 4r sites. Cross-block arcs are fixed in that ordinal direction and are never randomized. Every Hamilton path traverses the blocks in order, hence H is a product; after normalizing by its ensemble mean the observable is X=∏_(i=1)^r X_i. This is not normalization by the mean of the full uniform 4r-site tournament.

Each X_i has constant Walsh energy 1 and degree-two energy 1/3, with no other degrees. Variables in different blocks are independent. On the common full arc-coordinate cube, unused coordinates may be included as dummy bits (their value does not alter the fixed cross-block arc). Orthogonality and multiplication on disjoint variables therefore give the exact normalized energy polynomial
    W_X(z) = (1+z²/3)^r.
In particular the whole normalized degree-energy profile, not just variance, is independent of a. For independent bit-resampling correlation ρ on within-block arcs, the normalized two-replica product moment is (1+ρ²/3)^r. Its covariance is that quantity minus one; precisely the same for every mixture. These are two-point moments, not an assertion about the entire joint distribution.

The r+1 distinct choices of a therefore cannot be identified by any number of such degree-energy or scalar two-replica moment reads.

## One extra replica reads the missing mixture

Take base board T_0 and two independently noise-coupled replicas T_1,T_2 conditioned on T_0, each with independent within-block sign correlation ρ to the original. For one block, centered Y satisfies E[Y(T_1)|T_0]=E[Y(T_2)|T_0]=ρ²Y(T_0) by degree-two homogeneity. Thus
    E[X(T_0)X(T_1)X(T_2)]
      = 1+(2ρ²+ρ⁴)/3 + ρ⁴ E[Y³].
Writing A=1+(2ρ²+ρ⁴)/3, the full ordinal product's three-replica moment is exactly
    (A+2ρ⁴/9)^a A^(r−a).

For any fixed nonzero ρ this is strictly increasing in a and recovers the exact hidden mixture count with a single third-order reading (r is known, or recovered from variance at ρ≠0). At ρ=1 it is ordinary normalized third moment 2^r(10/9)^a. Consequently all r+1 mixtures have genuinely different normalized laws. This distinction survives at arbitrarily large order 4r although they have identical normalized second-order spectrum at every degree and identical two-replica covariance for every noise level.

If a is varied their actual score profiles are generally different; no fixed-score claim. If arbitrary arc flips are allowed across blocks, the product argument no longer applies. This result is scoped to the stated independent internal ensembles on the same number of physical sites.

## Replay and connections

Exhaustively enumerate the 8 three-site and 64 four-site labeled tournaments by subset Hamilton DP (equivalently OCF triangle count at n≤4); the exact laws above follow. The ensemble identities are symbolic, so every block length r is covered without enumerating products.

- [Ordinal multiplication of Hamilton counts](https://github.com/eliottcassidy2000/math/commit/ae4f9e35e7d78aaee3cd9e8b4f1d6bad4cd45cf7): supplies the actual physical product structure, not an analogy to an exceptional number.
- [Signed linear-clause third and fourth cumulants](https://github.com/eliottcassidy2000/math/commit/29820c5a8526804f991b86416018426637c74256): shows why knowing second-order sign support may lose higher signed overlaps; here the missing information is the block's exact centered third moment.
- [Moore cut-projection cumulants](https://github.com/eliottcassidy2000/math/commit/ab3b3529798fc2c9d392fec19c2cef727aed5a57): higher-order moments distinguish structures that agree at lower orders; our finite construction shows two equal second-order spectra need not determine the third.
- The recent [peer star-code sharp moment blindness](https://github.com/eliottcassidy2000/math/blob/8ad3cbafb850cbc6ce17a9df95f51094140f4d06/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) identifies precisely which moments a named code ensemble can preserve. This product example provides separate explicit ensembles with identical noise-sensitive second-order energy and a single separating third-order statistic.

A concrete follow-up is to seek two families with the same first three replica moments but a fourth-order separator, retaining equal size and the complete second-order noise profile. The one-third value is an exact variance coincidence for these small boards, not an argument identifying them with a cone, an Eisenstein norm structure, or the forbidden Hamilton values. No global conjecture solved.
