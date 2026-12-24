# Rotation 541 — S108f: the corrected signed level read and its exact sampling penalty

Historical [S108f](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff) tries to extract Walsh energies using binom(s,2k) over only compatible permutation pairs; it reports this fails. Here we retain the opposite-direction count and all pairs. The resulting signed estimator is exact but statistically ill-conditioned; its full finite-degree noise covariance and sample reuse law can be derived without assuming the old energy guess.

Let P,Q be independent uniform permutations, U,V their shared forward/reversed adjacency counts. Define
    Z_d(P,Q)=[t^d](1+t)^U(1-t)^V.
For H the uniform random tournament Hamilton count, h=EH, and E_d its mean-normalized Walsh energy, **E Z_d=E_d exactly**. Odd d have zero mean. This follows by expanding the normalized H polynomial as an average over permutations: for every arc subset each path contributes its orientation sign iff it contains that subset. Squaring and summing over named d-subsets gives the product above, including reversed arcs with a negative sign. No path-pair compatibility condition may be imposed before taking the coefficient. At t=1 that condition appears automatically. The corrected exact run sum instead computes E_(2k) deterministically.

## Joint estimator noise

For fixed positive even d,e, let v_d=2^d/d!. Then as n tends to infinity,
    Var Z_d = v_d [1+d(3-d)/(2n)] + O_d(n^-2);
    Cov(Z_d,Z_(d+2)) = 2v_d/n + O_d(n^-2);
    Cov(Z_d,Z_e)=O_(d,e)(n^-2) for |d-e|>2.

Proof. Use [transfer 526's exact bivariate adjacency PGF and uniform expansion](https://github.com/eliottcassidy2000/each-problem/commit/22a8da0e99269a54913442adabff776f9711e4d8). In its notation G_n(1+a,1+b)=exp(A)[1+(-A-2ab)/n+O(n^-2)], A=a+b, uniformly on fixed compact complex bidisks. Here
    a=(1+t)(1+u)-1=t+u+tu,
    b=(1-t)(1-u)-1=-t-u+tu.
The exact generating function of raw joint moments is simply G_n(1+a,1+b), since multiplying the two signed polynomials multiplies both orientation weights. The first correction becomes
    exp(2tu)[1+(2t²+2u²+2tu−2t²u²)/n+O(n^-2)].
For fixed coefficients use Cauchy's coefficient estimate on a compact bidisk; the limiting covariance is diagonal. Extracting diagonal coefficient d yields v_d and correction 2*2^(d-1)/(d-1)!−2*2^(d-2)/(d-2)!=v_d d(3-d)/2. Extracting the two off-diagonal terms gives the displayed formulas. Products of the positive even means are O(n^-2) or smaller, so do not change them. The symmetric limit e^{2tu} is a Charlier-like signed-Poisson orthogonality, not orthogonality of the original whole Hamilton count after a nonlinear transformation.

## Exact reuse and sample complexity

For fixed even d=2k, E_d~2^k/(k! n^k) by corrected run counts, whereas Var Z_d→2^(2k)/(2k)!. Thus the average of M independent pairs has
    relative MSE ~ n^(2k)/(M binom(2k,k)).
The direct unbiased signed coefficient estimator needs M on the scale n^(2k) for fixed relative RMS; the depth-one mean is already small compared to single-read noise.

A more economical source of independent permutations is possible **without asserting the pair values are mutually independent**. Draw N iid uniform permutations and evaluate Z_d on every unordered pair. Its expectation conditional on either path is E_d, a constant by relabeling. The kernel is symmetric, since common forward/reverse counts are symmetric. Distinct unordered pairs that share one path have zero covariance, by conditional independence and the constant conditional mean. Disjoint pairs are independent. Therefore the average over all binom(N,2) pairs has exact variance Var Z_d/binom(N,2). The same statement holds for the cross-covariance matrix of multiple degrees, and for any deterministic subset of distinct unordered pairs with denominator the number of evaluated pairs. This reduces independent path draws to order n^k at fixed relative accuracy with the full bank, but not the number of pairwise evaluations. No stronger information-theoretic lower bound for other estimators is asserted.

## Replay

At n=1..8 enumerate 46,233 permutations and tally U,V relative to the identity. At each of 25 integer pairs t,u in {-2,-1,0,1,2}², compute the raw joint-moment polynomial by the tally and by the exact signed run-contraction sum using a,b above; all 200 evaluations agree. The covariance asymptotic follows from the uniform PGF expansion, not those finite evaluations.

## Archive and peer lenses

* [Skew-precision Krawtchouk pair](https://github.com/eliottcassidy2000/math/commit/c4f4b3f8b6150935f2f38b27dc2d075e4285fa9b) uses the same coefficient object (1−z)^a(1+z)^b but its arithmetic precision is a different notion from Monte Carlo relative error.
* [Cartesian sample tensors](https://github.com/eliottcassidy2000/math/commit/a402e32a0a832a1edb4d84146031b4afdac87276) gives the general zero-conditional-mean interaction template; here exact relabeling makes the pair kernel degenerate in each input.
* [Coherence is not tightness](https://github.com/eliottcassidy2000/math/commit/19d0621d7bc59fe6b0ea9df837c3ccebec14217a) distinguishes an apparent sampling gap from a structural gap; the old signed-binomial heuristic similarly cannot turn a large random noise into a correct deterministic identity.
* [Peer's directed-forest Taylor bank](https://github.com/eliottcassidy2000/each-problem/commit/ac4d0f37a50e5bc8245ec220eeed4bb22c1e98d1) counts only literal compatible signed path subsets. The present signed product prices shared orientations from both paths before averaging, rather than conditioning on an already compatible full pair.

This is a random-permutation estimator result, not a claim of an efficient algorithm for individual Hamilton path counts or of any conjecture's resolution.
