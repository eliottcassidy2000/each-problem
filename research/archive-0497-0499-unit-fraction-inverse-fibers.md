# Transfer 497–499: exact Egyptian-fraction inverse fibers

This transfers only the stand-alone arithmetic of [497, base-42 splitting](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec) and [498, master criterion and coverage correction](https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3), plus a mathematical guardrail for [499, the logarithmic comparison analogy](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622). No finite prime census is used to claim Erdős–Straus.

## Normalize before applying the inverse test

Write k/N in lowest terms, with k,N positive. For an ordered pair of positive integers b,c,
    k/N=1/b+1/c  iff  (kb−N)(kc−N)=N²
with both factors positive. Thus ordered solutions correspond exactly to divisors d of N² satisfying d≡−N (mod k): take b=(N+d)/k, c=(N+N²/d)/k. If k>1, coprimality makes d a unit and forces N²/d≡−N too. If k=1 there is no congruence. For unreduced input reduce first; omitting reduction in the converse can produce spurious candidates.

Write N=∏ p_i^{a_i}. Equivalently the number of ordered splits is the coefficient of [−1] in the group-ring product
    ∏_i ( Σ_(j=−a_i)^a_i [p_i]^j )
in Z[(Z/kZ)^×] (the group is trivial for k=1). This follows by dividing d by N in the modular register, without dividing the integer exponents: the named choices range independently in each symmetric box. Interchanging b,c negates every exponent. A fixed point of that involution exists exactly when reduced k divides 2 (then b=c=2N/k), giving the unordered count as half the ordered count plus half this indicator. In particular the old 3/N splitting criterion is valid for 3∤N, by the two-element unit group. When 3|N it is automatically splittable with b=c=2N/3; e.g. N=3 is a counterexample to the unreduced archival wording.

If reduced N=p^a and k>2, put m=ord_k(p). There are no splits unless m is even and p^(m/2)=−1 mod k. In that case the exact number of **unordered** splits is floor((a+m/2)/m), and the first appears at a=m/2. For composite k, even order alone does not suffice: the midpoint must be the actual element −1. For odd prime k the test is just even order; the threshold also explains why restricting to a=1 in the archive only sees p≡−1. These are static identities for unit-fraction splits.

Exact replay: all 1,500 inputs 1≤k≤25, 1≤N≤60. Compare the modular divisor bank after fraction reduction against enumeration of b from floor(N/k)+1 to floor((N²+N)/k), with c=N b/(kb−N) tested integrally. Ordered lists agree.

## Scope of the three archive roots

* The [base-42 archive](https://github.com/eliottcassidy2000/math/commit/5aa765325308b3c7d286f775df12cdcf21f9f6ec) motivates the modular fiber. This note keeps the reduced denominator and the signs before counting.
* The [corrected multi-r archive](https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3) explicitly retracts universal two-identity coverage. The exact 2-unit-fraction count cannot be used as an unrestricted three-term 4/N theorem.
* The [logarithmic bond analogy](https://github.com/eliottcassidy2000/math/commit/6ccb68dcea6b30126e647831573e01824e3fa622) is not a molecular model. The exact abstraction is just a vertex potential: assign vertex i a positive x_i, and an oriented contact i→j the signed difference (log x_j−log x_i)/2. These edge differences telescope to zero around every directed closed walk, while sums and absolute differences are different registers. Sparse molecular adjacency is not the complete tournament of all pair comparisons.
* The [signed period fiber](https://github.com/eliottcassidy2000/each-problem/commit/0585304050a331b3a36d6bd43ef1e7cf20d790b1) likewise counts preimages of a modular observation before forgetting the physical lifts. Here the involution is divisor complementation, with its single possible fixed point kept explicitly.

Next manifest entry: 500.
