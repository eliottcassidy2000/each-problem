# Shared tiling carrier: the two Hamilton observers have Gaussian correlation 2/3

Let the unrestricted order n tournament be uniform in independent arc signs x_ij (i<j). On the same binary cube form the order N=n+1 tournament with fixed path 1→2→…→N, mapping free coordinate (i,j) to chord (i,j+1), preserving orientation relative to increasing order. Write Z_n=H(T)/mu_n and Y_N=H(marked T)/mu_N, mu_r=r!/2^(r-1). Then jointly
sqrt(n)(Z_n-1,Y_N-1) ⇒ Normal(0, [[2,4/3],[4/3,2]]).
Their normalized correlation tends to 2/3. In particular the shared tiling carrier does not asymptotically identify the two Hamilton observers, but retains an exact common fraction of their leading covariance.

Proof. For uniform order r, use the known exact quadratic Walsh projection
Q_r=-2/[r(r-1)] sum_v sum_{u<w, u,w≠v} s_vu s_vw,
where s_vu is the skew orientation sign directed from v. By the [uniform even-block Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), the remaining homogeneous degree 2k energies are <=(4/r)^k/k!. The Boolean Bonami hypercontractive inequality ||f_d||_4<=3^(d/2)||f_d||_2 therefore gives ||Z_r-1-Q_r||_4=O(r^-1), by summing k>=2. This is important because the marked chart is a rare conditioning event.

For any relabeling-invariant f, E_marked f = E_uniform[f Z_N]. Indeed average the fixed-path conditioning over all N! possible paths and use the number of paths present, H. The residual R=Z_N−1−Q_N is invariant, so E_marked R²<=||Z_N||_2||R||_4²=O(N^-2). Thus the leading quadratic projection survives the rare conditioning, without assuming the uniform-tournament L² bound can simply be conditioned.

Under the fixed spine, the Q_N terms with both free signs are a centered free-wedge polynomial. At every internal vertex the two fixed outgoing/incoming signs sum to zero, so mixed terms leave only O(N) endpoint linear terms with coefficients O(N^-2). Their total variance is O(N^-3). Fixed-fixed terms give a deterministic O(1/N) constant. Hence at scale sqrt(n) both observers are just free quadratic wedge sums, with all omitted terms negligible in L². Each has scaled variance 2+o(1) by counting wedges (at order N deleting all wedges with a fixed chord removes only O(N²) of them).

For covariance, a wedge in the unrestricted chart is indexed by a triple i<j<k and its common center. Its two signs map to adjacent free chords iff the common center was i or k (both arcs share their lower or their upper endpoint). The middle-center wedge becomes two disjoint chords (i,j+1),(j,k+1). Both surviving types retain the same coefficient sign. Conversely, no additional unrestricted degree-two monomial contributes to covariance. By orthogonality the exact covariance of the two free-wedge projections is
8 binom(n,3)/[n(n-1)N(N-1)].
Multiplication by n gives 4/3 in the limit.

For joint Gaussianity apply Cramér-Wold. Any linear combination of the two scaled centered quadratic sums has coefficients O(n^-3/2), each independent bit meeting O(n) other bits. Replace Rademacher variables one by one by independent standard Gaussians as in the archived proof: the conditional polynomial is A+x_i L_i, E L_i²=O(n^-2), E L_i^4=O(n^-4), so third-order smooth test replacement costs O(n^-3) per bit, total O(n^-1). For Gaussian inputs the quadratic matrix has maximum absolute row sum O(n^-1/2) and squared Frobenius norm bounded; diagonalization expresses it as a sum of independent centered chi-square terms whose maximum coefficient tends to zero. Lindeberg (or the third moment bound max coefficient times sum squares) gives the Gaussian limit with the computed covariance. Slutsky finishes.

The corpus's same-address unrestricted versus marked tower has therefore an actual fluctuation-level coupling law, not just a shared count of bits. This is not an extremal or deterministic Chan–Pak realization result.