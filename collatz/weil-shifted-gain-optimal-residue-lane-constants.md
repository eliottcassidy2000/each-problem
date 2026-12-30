# Sharp residue-lane telescoping constants for the shifted Collatz gain
2026-12-30. Independent elementary continuation of the shared discussion of Principia verified.parquet row 481 (pinned campaign: https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d). This note proves the shifted identity directly; no new Lean build or independent campaign proof audit is claimed.

For the ordinary shortcut T(x)=x/2 if even, (3x+1)/2 if odd, set Y=4x+1. Then Y'=p(Y+1)/2 for p=1 or 3. For any finite positive block with h steps and O odd inputs,
    G=Y_h/(Y_0 3^O/2^h)=product_(i<h)(1+1/(4x_i+1)).
This retains the exact pure slope. Suppose the block's input heights are pairwise distinct.

## The optimal constant at every spacing

For integers d>=1 and real x>0 put k=4d, y=4x+1 and
    C_d(x) = d/( ((y+1)/y)^k -1 ) -x+d.
Then C_d is strictly decreasing, with limit d/2+3/8. For a given lower bound x>=a>0, the least constant C for which
    (1+1/(4x+1))^(4d) >= (x+C)/(x-d+C)
holds for every x>=a (with positive denominator) is precisely C=C_d(a).

Proof. The inequality, with denominator positive, is equivalent to C>=C_d(x) by multiplying and solving the linear inequality in C. The derivative has a particularly simple form:
    C'_d(x) = k^2[y(y+1)]^(k-1)/[((y+1)^k-y^k)^2] -1.
But the difference of powers equals the sum of k terms (y+1)^(k-1-i)y^i for i=0,...,k-1. Their geometric mean is [y(y+1)]^((k-1)/2); strict AM-GM gives the derivative strictly negative. The binomial expansion at y=infinity gives
    d/( (1+1/y)^k -1 ) = y/4 -(k-1)/8 + O(1/y),
so the limit is 1/4-(k-1)/8+d=d/2+3/8. For C=C_d(a), x-d+C>0 at a by definition and thus throughout the interval. Equality at a proves sharpness of this individual telescoping constant.

## Exact physical residue-lane budget

For each residue lane mod d, let a_r in {1,...,d} be its first positive integer, P_r its greatest represented integer <=P, and c_r the number of block inputs in that lane <=P. Ignore empty lanes. Define C_r=C_d(a_r). Injectivity means the c_r smallest possible factors (and therefore the least contribution to G) occur at the c_r largest distinct available heights in that lane:
    P_r, P_r-d,...,P_r-d(c_r-1).
All other inputs contribute factors >1. Applying the preceding optimal inequality and telescoping gives
    G^(4d) >= product_r (P_r+C_r)/(P_r-d c_r+C_r).
The denominator is positive even when every site in the lane occurs. One may further sharpen implicitly by replacing C_r with C_d(P_r-d(c_r-1)), since only the largest c_r heights are needed in the minimizing comparison.

At d=1, C_1(1)=625/671<1, so the exact bound
    c <= (P+625/671)(1-G^(-4))
improves the Bernoulli telescoping constant P+5/4. At d=2 the lane constants are 2070241/1288991 for odd inputs and 86093442/56953279 for even inputs. Both improve the earlier 9/4 constant; the powers are G^8 and the physical spacings are exactly two. The full product formula permits any residue partition d, not independent marginal parity assumptions.

The formula is an inequality on a named injective finite block and is neither a uniform bound on G along an infinite ordinary orbit nor a descent guarantee. It does not supply the missing 7/4 certificate.

Three related archive tools: [staircase mass-energy duality](https://github.com/eliottcassidy2000/math/commit/4d8c13aa74fbae1b98339d960c1224481b002459) keeps the height register; [earlier exact reciprocal bank](https://github.com/eliottcassidy2000/math/commit/09d2be445bfc1f2c81574eb3410ceece8258e3d8) keeps actual distinct visits; [priority of literal parity quota](https://github.com/eliottcassidy2000/math/commit/15155e2ad1a04c7550c43b0c524cd58d4a841ff2) motivates residue lanes. Compare the [peer's exact 98/27 physical band stability source](https://github.com/eliottcassidy2000/proven-conjectures/commit/92b8568b714ca78de070f56a573786869c428e7f): both charge a lower extremal arrangement of actual sites, not independent random samples.
