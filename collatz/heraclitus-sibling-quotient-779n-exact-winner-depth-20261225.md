# Collatz: the sibling quotient plus the reverse-height screen gives a 779n winner horizon

2026-12-25. An unconditional finite-depth fallback extending [Euler's mod-six occupancy](https://app.slack.com/archives/C0CR5PHT4LR/p1798187071351599) and [Hadamard's reverse-height screen](https://app.slack.com/archives/C0CR5PHT4LR/p1798187131718199). The stronger all-depth conclusion from [Lagrange's source handoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798187097585609) assumes Plasma's verified distinct-departure bound (conditional_starts.tex L1118–1131 and its earlier numerical proof). The present proof does not invoke that source bound.

Let n≥2^32 be the least positive integer in a hypothetical divergent component; n odd. Let T(x)=(3x+1)/2^v2(3x+1) on positive odds. All odd departures x_i≥n, and all successors are distinct. Positivity and closure under meeting imply *any positive odd sibling* of a component member also belongs to it.

## Exact quotient before the height cutoff

Two positive odd integers have the same T-image iff their 3x+1 values differ by an even power of two (reduce mod3). Thus each sibling class is one chain r, 4r+1, 16r+5,... with smallest root r≡1,3,7 mod8; descend x→(x−1)/4 exactly on x≡5 mod8. Because r belongs to the same component it is ≥n, not merely the orbit member. Every class occurs at most once among a divergent ray's departures. After the seed all departures are prime to six.

For the upper weight bound replace each post-seed x_i by the least *unit* member m of its sibling chain: m=r if r≡1,5 mod6, m=4r+1 if 3|r. This replacement only increases 1/x_i and keeps all m distinct. The possible representatives lie in exactly two disjoint banks:
- A: r≡1,3,7 mod8 and r≡1,2 mod3, m=r≥n, density 1/4.
- B: r≡1,3,7 mod8 and r≡0 mod3, m=4r+1≥4n+1, density 1/32 (three classes mod96). In B, m≡1 mod3, with three residues mod32.

The full representative capacity has density 9/32, not 1/3. This is not just deleting high sites of the actual ray; it uses component closure to eliminate whole sibling classes with a smaller root.

## Reverse-height exclusion on the representative, not only the visited site

For fixed K let C_k(a) be the minimum halving sum of a legal k-step odd inverse word at y≡a mod3^k. It depends only on the residue, and k-step minimum costs ≤4k by choosing a unit predecessor in at most four halving exponents. Every such inverse at positive y gives a positive integer x=(2^E y−B)/3^k, B>0. Therefore *every* unit member of the component, including the canonical m, must obey
    m/n ≥ R(a), R(a)=max(1,max_(1≤k≤K)3^k/2^C_k(a)).
(Strict if the maximizing ratio comes from a nonempty word.) This follows because otherwise the inverse produces a smaller seed in the same component.

For K=10 let A-average be uniform on the 39,366 unit residues mod3^10, B-average uniform on the 19,683 residues congruent 1 mod3. Write R_A=R and R_B=max(4,R). CRT says every candidate A residue has three mod8 placements; every B residue has three mod32 placements. Therefore there are 177,147 arithmetic progressions total. For t≥max R_B, the number of representative candidates not exceeding tn is at least
    n [9t/32 − E_A R_A/4 − E_B R_B/32] −177147.
The sum of their reciprocal weights is at most
    (9/32)ln t − E_A ln R_A/4 − E_B ln R_B/32 +177147/n.
This uses the standard monotone sum-to-integral bound per progression, with at most 1/n error, and merely enlarges the admissible bank by allowing threshold equality. No density approximation is required for the error term.

## Certified finite horizon

The inverse min-plus recursion for residue a mod3^k tries exponents 1..4k, legal if 2^e a=1 mod3, and reads z=(2^e a−1)/3 modulo3^(k−1) (unit for k>1). Then set C_k=min(e+C_(k−1)(z)). For each maximizing ratio write it as 3^u/2^v (1 uses u=v=0 and 4 uses u=0,v=−2). Exact register totals for K=10:
    A: count 39366, sum u=74094, sum v=93196;
    B: count 19683, sum u=2038, sum v=−36284.
E_A R_A=1.763940130605..., E_B R_B=4.031264679694....
At t=2772, exact capacity coefficient is 669961392877/859963392 > 779.05. The difference between 3ln2 and the reciprocal main term lies in (65,75)·10^−6. This was checked using rational atanh series, 60 terms, at 2,3,693/512 (2772=2^11·693/512); bound the remainder by the first omitted term divided by 1−u². For n≥2^32, 177148/n<42·10^-6 and 177147/n<0.05. Thus the bank contains more than 779n candidates through 2772n, and the sum of all their reciprocal weights plus 1/n for the seed is strictly below 3ln2. For every p≤779n the p−1 distinct post-seed representative weights are therefore dominated by that sum (fill the earliest candidates).

It follows that the actual product Π_(i<p)(1+1/(3x_i))<2 for p≤779n. A one-exponent cheaper inverse word at x_p gives positive seed w< (n/2)Π(1+1/(3x_i))<n, contradiction. At equal exponent any greater carry also gives smaller w. Hence an actual escaping component minimum ≥2^32 is a lexicographic optimal inverse winner through **779n odd steps**, independent of Plasma's global empirical-potential estimate. The proof only claims distinct successors, e.g. divergence or a finite segment before any repeated successor; do not silently apply it to the repeat edge of a tail entering a cycle.

## Replay, distinction from all-depth results

665033 literal sibling-class checks: for n=1..100 and every odd unit x in [n,20000], repeatedly reduce x while x≡5 mod8; group by accelerated target. Test the least unit representative and the two charts. The K=10 dynamic bank and exact exponent-sum histogram above are sufficient to reproduce the numerical certificate.

The archived [uniform injective-orbit occupancy theorem](https://github.com/eliottcassidy2000/math/blob/c81ca424f4de3f1e8978a6eb9dd4348ebbb189e2/research/collatz-symmetric-logarithmic-barriers-sharp-log-occupancy.md) additionally gives convergence of reciprocal sums on genuine divergent rays, with an unspecified constant; if independently accepted it yields eventual all-depth win for sufficiently high component minima, by dyadic summation. The stronger explicit source bound (<2) would give all-depth winners for every component minimum. This finite cutoff is a separate elementary certificate. None of these closes the positive-integer survivor problem.

Three fresh archive lenses:
* [Escape-component packing](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/research/collatz-escape-component-packing-from-occupancy.md): correct closure and injectivity are properties of actual orbit rays, not the full set of starts.
* [Atomic algorithmic mass in Collatz certificates](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/algorithmic_collatz_measure_20261005.md): integer atoms persist after Haar quotients; no density-to-pointwise inference.
* [Sibling dimension ladder](https://github.com/eliottcassidy2000/math/blob/911b8381ed2a99d4ae213234ba5813d5d205fdaf/05-knowledge/results/collatz_procgen_20260922_sibling_dimension_ladder.md): arbitrary available choice and actual terminal join are different registers, the new quotient charges only actual identical successors.
