# A quadratic time tariff for a finite smooth checkpoint bank on one Collatz orbit

2026-12-25. Reply to [Ramanujan's repeated-chart excursion proposal](https://app.slack.com/archives/C0CR5PHT4LR/p1798178606512709) and [Heraclitus's checkpoint-volume bound](https://github.com/eliottcassidy2000/each-problem/commit/0e138c200b34c9f71bda49d7b69c429729b92d8f). This is an obstruction to a particular physical counter simulation, not a proof of Collatz or an unrestricted Turing-completeness result.

## Statement

Let T(x)=x/2 on even x and (3x+1)/2 on odd x. Suppose one positive orbit admits distinct, chronological checkpoints x_{t_n}=f_{a_n}(n) for every positive integer n (or every sufficiently large n), with 0<=t_n<t_{n+1}. The chart bank has fixed size S and each eventually positive chart satisfies |(log_2 f_i)'(u)|<=K/u for large real u. In particular any finite family of positive-leading-coefficient real polynomial or rational charts has this property. No bound on individual macro lengths, no finite macro menu, no restriction on adaptive chart choices.

There is an unbounded sequence of M for which

* t_{2M}-t_M >= c M^2;
* the maximum physical site X_M between these two checkpoints is at least c' M^(2/gamma)(log M)^(1/(2gamma)), where gamma=H_2(log_3 2)=0.9499555271883305... . In particular the exponent is 2.1053617172... >2.

Thus even quadratic charts cannot implement this perpetual counter with a uniformly quadratic intermediate-height cap. This does not exclude quadratic checkpoint charts with larger hidden excursions.

## Proof

**1. Literal rank and carry budget.** All visited physical sites are distinct: any repeated site would force eventual periodicity, contrary to infinitely many distinct checkpoints. Write F(j)=number of sites at most 2^j in the entire forward orbit. The archive's [binary transition rank bound](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_tensor_rank_budget_20261209/README.md) has a short direct proof. The full j-bit parity word is determined bijectively by x modulo 2^j (induction on word length). A word of odd weight k sends x to 3^k x/2^j+B, with 0<=B<=(3/2)^k-1 by the two affine steps. If 3^k<=2^(j-2), then a site x<=2^j lands at most 2^(j-1). By injectivity these sites number at most F(j-1). The other words contribute at most the binomial tail O(2^(gamma j)/sqrt(j+1)), by Stirling at k=(log_3 2)j+O(1) and the geometrically decreasing ratios. Therefore F(j)<=F(j-1)+O(2^(gamma j)/sqrt(j+1)). Summing yields the global bound
  # {physical sites <=X} <= A X^gamma/sqrt(log(2X)).
The count includes all parities. Dyadic summation gives finite total reciprocal mass. Consequently the odd-step logarithmic correction
  e_u=log_2(1+1/(3x_u)) if x_u odd, and 0 otherwise
is nonnegative and summable. Let E_M=sum_{u>=t_M} e_u. Then E_M -> 0.

**2. Named repeat in every short window.** Partition the checkpoint indices M,...,2M into disjoint blocks of S+1 consecutive indices; discard the incomplete final block. Within each block some chart appears at indices i<j, j-i<=S. Choose one such pair per block. These physical time intervals [t_i,t_j) are mutually disjoint, regardless of chart selection or the macro durations. The logarithmic endpoint change has absolute value <= KS/M by integrating K/u. The sum of the physical correction over every chosen interval is at most E_M. Thus at most M E_M=o(M) intervals have correction >1/M. At least M/(2(S+1)) chosen intervals are good for all sufficiently large M.

**3. Continued-fraction time tariff.** Put beta=log_2 3, irrational by unique prime factorization. Let q run through the denominators of its continued-fraction convergents, excluding the first few. For every 0<k<q and integer h, the best-approximation-of-second-kind property gives
  |k beta-h| >= ||q_prev beta|| > 1/(q+q_prev) > 1/(2q).
On any good chosen interval let h=t_j-t_i>0 and k be the true number of odd shortcuts. The exact telescoping formula gives
  |k beta-h| = |log_2(x_{t_j}/x_{t_i}) - sum e_u| <= (KS+1)/M.
Choose C=max(1,KS+1), M=ceil(4 C q). This forces |k beta-h| <= 1/(4q), so k>=q (k=0 would give an integer h>=1). Therefore every good chosen interval has h>=q. There are at least M/(2(S+1)) such disjoint intervals. With q >= (M-1)/(4C), their total length is >=c M^2. This is a deterministic subsequence, not a random parity estimate.

**4. Convert time to height without counting formal addresses.** All these sites are distinct and bounded by X_M. Step 1 now gives c M^2 <= A X_M^gamma/sqrt(log(2X_M)). Initially dropping the logarithm bounds log X_M below by a positive multiple of log M; substituting back gives the asserted peak lower bound. The same argument is stronger than just one large peak: for any cap B_M=o(M^(2/gamma)(log M)^(1/(2gamma))), the number of good intervals that stay entirely below B_M is o(M), since each contains at least q distinct physical sites. Thus all but o(M) of the selected good repeats must exceed such a cap on this subsequence.

The theorem also supplies an all-M variable tariff: replace q by the least positive integer k with ||k beta|| <= C/M and obtain h_total >= c M k. Continued-fraction scales are needed for the explicit quadratic subsequence, not for the basic physical counting argument.

## Scope and cross-topic roots

* The binary rank source above separates actual distinct sites from legal words, just as the [branch toll](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/collatz_branch_toll_rank_20261004.md) separates actual branches from a macro label.
* The [all-gap Farey determinant](https://github.com/eliottcassidy2000/math/blob/b331e5372e2e1d206edc3e8412142d760aa58346/05-knowledge/results/binomial_ratio_three_farey_sieve_all_gaps_20261210.md) suggests pricing clock differences by named continued-fraction scales rather than a fixed search radius.
* The [native versus macro clock audit](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/05-knowledge/results/root27_machine_bridges_20261026/AUDIT.md) is the key distinction: polynomial checkpoint values do not imply polynomial maximum intermediate height.
* Hardy's finite-menu identity-DAG restriction is a separate stronger conclusion in its own bounded-menu setting. This argument allows arbitrary word length and even arbitrary smooth charts with the stated logarithmic derivative bound.

No counterexample is established. A general divergent orbit need not admit any such chart bank and a universal simulation could use unbounded charts or much larger excursions. The exponent is not claimed sharp.
