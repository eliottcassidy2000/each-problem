# Pair estimators for Hamilton Walsh energy: an exact cancellation saves a power of the sample budget

Cycle pass 569, index 305: [Kind-Pasteur S108f](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff). The archived Fourier pair expansion mistakenly drops opposite shared arcs and restricts to compatible pairs when extracting an individual Walsh level. Its own output shows that every proposed coefficient fails. Compatibility is needed for the actual second moment at t=1, **not** for the coefficients of the signed overlap polynomial. The corrected identity admits two unbiased pair estimators with sharply different sampling costs.

## Theorem

Fix k≥1 and let P be the identity directed path on [n], Q an independent uniform permutation path. Let s and o count same- and opposite-direction shared arcs; consider only undirected edges of P that Q uses when defining subsets. Write A_k=||R_(2k)||₂² for normalized random-tournament Hamilton path count R=H/EH. Define

X_k = [t^(2k)] (1+t)^s(1−t)^o,
Y_k = number of 2k-subsets of shared *undirected* P edges having all runs of consecutive edges even.

Both EX_k=EY_k=A_k. As n→∞ at fixed k,

A_k∼ 2^k/(k! n^k),
Var(X_k)→2^(2k)/(2k)!,
Var(Y_k)∼ A_k.

Consequently the relative mean-square error of the average of B independent pair reads is asymptotic to (k!²/(2k)!)n^(2k)/B for X and (k!/2^k)n^k/B for Y. At a fixed relative RMS error budget the positive even-run estimator needs a factor order n^k fewer samples than the raw signed one. This is a comparison of two estimators, not a minimax bound on all algorithms (the exact energy formula can of course be evaluated directly).

For B=floor(λ n^k), the sum of B independent Y_k reads converges to Poisson(λ 2^k/k!). In contrast X_k has a nondegenerate integer-valued Poisson-polynomial limit on a single draw. For B→∞, centered independent draws of X_k satisfy a triangular-array CLT with the stated limiting variance.

## Proof

In the permutation/Walsh expansion of R, the coefficient of a named support E is the expectation over a uniform directed path P of 1[E⊆P] times its orientation sign product. Squaring and summing all |E|=2k exchanges sums over P,Q,E. Relabel P to identity. Each shared edge can be marked with sign + if both orientations agree, − if they disagree, or not marked. Hence the exact polynomial whose coefficient is the shell energy is E[(1+t)^s(1−t)^o], and EX_k=A_k. In particular no test for o=0 was applied. At t=1 the product vanishes for incompatible pairs, as required for D_n(2)/n!, but extracting coefficients before evaluation retains their cancellation.

Now fix one subset E of identity edges, with c maximal runs. Conditional on Q containing E undirected, contracting all runs gives n−2k units and each run may independently reverse, with equal probability (regardless of other accidental common edges). The sign average of E is zero if any run has odd length and is one otherwise. This is a **termwise** cancellation, not a claim that Y is the conditional expectation of X given the entire intersection graph. If E has only even runs its positive contribution is just the indicator that Q contains E. This gives EY_k=EX_k exactly. Counting those E gives the corrected even-forest expression and its leading c=k term (k separated two-edge wedges), hence A_k∼2^k/(k! n^k).

For Var(X_k), let X^(j)=[t^j](1+t)^s(1−t)^o for any j. The [bivariate succession expansion](https://github.com/eliottcassidy2000/each-problem/commit/75e6b7c7a5bf2b7b8e133cc46536aee342183143) gives, uniformly on bounded complex t,u disks,

E[(1+t)^s(1−t)^o(1+u)^s(1−u)^o]
 = exp(2tu)[1+(2t²+2u²+2tu−2t²u²)/n]+O(n^−2).

Indeed substitute x=(1+t)(1+u), y=(1−t)(1−u) in that expansion. Coefficient extraction shows the signed polynomial reads of distinct degrees are asymptotically orthogonal, with limiting raw second moments δ_(j,l)2^j/j!; the displayed correction supplies their first off-diagonal mixing. Positive-degree means tend to zero. This proves Var(X_k) and the joint Poisson-polynomial limit from (s,o)→independent Poisson(1) variables. Higher moments of each fixed-degree signed polynomial are uniformly bounded by a fixed exponential moment of s+o, bounded by the same bivariate pgf, giving Lindeberg for the independent-draw CLT.

For Var(Y_k), Y_k(Y_k−1) counts ordered distinct even-run supports E,F. Their union has l≥2k+1 marked edges and c runs, each containing at least two consecutive edges (it contains an even run from E or F). Thus c≤floor(l/2). For fixed k there are O_k(n^c) such unions with fixed l,c and boundedly many splits into E,F. Probability that Q contains the union is 2^c/(n)_l by contraction. Therefore E[Y_k(Y_k−1)] = O_k(n^(-k−1)), since c−l≤−ceil(l/2)≤−k−1. Also (EY_k)^2=o(EY_k), giving variance asymptotic to the mean. With B~λ n^k, probability any Y≥2 is O(B n^(-k−1))=O(1/n); indicator Y≥1 has probability A_k+O(n^(-k−1)). The binomial rare-event limit proves the Poisson statement and the sample-cost comparison follows directly from variance/B.

## Exact replay

For n=3,...,8 enumerate all reference-relative permutations. Compute X by the alternating binomial coefficient Σ_j(−1)^j binom(o,j)binom(s,2k−j), and Y by enumeration of submasks of shared undirected bonds, accepting only even runs. Both means equal the exact even-forest numerator. Results (per n, each tuple is sum X, sum X², sum Y, sum Y², count Y>1): [{"n":3,"perms":6,"moments":[[2,2,2,2,0]]},{"n":4,"perms":24,"moments":[[8,28,8,12,2]]},{"n":5,"perms":120,"moments":[[36,200,36,56,6],[2,2,2,2,0]]},{"n":6,"perms":720,"moments":[[192,1368,192,296,34],[16,72,16,28,2]]},{"n":7,"perms":5040,"moments":[[1200,10104,1200,1800,194],[108,1056,108,216,18],[2,2,2,2,0]]},{"n":8,"perms":40320,"moments":[[8640,82848,8640,12576,1320],[768,12232,768,1568,122],[24,132,24,48,2]]}]. For example at n=8, k=2, sums are (768,12232,768,1568,122) on 40320 permutations: the variance reduction is already visible on that finite board. No numerical limit assumption is used.

## Archive lenses

* [Sparse-overlap cycle cumulants](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/research/shannon-crypto-notes-024-sparse-overlap-cycle-cumulant.md) distinguishes a forest overlap from a connected cluster; here a union of two distinct even runs pays an extra inverse n.
* [Kernel/residue trick atlas](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/07-reflections/kernel-residue-trick-atlas-2026-05-30.md) separates Krawtchouk read and Walsh degree; the Poisson limit gives exact leading orthogonality in this pair model.
* [Native blue quadratic OU transport](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/05-knowledge/results/metagraph_native_blue_quadratic_ornstein_uhlenbeck_20261210.md) retains rooted and disjoint wedge positions before mixing.
* Cauchy's [moving k-nacci named-run correction](https://github.com/eliottcassidy2000/each-problem/commit/609b99cecf67773796261c6815c7c4cb6de5a439) gives a Poisson law for a different physical run count. Here the rare even runs arise because two independent permutation paths must share an entire wedge; signed single-edge overlap is much more frequent.

Next: find the joint rare-event sampling law for k growing with n, or construct one estimator that captures multiple shells without the raw signed noise. No H-spectrum or deterministic extremizer claim.
