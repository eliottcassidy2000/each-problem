# Pairwise coprime near-equal runners still have a linear independent-density deficit

Source [kind-pasteur June 13 S1 / THM-497](https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873), [covering reflection](https://github.com/eliottcassidy2000/math/blob/f6a1bc16fbb6bc49222beb25337e4f60ec59b873/07-reflections/lrc14-covering-cardinality-permits-structure-forbids-kps1.md). The archive observed that the heuristic independent prime-shell deficit can be much too optimistic for correlated tuples. The exact shared-phase AP13 mean below was already computed in [S137](https://github.com/eliottcassidy2000/math/blob/6610cb523af44432eb9fa6270b85a64f2cfaf8ba/05-knowledge/results/lrc_exact_Usym_PZ_opus_S137.out). We prove a general realization of such means by arbitrarily large, mutually coprime, near-equal physical speeds and an explicit linear prime-shell discrepancy.

## General pairwise-coprime lift

Fix distinct nonnegative integer offsets c_i, i=1..r, and choose D positive divisible by each nonzero difference |c_i−c_j|. Put a=MD+1 and v_i=a+D c_i. Every v_i is coprime to D. A common prime divisor of v_i,v_j divides D(c_i−c_j), whose prime factors divide D. Therefore these speeds are pairwise coprime. As M→infinity the minimum tends to infinity and max/min tends to 1.

Fix a forbidden open/closed arc around 0 of length 2η with 0<η<1/2; endpoints do not affect measure. Let μ(a,D) be Lebesgue measure of times when every ||v_i t||>η. Let F(s) be the fraction of base phases u with all ||u+c_i s||>η. If g ranges over cyclic gaps between the marked points c_i s mod1, then
F(s)=sum_g (g−2η)_+.
Repeated coincident points can be included with zero gaps. This is exactly the uncovered length between arcs of length 2η, and does not treat runner restrictions as independent.

Write t=(k+u)/a with k=0,..,a−1, u∈[0,1). The base phase a t is u, while the relative phase D t differs from Dk/a by Du/a. Freezing the latter changes the i-th point by at most c_i D/a. A strict membership bit can differ only within that distance of one of the two forbidden-arc endpoints, a set of u of measure at most 4c_i D/a (also valid when bound exceeds one). The union bound therefore gives
| μ(a,D) − a^{-1} Σ_k F(Dk/a) | <= 4D Σ_i c_i/a.
Since gcd(a,D)=1 the grid Dk/a permutes the ordinary a-grid. The shifted-arc symmetric difference bound gives |F(s)−F(s')|<=2 Σ_i c_i |s−s'|. Ordinary Riemann summation thus proves
| μ(a,D) − ∫_0^1 F(s) ds | <= (4D+2) Σ_i c_i/a.
This applies to any fixed offset pattern, and permits arbitrarily large and close positive pairwise coprime speeds without losing the actual shared-phase observable.

## Explicit 13-speed counterfamily to the independent asymptotic

Take c_i=i (i=0..12), D=lcm(1,...,12)=27720, η=1/14. Define N=7D=194040. F is continuous piecewise affine: changes of circular order occur at s with denominator d<=12, and each gap slope is an integer of absolute value at most 12, so the additional threshold g=1/7 occurs only at rational points with denominator dividing 7d, or the gap stays identically at threshold. Every knot is on the N-grid. Periodic trapezoidal integration is then exact. For k=0,..,N−1 sort p_i=(ik) mod N, include cyclic gap to p_0+N, and sum max(0,p_{i+1}−p_i−N/7) over these gaps. The integer total over all k is 4,767,285,600 and N²=37,651,521,600, so
L=∫F=8599/67914=0.1266160143711164... < (6/7)^13=0.1348005719238555....
The fraction agrees with the earlier shared-phase moment calculation, now independently replayed by a complete grid certificate. An explicit strict comparison is integer cross multiplication; no floating estimate is needed. The lift gives |μ−L| <= (312D+156)/a. E.g. a=100000D+1 makes this <0.003121; hence μ is positive and strictly below the independent prediction, by >0.005. M can be taken arbitrarily larger for whichever desired minimum or closeness bound is given.

For any fixed such tuple S, the strict safe set is a finite union of rational open intervals with at most 2Σv_i endpoints on the circle. For each prime q tending to infinity, the number W(q,S) of unit residues b with ||bv_i/q||>1/14 for all i equals
W(q,S)=q μ(a,D)+O(Σv_i).
Indeed the count of b/q in each interval differs from q times interval length by at most 2, and 0 is unsafe. Thus W−q(6/7)^13 has a strictly negative linear term as q→infinity, even for pairwise coprime arbitrarily large almost equal runners with positive strict-safe measure. It contradicts an independent-main-term O(sqrt(q) polylog(q)) claim even allowing the implied constant to depend on this fixed S. It also contradicts a universal estimate under only large minimum, near-equal speed or pairwise-coprimality assumptions. Primality of q does not remove the shared phase. This is NOT a counterexample to Lonely Runner, since the tuples have positive safe measure; the needed estimate must retain the joint offset pattern or a conditional phase register.

## Exact replay and independent audit

The 194040-node periodic grid was computed directly using integer gap lengths, summing 2,522,520 gap contributions. A separate mathematical pass independently reproduced the numerator, denominator and exact limit, and checked the pairwise gcd, freezing bound, knot exhaustiveness and shell count. The proof covers every positive integer M and every fixed finite offset pattern as stated; asymptotic conclusions require M sufficiently large and then q→infinity for fixed tuple.
