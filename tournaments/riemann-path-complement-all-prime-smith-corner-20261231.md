# Complete complement-path-forest critical group: the remaining Lucas border does not cancel

Joint continuation of [bicycle transfer 1013](https://github.com/eliottcassidy2000/each-problem/commit/a3b83a7561d906ddd7752ff4308095932fe595a7), [odd-order prime-to-order splitting](https://github.com/eliottcassidy2000/each-problem/commit/2e7f08a04eeacbb1e110c50a7b250e1de1999106), [Hadamard's grounded arrowhead theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798713255786719), [Ramanujan's dyadic path ratio](https://app.slack.com/archives/C0CR5PHT4LR/p1798713327973049) and [odd prime extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798713360966959), and [Hardy's general grounded tree moment compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798713388343599). We retain their proofs as inputs, and close the remaining corner valuation for every prime dividing n in the path case.

Let n>=5, F be a disjoint union of paths P_l with component lengths l_i including singleton paths, sum l_i=n, and G=K_n minus F. It is connected. Let S_0=0,S_1=1,S_(j+1)=(n-2)S_j-S_(j-1). At p not dividing n the critical p-group is the direct sum of cyclic groups with exponents v_p(S_(l_i)), since the path shifted blocks have determinant n S_l and unit maximal proper minor and the constant/zero-sum splitting is integral at these primes.

For p dividing n, use the actual grounded arrowhead formula. Write f=v_p(n), beta_l=S_l/(S_l+S_(l-1)), gamma=sum beta_l/n=1-sum q_l, where q_l=1^T U_l^-1 1 and U_l is the shifted Laplacian with one end grounded. The denominator is a p-unit. Let b_1<=...<=b_t be the sorted valuations v_p(beta_(l_i)). Hadamard proved that for t>=2 the t nonzero Smith factors have valuations

    a, b_1+b_2-a, f+b_3, ..., f+b_t,   a=min(v_p(gamma),b_1).

For t=1 the sole factor has valuation v_p(gamma); zero valuations are omitted from the critical p-group. Here the word nonzero refers to the Smith factors themselves, not their valuations. Ramanujan proved the following individual valuations:
* p=2: b(l)=0 for odd l; b(l)=v2(n-2)+v2(l)-1 for even l.
* p=3: b(l)=0 if 3 does not divide l; b(l)=v3(n-3)+v3(l)-1 otherwise.
* p>=5: b(l)=v_p(l).

We show that the border contributes NO additional unspecified cancellation for a path forest. If any length is a p-unit, there must be at least two p-unit lengths since their sum is n divisible by p. Thus b_1=b_2=0 and the corner is immaterial. In the remaining branch all l_i are divisible by p (including the case t=1). Then

    v_p(gamma) = 
        v2(n-2)-1     if p=2 and n=2 mod4;
        v3(n-3)-1     if p=3 and n=3 mod9;
        0             otherwise.                         (1)

This is the new part. In each case g=v_p(gamma) is below every b_i, so a=g. The entire Smith profile at every prime is now explicit from n and the component lengths (with integer Lucas evaluations at p not dividing n). No matrix size or unknown p-adic sum valuation remains.

## Proof of (1)

At p|n, the shifted grounded path inverse reduces modulo p to the negative inverse of the ordinary grounded Laplacian. Root at an end. Its entries are min(i,j), i,j=1..l-1, as seen from the path-incidence factorization, and their sum is sum_(j=1)^(l-1) j^2. Thus

    gamma = 1 + sum_i sum_(j=1)^(l_i-1) j^2  mod p.

If p>=5 and p|l_i, each sum vanishes mod p, by the polynomial j-square sum with denominator6 a unit. Hence gamma is a unit.

For p=2 and all l_i even, the inner sum is l_i/2 mod2. Thus gamma is odd when n=0 mod4. When n=2 mod4 put A=v2(n-2)>=2. Individual beta_l valuations are A+v2(l/2), so beta_l/2^A is odd iff l/2 is odd. As sum(l_i/2)=n/2 is odd, sum beta_l has exact valuation A, and division by n loses exactly one. This proves the dyadic branch.

For p=3 and all l_i divisible by3, the inner sum is 2 l_i/3 mod3, by summing blocks (0,1,1). Thus gamma is a unit unless n=3 mod9. In that exception put B=v3(n-3)>=2, l=3k, x=n-2, V_3=x^3-3x (trace of the third companion power). The Lucas composition S_(3k)(x)=S_3(x) S_k(V_3) gives

    beta_(3k)/S_3(x) = S_k(V_3)/(S_(3k)(x)+S_(3k-1)(x))
                    = k mod 3.

Indeed x and V_3 both equal -2 mod3, so S_j at either coefficient is (-1)^(j-1)j mod3. The denominator is (-1)^(3k-1) (a unit), whose sign cancels the numerator's (-1)^(k-1). Now sum k=n/3=1 mod3, and S_3=(n-3)(n-1) has valuation B. The sum beta_l has exact valuation B, division by n loses exactly one. QED.

## Replay and examples

Direct reduced complement Laplacian valuation-pivot elimination agrees with the resulting formulas on every integer partition into path lengths at even n=6..26 for p=2 (6,543 matrices, including 369 entirely even banks). For p=3,5,7 dividing n in 5..26 the counts of independent partition matrices were 3,046, 2,810, 942 respectively, including 89 with all lengths divisible by their prime. Total 13,341 exact modular Smith comparisons, precision 2^18,3^12,5^8,7^7; no capped pivot and products below 2^40. This is direct reduction of the actual complement, not a replay of the arrowhead matrix.

For one missing spanning path, the sole p-primary exponent at p|n is v2(n-2)-1 when n=2 mod4 and v3(n-3)-1 when n=3 mod9, and zero otherwise. The n=2 mod4 case proves the even part of the archived mod12 bicycle law and gives its full direct successor. The p=3 exception expresses the adjacent n-3 factor rather than path length. At n=18 with 3 divisible lengths (3,3,6,6), the corner is a 3-unit; at n=12 with lengths (3,3,6) it has v3=1. For arbitrary branching missing trees the grounded moment may still depend on the actual geometry, as Hardy's half-form counterexample demonstrates. Cyclic missing components at primes dividing n are not covered by this tree arrowhead theorem.

## Three actual archive lenses

* [Honeycomb tail inverse](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/honeycomb_cyclic_skew_tree_tail_inverse_20261211.md), L1–50, separates scalar tree products from the lost shift structure. Here the scalar beta ratios suffice after a literal grounded projection, not an arbitrary spectral equivalence.
* [Robust digit-cut tree tensor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/hadamard_erdos40_robust_digit_cut_rank_and_tree_tensor_20261211.md), L1–50, treats actual partial branches and two-cut support without assuming cancellation-free coefficients.
* [Marked square Poisson CRT budgets](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/kaczynski_sparse_random_crt_poisson_savings_from_marked_squares_20261211.md), L1–50: attached-tree root response rather than just size governs savings in a cyclic component. The new path theorem says precisely that the prime-divisor seam can instead be priced by component sizes for this restricted family.

This is an all-order theorem for ordinary complement-path critical groups, using the cited peer arrowhead and Lucas formulas. It is not a claim of novel literature priority, a general metagraph theorem, or a Chan–Pak proof.
