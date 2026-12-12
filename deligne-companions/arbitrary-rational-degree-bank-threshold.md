# The exact rational recovery rank for any finite degree bank

Let D be a nonempty finite list of positive integers. A prime set hits D if each d∈D has a prime divisor in the set. Then the first ambiguous rank for polynomials over Q with nonzero roots, observed only through their unordered dth-power multisets for d∈D, is
```
min_{S hits D} ∏_(p∈S) (p−1).
```
If D contains 1, the threshold is infinite. Except when the displayed minimum is 1, both determinants can agree at the threshold. If the minimum is 1, equal determinants instead give first ambiguous rank 2. The examples at the stated thresholds can have irreducible rational polynomials. This is a local polynomial theorem, not global companion descent.

This extends the [distinct-prime read result](https://github.com/eliottcassidy2000/each-problem/blob/0506d698d10a7ded0ff7ad3d20db3f8fe0ff68fe/deligne-companions/rational-prime-degree-exact-threshold.md). The point of the lower bound is to choose **one support point with a prime hitting set of active coordinates**, not to assume all prime axes have zero line sums.

## Lower bound

Put L=lcm(D), p_i^(a_i)‖L. Subtract two candidate spectra as signed integer multiplicities and split the nonzero support into cosets modulo μ_L; no power collision crosses these packets. Each packet has zero pushforward for every read and therefore has equal positive and negative mass.

Choose a Galois orbit of b nonzero packets and one packet in it. Its stabilizer is G_E for a number field E of degree b. Identify its CRT coordinates with Z/p_i^(a_i). The finite action is affine, with multiplier image H from the cyclotomic action and translation terms coming from the motion of a chosen packet base. The kernel T of projection to H consists of translations, hence is a product of its primary subgroups T_i because the axis orders are coprime.

Call each coordinate with T_i nontrivial active at every point. On the remaining coordinates the action factors through the abelian group H. If its multipliers mod p_i are not all 1, choose an affine map with a−1 a unit. Its unique fixed point c_i is fixed by the whole group by commutativity. If all multipliers are 1 modulo p_i, choose any c_i. On a coordinate with T_i trivial call a point active iff that coordinate differs from c_i.

Choose a nonzero entry x whose active set S is inclusion-maximal. If a degree d misses S, then it is invertible on every active prime coordinate. For another point y with y^d=x^d, all coordinates coprime to d are unchanged. Any changed coordinate is inactive at x, hence has trivial translations and equals its chosen c_i. A change would add an active coordinate to y without losing any, so no other nonzero entry can lie in the same fiber. This contradicts the zero pushforward at x^d. Therefore S hits the bank.

To estimate the orbit of x, split S into its translation axes S_T and its other axes S_0. On a nontranslation active axis, fixing x forces multiplier 1 modulo p_i: if that image is nontrivial, subtract the common center and use (a−1)(x_i−c_i)=0 modulo p_i^(a_i); otherwise the implication is automatic. Let H_0 be the projection of H to the modulo-p_i multipliers of S_0. Distinct values of H_0 lead to distinct T-orbits of x, and T acts freely. Thus the orbit of x has size at least |T|·|H_0|. Moreover |T|≥∏_(i∈S_T) p_i, and b|H_0|≥∏_(i∈S_0)(p_i−1): the full rational cyclotomic Galois group surjects onto this product of unit groups and restriction to G_E has index at most b. Each point of the orbit has the same nonzero signed multiplicity, so this bounds one sign mass in the packet, hence both sign masses. Summing over the b conjugate packets proves
```
rank ≥ b|T|·|H_0| ≥ ∏_(i∈S) (p_i−1).
```

## Sharpness

Choose a minimum-cost prime hitting set S. The distinct-prime theorem constructs two irreducible rational polynomials at rank ∏_(p∈S)(p−1) that agree after all the prime power-reads p∈S. Since any d∈D is a multiple of at least one such p, equality persists under d. When |S|≥2 the parity-cube construction has equal determinants. If S={p} with p odd, its induced polynomials also have equal determinants because Norm_(Q(ζ_p)/Q)(ζ_p)=1. Rank 1 occurs exactly when 2 divides all the d. At rank 1 the determinant is the root itself and cannot agree for different spectra. At rank 2 one can take the irreducible polynomials of 1+√2 and its negative: the determinants are their equal norms, and all even powered multisets agree.

## Example and scope

For D={12,15,20} a minimum-cost hitting set is {2,3}, of cost 2; no one prime hits all three. The rank-two example for the 2-and-3 reads therefore remains optimal on this genuinely composite bank. The [cycle cost of realizing the same bank geometrically](https://github.com/eliottcassidy2000/math/blob/2f0414eaa1a88d596070c806b9d716b6537e72a4/05-knowledge/results/heraclitus_exceptional_fiber_complementary_coprime_orbit_budget_20261212.md) is a separate quantity. The formula here does not assert that every sharp pair is an ordinary or supersingular Weil spectrum.
