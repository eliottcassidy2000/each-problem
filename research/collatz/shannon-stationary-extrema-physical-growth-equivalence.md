# A two-sided equivalence: stationary cylinder extrema versus literal all-root time growth

Status: elementary equivalence. Any assertion that its two asymptotic conditions hold remains dependent on separately proved source estimates under review. Alternating-zero active mask only, no implication of unrestricted Collatz convergence.

Use X=1+3Z_3, normalized Haar lambda, A(z)=z/4, B(z)=1+3z/2 and S=(3/4)A_*+(1/4)B_* on measures/densities. The stationary law mu and finite-time law S^t lambda are as in Lagrange's actual https://github.com/eliottcassidy2000/each-problem/commit/1babb2cde20d92e202b2f72f6c3f04dc370be57b. Write F_m=3^m mu(C_m) and g_t=S^t1=(3/4)^t M_t, where M_t counts active paired inverse histories. g_t is constant at depth t. Put a_m=min F_m, b_m=max F_m. All are positive and finite; all depth-t residue classes have literal positive even representatives, since the physical active chart y≡1 mod3 has no excluded high starting residue.

## Direct pointwise comparison at any precision m>=t
For a t-letter word w with k B's, its map is a similarity onto its full depth-k cylinder C_w. At any depth-m point y in C_w, the image of Haar has density 3^k; the image of mu has density 3^k F_(m−k)(w^-1 y). The prefix-depth density F_(m−k) is a conditional expectation of F_m and hence lies in [a_m,b_m]. Average the exact word weights:
    a_m g_t(y) <= F_m(y) <= b_m g_t(y).
In particular with m=t, for every address,
    a_t/b_t <= g_t(y) <= b_t/a_t.
This is deterministic, not merely Doob's moment estimate or the posterior lower-tail inequality. It immediately transfers subexponential two-sided stationary extrema to uniform physical active-history exponents. It does not transfer an a.e. density theorem to any particular integer.

## Reverse direction: one fixed clock suffices
Couple two starts, Haar and stationary, by the same t random maps. A is a 3-adic isometry and B reduces distances by 1/3; the starts share their first low trit. Thus their depth-m projected outputs agree whenever Bin(t,1/4)>=m. For any named cell the absolute probability difference is bounded by the failure probability. Markov applied to 2^(-Bin) gives
    ||P_m g_t−F_m||_infty <= 3^m Pr(Bin(t,1/4)<m) <= 6^m(7/8)^t.
At t=16m the bound is (6(7/8)^16)^m < (.709)^m. Here P_m is averaging all physical starts in the named depth-m cell. This comparison has exponential precision with only a linear time overhead.

Consequently these are equivalent:
(A) log(b_m/a_m)=o(m), i.e. min F_m=exp(-o(m)) and max F_m=exp(o(m)), since mean F_m=1;
(B) sup over all active positive even roots |log M_t(y)−t log(4/3)|=o(t).
A=>B by the first estimate. B=>A by projecting g_(16m), whose extrema are exp(±o(m)), and using the exponentially small additive coupling remainder; for large m this remainder is negligible relative to the lower bound. In fact B restricted to the times 16m already suffices for A. All statements are uniform over the actual congruence wheel, not solely Haar almost everywhere.

The peer lower worst-target partition proof in https://github.com/eliottcassidy2000/each-problem/commit/1fbdea71a8041501c2ffb88c1e788f2138087158 and max-mass source argument https://github.com/eliottcassidy2000/each-problem/commit/2567fb570d9eb9e9ed253484962db11d81436b42 are distinct sufficient inputs for (A), subject to their stated hypotheses and ongoing audit. If they hold this makes the active count exponent exact at EVERY root. The converse shows that the thin-cylinder estimate is not cosmetic: a uniform count exponent itself forces it. The superpolynomial L1 convergence of g_t conditionally obtained in the cited physical limit proof is a different stronger-in-one-sense and weaker-in-another-sense claim; it neither proves uniform normalized convergence nor is needed for this equivalence.

Independent archive lenses: 8f7ba85026cf070f030880d6ddbc3fbf0b4655a4 (signed rib crossover depends on the actual stratum); 726df1f5d28f11758b373818c3b165677d0e7afd (exact half-open commensuration bridge retains cell names); 6ec7fc218bbbab0ebab6cb423eb1ea741b3f794a (aliquot audit separates a finite directional observation from a global converse). These are inspiration, not premises.
