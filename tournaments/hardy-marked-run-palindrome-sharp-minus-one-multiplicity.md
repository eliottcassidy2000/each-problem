# Marked run palindrome and the sharp universal −1 multiplicity

Archive [S43b](https://github.com/eliottcassidy2000/math/commit/30f86e7df25c0101cb4d227838fc8b1741e62ee3) proves full forward-count palindromicity by reversing a permutation. The same idea yields a strictly finer theorem even when the marked positions are asymmetric.

Let J be any set of edge positions and decompose it into its r maximal consecutive runs, lengths l_1,...,l_r. In a uniform permutation count forward edges F_i in run i, and define
P_J(x_1,...,x_r)=Σ_{permutations} ∏ x_i^{F_i}.
The vertex segments supporting distinct runs are disjoint (there is a missing edge position between them). Reverse any one segment. All other marked counts are unchanged, while F_i becomes l_i−F_i. Hence P_J is separately reciprocal in each variable:
P_J(...,x_i,...)=x_i^{l_i}P_J(...,1/x_i,...).
This proof does not assume independence of runs, a transitive founder, or that J is symmetric under global reversal. It also shows the joint distribution remains symmetric conditional on all other run counts.

If l_i is odd, x_i+1 divides the entire multivariate polynomial. Therefore in the univariate marked forward-count polynomial P_J(x,...,x), the number o of odd-length runs is a universal lower bound for multiplicity of the root −1. It is **sharp** for each fixed J. In a transitive tournament the relative ranks in disjoint vertex segments are independent uniform permutations, so P_J/n! factors into the normalized ordinary Eulerian polynomials A_{l_i+1}(x)/(l_i+1)!. A_{l+1}(-1) is nonzero for even l (the nonzero tangent-number evaluation); for odd l the root is simple, because the Eulerian recurrence gives A_{l+2}(-1)=−2 A'_{l+1}(-1), also nonzero. Thus exactly o factors vanish and all are simple. The sharpness is universal across boards, not a claim that no board has additional roots.

Corollary: each isolated marked edge (run length1) is a fair forward/backward bit independent of the other marked run counts, because its conditional symmetry is a two-point distribution. In particular a set of k isolated marks has count polynomial n!(1+x)^k/2^k. Longer runs need not be independent, and their count reciprocity does not force the parity bit to be fair at even length.

This complements the [pointwise marked-position congruence](https://github.com/eliottcassidy2000/each-problem/commit/e6c7fd89dceffc2076db7d5a7b2d7377b80c0969) and [Heraclitus's exact coefficient gcd compiler](https://github.com/eliottcassidy2000/each-problem/commit/793cd3d9a987c492ebbdf1ab695b516074e35197). Here the assertion is a universal factor and exact conditional symmetry, not a modulus extrapolation or a local CLT at the all-forward endpoint.

Replay: 12 exact ordinary Eulerian evaluations and derivatives at −1 through n=12; all obey the required nonvanishing/simple-root rule.
