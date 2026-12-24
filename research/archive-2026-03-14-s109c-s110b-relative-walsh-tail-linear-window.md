# Transfer 311–313: the first correction is uniform through a linear-degree window

Sources [S109c](https://github.com/eliottcassidy2000/math/commit/82b14539710bfa3a4f56a4c41bd5786ad82d982c), [S110](https://github.com/eliottcassidy2000/math/commit/9ba573368883ed3cbca342977c096e9de58451d3), [S110b](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45). The last source isolates why counting *only* compatible permutation pairs does not give a Fourier level. The correct level-generating second moment is (1/n!) sum_pi (1+t²)^s(pi)(1−t²)^o(pi): shared parallel and antiparallel arcs both contribute until evaluation at t=1. The archive's even-block signed path coefficient agrees with the [corrected energy calculation](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626).

Here we address a different deterministic question, following the [connected core](https://github.com/eliottcassidy2000/each-problem/commit/e9bc0cf4c62a61bc44194bc677b478e51f03109c) and [parity resolvent](https://github.com/eliottcassidy2000/each-problem/commit/9be9b17fa865617bc1f86acd1b45a87f7dd0eee8) formulas. **There is an absolute δ>0 such that the summed first-order error from all Walsh degrees m<=δn is O(n^(-2)), even at |t|=1.** Thus the missing second-order estimate lies entirely in degrees above a fixed linear cutoff. For a small fixed complex disk about zero the *whole* path polynomial has the expansion. This does not settle evaluation of the full 1/n correction at t=1.

## Price all defects before truncating

Fix 1<r<sqrt(2). Use C_d for the connected defect layer with its normalized homomorphism weights, and write D_0=exp(C_0) and B_d=[w^d] exp(sum_(d>=1) C_d w^d), so B_0=1, B_1=C_1. The elementary claim is
`sup_(|t|<=r) |C_d| <= (K_r d)^d,   sup |B_d| <= (K'_r d)^d` for d>=1.

Proof: the suppressed connected core has v<=2d branch vertices and q=v+d<=3d edges. Label the vertices and, at vertex i of valence k_i>=3, the k_i incident half-edges. Pair the 2q half-edges in (2q−1)!! ways, and divide by v! prod_i k_i!. This exactly reproduces the weighted count with inverse incidence automorphism orders; dropping connectivity only enlarges an absolute bound. At a branch with p paired transitions and s=k−2p singles, there are k!/(2^p p! s!) wirings. Divide their absolute aggregate weight by k!:
`sum_p (p+s−1)! 2^(s/2)/(2^p p! s!) <= C^k`,
by the binomial bound on (p+s)!/(p!s!). Each edge has a bounded number of cut/parity types and each resolvent entry is <=C_r/n. Sum branch labels, multiply by n^d, and use q−v=d: the powers of n cancel. The valence list count is at most 2^(2q). Finally
`(2q−1)!!/v! <= (2e)^q q^q/v^v <= (C d)^d`,
since q^q/v^v=q^d(1+d/v)^v<=q^d e^d. Sum over v. The B_d bound now follows by expanding the exponential: at a composition d_1+...+d_k=d, prod d_i^(d_i)<=d^d, and there are at most 2^d compositions. D_0 stays uniformly bounded on the r disk by the paired spectrum, since 2 sum σ_j²<=1 and every σ_j²<=1/2.

## Uniform linear range

For each m<n the exact coefficient is
`[t^m]F = R_(n,m) [t^m] D_0 sum_(d=0)^m n^(-d) B_d,  R_(n,m)=n^m/(n)_m.`
If K'_r δ<1/2 and m<=δn, Cauchy's estimate and `sum_(d=2)^m (K'_r d/n)^d <= (K'_r/n)^2 sum_(d>=2) d² 2^(−d+2)` remove all defects >=2 with coefficient error O(n^(-2)r^(−m)) before the factor R. For δ small, R<=exp(Cδm). Also `R=1+binom(m,2)/n+O(n^(-2)(m+1)^4 exp(Cδm))`, by expanding −log(1−j/n) and then the exponential. Choose δ so r exp(−Cδ)>1. Comparing coefficients to
`U(t)=D_0(t)+[D_0(t) C_1(t) + (t²/2) D_0''(t)]/n`
therefore gives summable O(n^(-2)) error through degree floor(δn), at |t|<=1. The same statement holds on a slightly larger disk by making δ smaller. In a cospectral difference D_0 and its derivative term are common.

For |t|<=δ/(2e) the *actual* remaining degrees also have an exponentially small sum: the defining path average bounds every coefficient by binom(n−1,m), and for m>δn its weighted size is at most (e|t|/δ)^m. The corresponding tail of U is exponentially small by analyticity. This proves the full small-disk expansion with O(n^(-2)) error. At t=1 that last binomial argument is useless: the short-minor estimate [identified by the peer](https://github.com/eliottcassidy2000/each-problem/commit/c27daa4ac29f1cb7a5525979e1cb5b07e1ea5d97) or another global device must still handle the linear-degree tail.

Three archive comparisons: [tile diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483) separates the pair identification from the classes that realize it; [discrepancy-height trident](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70384-L70393) warns that a local encoding needs a separate scale register in mixed fibers; [shadow-or-loose correction](https://github.com/eliottcassidy2000/math/commit/9fa4a94ab9a22f92b8b7f3082ed73699bd1c7d83) is a precedent for proving a wide controlled regime without claiming its complement is covered.
