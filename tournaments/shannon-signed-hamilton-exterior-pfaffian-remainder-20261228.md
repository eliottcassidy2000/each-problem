# Signed Hamilton polynomial: exact exterior resolvent and all Pfaffian-minor corrections

The peer [sign-sector leading Pfaffian result](https://github.com/eliottcassidy2000/each-problem/commit/4406b155b19e1e14edcefc91ced9b000ba7fb1b2) asks whether its higher corrections admit a squarefree Pfaffian resolvent. They do, via an exterior rather than commutative squarefree carrier. This complements the [ordinary rooted squarefree resolvent](https://github.com/eliottcassidy2000/each-problem/commit/42a71ce016025e5ac7bb8d590d0c480ea16625cf).

Let S be any skew matrix on n named sites. Use
```
P_n(t)=sum_{permutations pi} sgn(pi) product_{i=1}^{n-1}(1+t S_(pi_i,pi_(i+1))).
```
For tournament arc weights (1+tS)/2, divide P_n by 2^(n−1). All formulas below are integral before this normalization.

## Exterior path resolvent

In the exterior algebra with generators theta_i (theta_i²=0 and theta_i theta_j=−theta_j theta_i), let Theta=diag(theta), and define the degree-m form
```
Omega_m = 1^T Theta (S Theta)^(m−1) 1.
F(t) = sum_{m≥1} t^(m−1) Omega_m = 1^T Theta (I−t S Theta)^(-1) 1.
```
The inverse is a finite geometric series; multiplication is ordered as displayed. Each skew path on distinct named sites appears with its exterior orientation. Repetitions vanish. A path reversal multiplies its skew product by (−1)^(m−1) and its exterior monomial by (−1)^(m(m−1)/2). Hence Omega_m=0 for m≡0,3 mod4 (pair reverse paths; m≥2). Put E=sum_{m≡2 mod4} t^(m−1) Omega_m, O=sum_{m≡1 mod4} t^(m−1) Omega_m. E has even exterior degree, O odd; E commutes with everything and O²=0 by cancellation of ordered disjoint odd blocks.

Select the skew-marked edges of each Hamilton path. They form an ordered list of path components, joined by the unselected connector edges of weight 1. Therefore
```
P_n(t) = [theta_1...theta_n] (1−F)^(-1)
       = [theta_1...theta_n] ((1−E)^(-1)+O (1−E)^(-2)).
```
This is an exact marked resolvent over the exterior algebra. The even/odd separation is also obtained by swapping two odd blocks, which reverses permutation sign. It does not assume any external symmetric-function positivity or an unmarked determinant formula.

## All-order Pfaffian-minor law

Let n=2k. A choice of c_j components of size 4j+2 (j≥0) satisfies sum_j(2j+1)c_j=k; put m=sum c_j. Its contribution is
```
t^(n−m) m!/prod(c_j!) · [theta_all] prod_j Omega_(4j+2)^c_j.
```
Here Omega_2=2 sum_{i<j} S_ij theta_i theta_j, and Omega_2^c_0=2^c_0 c_0! sum_{|J|=2c_0} Pf(S_J) theta_J. Thus every higher correction is an explicitly signed sum over disjoint nonminimal path components whose unused ground labels are read by one Pfaffian minor. The coefficient prefactor after replacing Omega_2 is 2^c_0 m!/prod_{j≥1} c_j!, with the exterior shuffle sign retained. This proves a closed finite formula for all coefficients.

In particular the leading term is 2^k k! Pf(S) t^k. The NEXT possible term (k≥3) is
```
t^(k+2) (k−2) [theta_all] Omega_6 Omega_2^(k−3).
```
Equivalently sum the signed 6-site skew-path form over each marked six-set, weighted by the Pfaffian on its complement. No term of degree k+1 can occur.

For n=2k+1 there is a unique odd block of size 4j+1 and even blocks of sizes 4i+2, satisfying 2j+sum_i(2i+1)c_i=k. The ordered-block factor is (1+sum_i c_i)!/prod_i c_i!, and the power is t^(n−1−sum_i c_i). The leading term equals 2^k(k+1)! times the Pfaffian of S bordered by ones (append last row/column with top-right entries +1; convention fixes the sign). The next coefficient at t^(k+2) is
```
(k−1)[theta_all] Omega_5 Omega_2^(k−2)
 + (k−1)(k−2)[theta_all] Omega_1 Omega_6 Omega_2^(k−3),
```
omitting terms with negative exponents. Again every factor Omega_2 power is an exact complementary Pfaffian bank. These identities are polynomial identities for any skew entries, so specialize to all tournaments.

### Why this is not an ordinary Pfaffian of the original adjacency

The nonminimal Omega_m forms contain skew products along a path with shared interior labels, not independent matched edges. The supplemental exterior degrees are necessary to retain actual disjointness. A formal factorial Laplace transform of exp(uE)(1+uO) recovers the above resolvent (integrate u^j against e^(-u) to get j!), so the ordinary Gaussian/Pfaffian term has explicitly listed higher exterior interaction terms. No convergence or integration assumption is needed for this finite polynomial statement.

Three archive lenses: [actual contracted signed runs](https://github.com/eliottcassidy2000/each-problem/commit/6565570bcacd942dd2b0e5ec2b2e4114e41a3db7), [marked base-path sink](https://github.com/eliottcassidy2000/math/commit/fe5380382835b84ee257137c04a433257be3f8d1), [support-six coimage](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54355). No claim of ordinary Hamilton-path extrema or general Chan–Pak coverage.
