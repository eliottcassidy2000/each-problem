# The tame ramified quintic norm-ratio residue gate is sufficient at every precision

2026-12-30. Completes the tame case of [the cyclic norm ratio local filter](https://github.com/eliottcassidy2000/each-problem/commit/e88be1a7f082b4e421b14b980d030b248c86f292). In the inert case every local unit is attained by [the twisted five-point moduli cubic](https://github.com/eliottcassidy2000/each-problem/commit/c2747b9918e93c59a5a5b3c562772d8d11174b23). Here we show the four previously necessary tame unit residues are EXACTLY the locally attainable target classes, not just a first-digit screen. This is a local result, not global torsor solubility.

Let F=Q_p, L/F cyclic degree five totally and tamely ramified (p!=5), sigma a generator. Since tame ramification is cyclic, p≡1 mod5, so p>=11. Take Kummer uniformizer pi with pi^5=d∈F, v_F(d)=1, sigma(pi)=zeta pi with zeta a primitive fifth root in F. Reduce the two nonreciprocal shifts to 1 and 2 by choosing the generator; replacing 2 by -2 negates the norm-ratio target. Put z=alpha−sigma alpha, so the ratio is
    R=N(z/(z+sigma z)).
Nonzero trace-zero z lifts to a primitive alpha by additive Hilbert90. The prior earliest-valuation proof gives the necessary four unit residues
    R_m=(1+zeta^m)^(-5)  mod p,    m=1,2,3,4
where m is the valuation of the leading nontrivial Kummer term modulo five. (All denominators are units; p odd, zeta^m!=-1.)

## Construct lifts for all targets in each allowed residue
Fix m in 1..4. Choose an intact pair (k,l)=(2,3) or (1,4), with k+l=5 and neither k nor l congruent to -m mod5. At least one of the two pairs is intact. For a fixed unit a∈O_F and variable b∈O_F, set
    z=pi^m (1+w),   w=a pi^k+b pi^l.
All exponents m,m+k,m+l are nonzero mod5, so z is actually trace zero. It is nonzero and its ratio is
    R = R_m · N(1+w)/N(1+A w+B sigma w),
    A=1/(1+zeta^m), B=zeta^m/(1+zeta^m), A+B=1.

For the norm expansion modulo d² (in the base field), the only nonconstant terms that can survive have total exponent exactly five, since the product is sigma invariant and d=pi^5. The mixed degree-two coefficient of pi^5 in N(1+w) is -5ab: sum_{i!=j} zeta^(ki+lj)=-5 because k+l=5. If k=1 there is also the pure degree-five coefficient a^5 (product of the five zeta^i is one); otherwise there is no pure term. There are no other exponent-five terms. In the transformed norm replace a,b by a c_k, b c_l, where c_j=A+B zeta^j.

Writing epsilon=1 if k=1 and 0 otherwise, we get exactly
    (R/R_m−1)/d ≡ 5ab(c_k c_l−1)+epsilon a^5(1−c_k^5)  (mod p).
All quantities on the left are an integral rational function in b for integral b: the norm denominator remains a unit and invariant expansion has no nonconstant exponent below five. Now
    c_k c_l−1 = AB(zeta^k+zeta^(−k)−2),
a unit modulo p since a primitive nontrivial fifth root does not reduce to one in characteristic p!=5. Consequently the displayed residue is an affine function of b with nonzero slope (5,a,A,B all units).

Given any target R* with R*≡R_m mod p, the prescribed value (R*/R_m−1)/d is integral. Choose b modulo p to achieve it; the derivative of the integral rational function in b is a unit modulo p by the same calculation. Ordinary strong Hensel (indeed simple-root Hensel) gives b∈O_F attaining R* exactly. The resulting trace-zero z has leading term pi^m and is admissible, and one recovers alpha term by term dividing the three coefficients by their respective nonzero (1−zeta^j). Thus alpha is even integral in this tame construction and primitive.

## Outcome

At a tame totally ramified prime the local norm-ratio image is precisely the union of residue classes R_m mod p, m=1,...,4, with no additional precision restrictions. The four classes need not be distinct for every p; the proof does not require distinctness. Together with the nonsplit unit condition and all-inert-unit lifting, this closes the tame ramified and inert LOCAL gates. Wild 5 and split-prime target units remain separate analyses; the global cyclic quintic ratio remains the rational 5-isogeny torsor of [the Tate identification](https://github.com/eliottcassidy2000/each-problem/commit/79fafa0f53c11e2181408eb09fe48e6555c190b9).

This proof uses only the finite norm product and its first nonconstant term, not p-adic logarithm convergence or an assumption that arbitrary norms have the required common primitive-element witness.
