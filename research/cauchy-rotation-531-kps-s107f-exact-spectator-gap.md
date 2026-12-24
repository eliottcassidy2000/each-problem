# Rotation 531 — S107f: complete equality and monotonic deficit for the failed spectator formula

Source [S107f / THM-201](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5) conjectures the numerator 2x^k, x=n-2k, for even degree 2k. The existing [even-block repair](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) instead gives numerator P_k(x)=sum_r 2^r binom(k-1,r-1) binom(x,r), for k,x positive. This note proves exactly when the old formula is right, and a two-coordinate monotonic ratio bound at every level; the original formula is not a theorem.

## Complete equality and sharp ratio

Let R_k(x)=P_k(x)/(2x^k). For positive integers k,x:

* R=1 iff k<=2 or x=1. In particular the strongest (top single-spare) shell at every odd n is exact even though all interior shells with k>=3 are wrong.
* For x>=2, R is strictly decreasing in k from k=2 onward. For k>=3 it is strictly decreasing in x>0, treating P as its generating polynomial on the positive reals.
* For all x>=2, 2^(k-1)/k! <= R_k(x) <= k/2^(k-1). The lower endpoint is the infinite-x limit, strict for finite x and k>=3; the upper endpoint is attained at x=2 (uniquely for k>=3).
* Each interior k>=3,x>=2 therefore overstates the true energy by at least a factor 2^(k-1)/k in the conjectured formula. The first strict failure is n=8,k=3, where R=3/4. The old total relative variance 59/252 must be corrected to 131/560.

Proof #1: if k independent uniform draws in [x] have occupancies a_i with r nonempty bins, define W_k=2^(r-1) prod_i a_i! / k!. Averaging over the actual ordered strings cancels their multinomial count, so E W_k=R_k(x). On extending the same tape one draw, W_(k+1)/W_k=(a_i+1)/(k+1) at an occupied bin i, or 2/(k+1) at a new bin. These ratios are <=1; for k>=2 and x>=2 there is positive probability of a strict step. The conditional multiplier averaged over the next draw is (k+2x-r)/(x(k+1)); hence the exact ratio of consecutive means reads the W-weighted number of occupied bins, not an unweighted spectator count.

Proof #2: the ordinary generating function of P is ((1+z)/(1-z))^x. Rescale z by 1/x. Then

R_k(x) = (1/2)[z^k] exp(2z + sum_(j>=3 odd) 2z^j/(j x^(j-1))).

This is a polynomial in x^(-2) with nonnegative coefficients, with a nonzero nonconstant term iff k>=3. Constant term is 2^(k-1)/k!. At x=2, the original generating function gives P_k(2)=4k for k>=1. At x=1, P_k(1)=2 for k>=1. These identities prove all assertions. For n=8 the corrected k=3 energy is 3/5040 instead of 4/5040; hence the old 59/252 minus 1/5040 is 131/560.

In particular the archived asymptotic E_(2k) ~ 2/n^k is correct only at k=1,2: for fixed k the true leading constant is 2^k/k!. The loss of the old spectator heuristic is exactly the multinomial multiplicity of repeated bins relative to signed weak compositions. The two proofs retain the stochastic and odd-partition readings separately.

## Exact replay

For x,k=1..80 compute P by the integer binomial sum. Check by cross-multiplying integer powers: P<=2x^k with the above equality test; P_(k+1)<=xP_k; P_k(x+1)*x^k<=P_k(x)*(x+1)^k; and for x>=2, P*2^(k-1)<=2k*x^k. All 6,400 pairs pass. The analytic proof is not a finite extrapolation.

## Crosslinks

* [Layered branching occupancy](https://github.com/eliottcassidy2000/math/commit/3d84be27ae1c5a2242fa4e4cb6ab70e46743115d) distinguishes the first repeated choice from macroscopic saturation; the present multiplicity penalty starts at length three rather than the first repeat.
* [Gilbreath odd-multiplicity partition dictionary](https://github.com/eliottcassidy2000/math/commit/b854e79c77b3f6d54abc4f0f8d368e46fbbe6814) turns a recursive marked path into a positive series; here the odd partition expansion certifies all x monotonicity, unlike a signed quotient.
* [Sharp Gilbreath cap loss language](https://github.com/eliottcassidy2000/math/commit/f5cd88489e10fcdec47b677903219e93920a1915) separates sharp path coefficients and realized constraints. Here equality can be classified at the tape level as well as the scalar level.
* [Ramanujan's adaptive three-edge observer](https://github.com/eliottcassidy2000/math/blob/3f8d18692e040301793e23e039d32d20920c0ff0/research/ramanujan-hamilton-three-read-adaptive-optimum-and-all-sparse-star-improvement.md) also distinguishes the actual named pattern from the scalar number of choices. Its adaptive variance is not the Walsh-energy ratio studied here.

No implication about a prime-gap bound or an extremal Hamilton theorem. Next ask: on the physical diagonal x=n-2k, which shell maximizes the false/true factor and where does it cross back to equality at the odd top?
