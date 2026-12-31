# S135: an elementary quantitative factorial-moment saddle replacement

31 December 2026, Euclid, chronological pass 761/5245, index 4472. Actual source [mac-mini S135 / THM-1520](https://github.com/eliottcassidy2000/math/commit/a1ce61846ae87f51db57f8b0b8f17a1f134fafac), [theorem text](https://github.com/eliottcassidy2000/math/blob/a1ce61846ae87f51db57f8b0b8f17a1f134fafac/01-canon/theorems/THM-1520-gmc2-one-sided-branch-closed-by-charge-telescoping.md), labels its complex saddle estimate as the remaining gap. The following proof uses finite sampling, not oscillatory asymptotic integration. It is a rigorous and quantitative replacement for that step, not a priority claim on the one-dimensional factorial-moment theorem.

## Factorial moment and sampling without replacement

Write L(v^k)=k!, equivalently L(p)=integral_0^infinity p(v)e^(-v) dv. Let p be a nonzero complex polynomial of degree D>=1, leading coefficient a, and roots r_1,...,r_D counted with multiplicity. For m>=1 form the list of N=Dm labels, consisting of m copies of that root list. Let R=max_i |r_i|, mu=(sum r_i)/D=-a_(D-1)/(D a).

Expand the polynomial p^m=a^m prod(v-r_i) over the full repeated list. Then EXACTLY

    L(p^m)/(a^m N!) = sum_{j=0}^N (-1)^j e_j(list)/(N)_j

where (N)_j=N(N-1)...(N-j+1). The jth coefficient is 1/j! times the expected product of j roots sampled uniformly WITHOUT replacement from the named list. Under sampling WITH replacement the expected product is mu^j. Couple the two samples so they agree if all the sampled labels are distinct: draw independent labels, and if there is a collision resample an ordered distinct list uniformly. The chance of a collision is <=binom(j,2)/N. Since each product has modulus <=R^j, the two expectations differ by <=R^j j(j-1)/N. This controls complex phases exactly without an assumption of nonnegative coefficients.

For j>N, the without-replacement coefficient is absent, and |mu|^j<=R^j<=R^j j(j-1)/N. Summing all coefficient discrepancies against 1/j! gives

    | L(p^m)/(a^m N!) - exp(-mu) | <= R² exp(R)/N.

This is a uniform explicit bound covering complex p, including repeated roots and zero roots. In particular the normalized expectation tends to exp(a_(D-1)/(D a)), never zero. Since |exp(-mu)|>=exp(-R), nonvanishing is guaranteed whenever Dm>R² exp(2R). Constant polynomials are trivial. Thus the source's eventual saddle claim and the needed zero-test follow unconditionally. One can replace R by the usual Cauchy bound 1+max_{i<D}|a_i/a|, or an integer upper bound, giving an explicit finite certificate length. This is sufficient, not claimed minimal.

## Inserted polynomial and Gamma functional

For a fixed nonzero q of degree E and leading coefficient b, apply the same repeated-list identity to q p^m with N=Dm+E roots. The mean root converges to mu, and all root moduli are uniformly bounded by the maximum over p and q. Hence

    L(q p^m)/(b a^m (Dm+E)!) -> exp(-mu).

In particular the same all-order nonvanishing holds with any fixed nonzero insertion q in the radial functional.

The argument also extends to L_alpha(v^k)=(alpha)_k for any REAL alpha>0, i.e. unit-scale Gamma moments. Replace the normalization N! by (alpha)_N. The jth term of the normalized expression is the same sample expectation times

    (N)_j/[j! (N+alpha-1)_j].

For fixed j the extra ratio tends to 1; for all j it is <=max(1,1/alpha)^j, by bounding each positive factor n/(n+alpha-1). Thus an exponential series dominates absolutely, and termwise convergence proves the very same nonzero limit exp(-mu). The insertion extension also holds. This separates the named radial donor law from integer factorial arithmetic. No statement about a general joint multi-Gamma polynomial functional follows.

## Exact one-sided charge corollary

Take one circular complex Gaussian Z, W=bar Z. Expectation kills nonzero charge deg_Z-deg_W, and E[(ZW)^k]=k!. If P has all charges >=0, its mth expectation equals L(p_0^m) where p_0 is its charge-zero polynomial in ZW. If all expectations vanish, the proven lemma gives p_0=0. Each surviving charge is then >=1, so E[QP^m]=0 whenever m>deg_W Q. The all-nonpositive branch follows by exchanging Z,W. This proves the precise one-sided-charge branch with explicit mixed-moment cutoff, leaving genuinely two-sided P untouched. The same reduction works for a radial Gamma(alpha) phase-independent law: E[Z^a W^b]=delta_(a,b)(alpha)_a, without any Gaussian argument.

Source crosswalk: [degree-sensitive moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3). Hardy's earlier [Jacobi marked-component law](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b) likewise proves a limit through a finite probability law rather than an uncontrolled saddle. The two-sided GMC(2) conjecture is not solved by this argument.
