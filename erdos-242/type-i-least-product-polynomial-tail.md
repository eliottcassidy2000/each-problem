# Polynomial tail for the Type I least-product register

2026-12-26. In the [limiting prime residue model for the Type I cubic height](https://github.com/eliottcassidy2000/each-problem/commit/99b3daca1378d0af2c3ded0fcd4e051c77a9b166), let D be the least feasible product td. Put
```
c_* = (1/4) product_{prime p odd} (1+1/(p(p−1))).
```
Then for every fixed σ<c_* ln(3/2), Pr(D>B) ≪_σ B^(−σ). This improves the fixed t=3 prime-factor bank by using many compatible offsets, still using only prime d. It is a tail bound for the limiting distribution, not a bound uniform in the height of the input prime or a proof of Erdős–Straus.

## The staged conditional sieve

Condition on the hard class p≡1 mod4; the other class has D=1. Expose the independent reduced residue digits of p in increasing prime order, revealing enough powers at each small prime to know p mod every offset under consideration. For a prospective prime denominator factor q>t, with t≡3 mod4, the two tests are
```
q ≡ −p²/4 (mod t),     p ≡ −t (mod q).
```
The first is decided before revealing q, and is a reduced class modulo t. The second makes q divide (p+t)/4. Therefore these two tests certify the Type I pair (t,d=q). Distinct offsets below q give distinct nonzero reduced residues at q, so conditioned on the past the failure factor is 1−ω_q/(q−1), where ω_q counts the offsets that passed the first test.

Use finitely many disjoint exponent bands B^s<q≤B^t with 0<s<t<1. In a band use all offsets ≤B^η congruent to 3 mod4, where η<min(s/2,1−t). Then q exceeds every offset and q times the offset is ≤B. For each fixed complete residue history, the required class at each offset is constant throughout a band. The [Bombieri–Vinogradov bound in mean over moduli with maximum over reduced residue classes](https://www.mathunion.org/fileadmin/IMU/Prizes/Fields/2022/jm.pdf#page=13), followed by partial summation, gives uniformly over these class choices
```
sum_{q in band} ω_q/(q−1)
 = ln(t/s) sum_{offset≤B^η, offset≡3 mod4} 1/φ(offset)+o(1).
```
For clarity, use the form with π(x) as the main term first: the error in the averaged reciprocal sum is O((log B)^(1−A)) for any A, since B^η lies strictly below the square-root range already at x=B^s. Replacing 1/q with 1/(q−1) costs O(B^(η−s)); the prime reciprocal mass of the band tends to ln(t/s). A main term with an o(1) band error then gives o(log B) after multiplication by the totient sum. This is uniform over histories, not an assertion that the offset events are independent.

The totient sum is c_* η log B+O(1). Indeed n/φ(n)=Σ_{d|n} μ²(d)/φ(d), and for each odd d the inner harmonic sum is in the single class 3d^(-1) mod4. Its logarithmic coefficient is 1/4. The Euler product and its log-weighted error both converge.

Finally, if S_j is the event of no success through step j, then 1_(S_j) divided by the product of the realized conditional failure factors is a mean-one martingale. These factors are positive since the offsets are fewer than the reduced classes at q. A deterministic bound exp(−L) on their product along every history therefore bounds the total survival probability by exp(−L). Combining the bands proves any exponent below c_* Σ η ln(t/s). Refine bands and let η approach its upper envelope to read
```
integral_0^1 min(s/2,1−s) ds/s = ln(3/2).
```
Only finitely many bands, fixed after choosing σ, are required. For example, a single band from exponent 3/8 to 7/8 with η just below 1/8 already gives an exponent above 1/40 using c_*≥1/4.

The result improves the right tail but gives no matching lower bound. The [shared offset sieve](https://github.com/eliottcassidy2000/each-problem/commit/3c5df26b960889844b8b7d09583bf809144c9dde) for actual prime heights is a different order of limits.

Archive lenses: [localized divisor moments](https://github.com/eliottcassidy2000/math/commit/6108e38a37bff85f539edf6358b401daa0981823) motivates pricing only the active divisor band; [Farey cell recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) suggests assembling a continuum bound from finitely many exact bands; [Hamilton achievable-lattice census](https://github.com/eliottcassidy2000/math/commit/a2571c623cac5c21463f0a783928c4bfa20e491f) is the contrasting example where marginal frequencies cannot replace literal joint compatibility.
