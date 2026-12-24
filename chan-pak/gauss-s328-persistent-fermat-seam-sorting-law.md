# S328 — Order the Fermat seams by a persistent adjacent-exchange law

Source: [Fermat clock memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session328_fermat_gluing_and_phase_repair_20261114/FERMAT_CLOCK_MEMORY.md). Keep its root v fixed, and apply the right-seam chain of length j+1, j>=1, successively. No change of root is permitted. We prove an exact extremal order for arbitrary prescribed multiset of seam lengths: longest first maximizes the whole optional-slot polynomial at all positive integral slot counts, shortest first minimizes it. This is simultaneously true after every legal continuation, and in the used-color Newton cone at one reserved root slot.

Use (Q,U,V,B)=(Q_A,R_A^+,R_A^-,Q_{A-v}) at the fixed z. Its update is
 Q'=z^(j+1)Q+z(z+1)^j U-z(z-1)^j V,
 U'=(z+1)^(j+1)U-z^j B,
 V'=(z-1)^(j+1)V+z^j B, B'=z^(j+1) B.
The source's unsigned interpretation of V is essential. For any polynomial P, say P>=_1 0 if its coefficients in binom(z-1,k) are nonnegative. U,V,B all belong to this cone: U and B count covers with one additional optional named color, V counts covers at z-1 by the incoming-root identity. All are sums over the other path choices, with nonnegative multiplicities. The cone is multiplicative by union counting as in [S327](https://github.com/eliottcassidy2000/each-problem/commit/c3ea6865958e7f69c45d87a4393e513b97b7468b). A polynomial with nonnegative monomial coefficients in z-1 is in the cone.

**Adjacent transposition.** Suppose j>k>=1. Compare (j,k) with (k,j), with the same entering state. Define
 X_{j,k}=z^k(z+1)^j-z^j(z+1)^k,
 Y_{j,k}=z^j(z-1)^k-z^k(z-1)^j.
Write X,Y at j,k and X',Y' at j+1,k+1. Direct substitution gives
 Delta B=0,
 Delta Q/z=z(XU+YV)+B(X-Y),
 Delta U=B X'/z, Delta V=B Y'/z.
For example normalize the state by B, a=(z+1)/z,b=(z-1)/z; then r_U'=a^(j+1)r_U-1/z, r_V'=b^(j+1)r_V+1/z, q'=q+a^j r_U-b^j r_V. Substituting in either order yields the displayed differences after undoing normalization. No division issue: the formulas are polynomial identities because X',Y' are divisible by z.

The following three polynomials have nonnegative coefficients in z-1:
 X=z^k(z+1)^k[(z+1)^(j-k)-z^(j-k)],
 Y=z^k(z-1)^k[z^(j-k)-(z-1)^(j-k)],
 X-Y=2 sum over even i>=2 of (binom(j,i)-binom(k,i)) z^(j+k-i).
The first two follow by binomial expansion about z-1; the third is positive even in the ordinary z-power basis. The same holds for X'/z,Y'/z,(X'-Y')/z by factoring out their common z-power or using the displayed sum (every remaining exponent is nonnegative). Thus Delta Q/z, Delta U, Delta V, Delta U-Delta V are all >=_1 0. At z>=1 integral the difference in Q is strict since X>0 and U>=B>=1.

**Persistence.** At any following seam s, Delta B remains zero. Delta U and Delta V simply acquire the respective factors (z+1)^(s+1) and (z-1)^(s+1). The difference is still in the cone, by writing it as (z+1)^(s+1)(Delta U-Delta V)+[(z+1)^(s+1)-(z-1)^(s+1)]Delta V. The new Delta Q/z is z^(s+1)Delta Q/z+(z+1)^s Delta U-(z-1)^s Delta V, which is in the cone by the same decomposition; strictness at each positive integer persists. An arbitrary common prefix only changes the seed to another actual tournament. Adjacent exchanges now sort every word; strictness gives unique maximizing and minimizing sequences up to permutation of identical seam lengths. This includes Hamilton count at z=1, Q2 at 2, and all forward differences of Q/z based at 1.

For a prescribed multiset, the exact value gap for one exchange and any suffix is read from a four-state transport, so sort the word rather than enumerate its factorial number of arrangements. The claim does not optimize over changing the multiset or changing the root. If the seam lengths are genuine Fermat exponents, the sorted ordering preserves that restriction, but it does not prove the Fermat prime cutoff or target coverage.

## Archive bridges
[S52 saturation/metagraph carriers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S52.md) illustrates the difference between arbitrary arithmetic order and a realized graph move.
[S181 multiport defect transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S181.md) is the corresponding issue for a nonzero defect transported through a physical attachment; here the sign is invariant under every same-root continuation.
[S236 finite ray cones](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S236.md) also seeks an invariant cone for a word grammar. Here it is a four-coordinate signed order cone, with a literal used-color interpretation.
Fermat's [conflict-ring two-point read](https://github.com/eliottcassidy2000/each-problem/commit/f61d85ca32f862b0e1cbdd2e9c716c4e67e9de7e) retains alternating signs rather than just a magnitude. The two signed response channels here likewise must both be retained; positivity follows from their ordered difference, not ignoring the negative channel.
