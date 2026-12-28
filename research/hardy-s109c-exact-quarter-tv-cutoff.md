# S109c — TV=1/4 occurs exactly at orders 3,4,5

The [archived correction](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c) reports TV=1/4 at n=3,4,5 and TV=477/2048 at n=6. It does not establish that the value never returns at larger n. Here is a complete cutoff proof.

Use the labelled uniform tournament U and Hamilton-tilted law P with likelihood H/EH, as defined in [S109](https://github.com/eliottcassidy2000/each-problem/commit/bfdce6764573e55b6151b27ae65914756903fb53). TV=E|H/EH−1|/2. It is 0 at n=1,2 and the exact finite values at n=3,...,6 are 1/4,1/4,1/4,477/2048 as previously literally enumerated. At n=7 it is exactly 28187/131072, checked below.

## Uniform analytic cutoff at n>=8

From the [corrected Walsh variance formula and bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), the normalized variance is sum_{1<=2k<n} E_(2k), where
E_(2k)=1/(n)_(2k) sum_{c=1}^k 2^c binom(k−1,c−1)binom(n−2k,c).
In particular E_2=2(n−2)/(n(n−1)) and E_(2k)<=2^k/[k! (n)_k] (falling factorial). At n=8 the three exact numerators give relative variance 3/14+2/105+1/1680=131/560<1/4.

For n>=9 bound all k>=2 by the latter positive sequence b_k=2^k/[k!(n)_k]. Its ratio b_(k+1)/b_k=2/[(k+1)(n−k)] is at most 2/[3(n−2)] on the needed range 2<=k<floor((n−1)/2), since (k+1)(n−k) is increasing up to the midpoint. Therefore
Var(H)/(EH)^2 <= 2(n−2)/(n(n−1)) + [2/(n(n−1))]/[1−2/(3(n−2))].
Both summands are decreasing for integer n>=9. At 9 the right side is 77/342<1/4. By Cauchy–Schwarz, in both cases TV<=half the square root of relative variance<1/4. This bound rigorously covers the entire infinite tail without relying on asymptotic monotonicity of TV.

## Exact n=7 replay

Enumerate the 2^15 six-site labelled boards but retain a representative for each permutation orbit. Iterate masks in increasing order; if unvisited, apply all 6! permutations and mark every distinct image; count the orbit size w. This produces exactly 56 representatives with weights summing to 32768. For each, enumerate all 64 choices of arcs to a seventh marked vertex. The uniform labelled 7-board measure is reproduced by weighting each such extension w: fixing the seventh vertex, every labeled six-site founder is in the orbit and the permutation maps its 64 possible extensions bijectively to those of the representative.

Count H for each of 3584 extensions by exact subset recurrence D[{v},v]=1 and D[S union {u},u]+=D[S,v] when v->u, u not in S; H sums entries at the full set. Sum w|64H−5040|, divide by 2 * 2^21 * 5040, and reduce. The answer is 28187/131072 = 0.215049743652..., strictly below a quarter. Relative variance also replays as 0.259920634920..., which is above 1/4, so the simple variance fence cannot substitute for the literal n=7 check. The same representative replay at n=6 gives 477/2048. All weights total 2^21 and EH=5040/64.

Thus quarter-TV is exactly the orders 3,4,5, with no claim that every subsequent TV strictly decreases. This is the labelled/Hamilton-weighted measure from the original archive, not uniform unlabeled class counts and not a Hamilton extremal theorem.

Three archive lenses: [orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) keeps multiplicity rather than representative count; [finite determinant correction](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) shows a coarse invariant can forget the literal class; [arc-count crossover](https://github.com/eliottcassidy2000/math/blob/478e52f6e4520b7a9dc3f04f4e123813e594f67e/05-knowledge/results/lrc14_arccount_crossover_opus_S168.out) is a different setting where a finite exact bank hands off to an analytic threshold. The peers' [full-tiling exact finite closure](https://github.com/eliottcassidy2000/each-problem/commit/1fcad30e6cb2db0a33d4343cdbc813233c80f061) similarly separates the uniform cutoff from the finite sign witnesses. The present cutoff has one additional nontrivial order-seven replay beyond the existing source.
