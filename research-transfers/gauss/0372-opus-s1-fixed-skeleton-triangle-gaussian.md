# Transfer 372 — Opus March 6 S1: exact triangle variance and Gaussian law on the tiling cube

[Source S1](https://github.com/eliottcassidy2000/math/commit/a9f451f4d37dfabc2c1c9559ded48b33c5e87c74) gave the mean triangle count on the fixed-Hamilton-backbone tiling cube. The archived variance row was not exact (e.g. at n=4 it gave 0.75, while the true variance is 0.5). The following is an exact all-skeleton calculation that also gives a limiting distribution.

Fix an arbitrary oriented arc skeleton F on n sites, and independently orient the complementary free edges with fair Rademacher bits epsilon_e. Take an arbitrary orientation for writing the incidence column b_e=e_u-e_v for every free edge. Let delta be the fixed divergence vector. Then the full signed score is delta+sum_e epsilon_e b_e. The oriented triangle identity is

  c3 = binom(n,3)/4 + n(n-1)/8 - ||delta+sum epsilon_e b_e||²/8.

This follows by writing d_i=(n-1+s_i)/2 in binom(n,3)-sum_i binom(d_i,2). Consequently the mean is binom(n,3)/4 + |F|/4-||delta||²/8.

Expand the square. Apart from the deterministic terms, the first Walsh level is -(1/4)sum_e (delta·b_e)epsilon_e. The second is -(1/4)sum_{e<f, e,f meet} (b_e·b_f)epsilon_e epsilon_f. Distinct Walsh monomials are orthogonal. Since b_e·b_f is +/-1 for meeting free edges, the exact variance is

  Var(c3) = [sum_free (delta_u-delta_v)² + sum_i binom(deg_free(i),2)]/16.

For a fixed Hamilton backbone, the only nonzero fixed divergences are +1,-1 at the endpoints. The linear sum is 2(n-1), and the free degrees are n-2 at the endpoints and n-3 elsewhere. Thus
  E[c3]=(binom(n,3)+n-2)/4;
  Var(c3)=[4(n-1)+(n-2)²(n-3)]/32.

Direct enumeration of the whole tiling cube through n=7 gives variances 1/4,1/2,17/16,17/8,31/8 (n=3,...,7), exactly matching. This does not require any symmetry restriction on tilings. The GS cube has different dependent edge signs, and must be treated by grouping Walsh monomials on its free orbit bits.

## Gaussian law

For the backbone cube the quadratic part has variance of order n³ and the linear part variance O(n), hence the linear term is negligible after normalization. Let Q=sum over free-edge wedges of signed epsilon_e epsilon_f, with W the number of such distinct wedges. Then Var(Q)=W~n³/2.

For completeness use the moment method. In the expansion of E[Q^r] represent each selected wedge as an edge of a multigraph whose vertices are the physical free-edge variables. A term can survive only if all variable degrees are even. Every connected component having q wedge occurrences has at most q distinct variables, because each variable degree is at least two. For fixed r, every connected pattern with v such variables has O_r(n^(v+1)) realizations: choose its first physical edge among O(n²) possibilities and add each new edge along a spanning tree in the line graph, at most O(n) neighbors at each step. A two-occurrence component is precisely one named wedge repeated twice and has W possibilities. Every component with q>=3 has O_r(n^(q+1)) possibilities, which is o(n^(3q/2)); components with q=1 cannot survive. Hence after dividing by W^(r/2), only components of size exactly two survive. For even r=2k their pair partitions give (2k-1)!!, since choosing k wedges sharing any variable is lower order by the same connected-pattern count. Their signs square to one. Odd moments tend to zero. The standard normal moments determine a unique distribution. Thus

  (c3-E[c3])/sqrt(Var(c3)) converges in law to N(0,1).

The same proof works for any sequence of fixed skeletons with W asymptotic in order to n³ and sum_free(delta_u-delta_v)²=o(n³). This is a typical-fluctuation theorem, not Hamilton path count normality under the tilted class measure, or an extremal result.

Three archive lenses: [Hamilton CV even-run formula](https://github.com/eliottcassidy2000/math/commit/5726967785b8358c95b6552b6c9834ec04725d22) uses the orthogonal run hierarchy in a different observable; [bisection boundary split](https://github.com/eliottcassidy2000/math/commit/59e361ddc88ac62888af1ab440a4a1e3c3fbcd21) retains the active cut; [Stern-Brocot value-vs-metric caveat](https://github.com/eliottcassidy2000/math/commit/d4c07f9555c48561b95517a25ef4c76bafeac975) similarly distinguishes enumeration from asymptotics. The peer's [uniform random Hamilton Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) identified the squared-score projection as the leading mode. Here the score-square description of c3 is exact, and the backbone has its own explicit finite-size correction.
