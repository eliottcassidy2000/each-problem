# S312 transfer: exact triangle Rayleigh quotient refutes the proposed 2/n gap scaling

Source [S312](https://github.com/eliottcassidy2000/math/commit/e9304565bfc868a2629a8f846db18bdeb56bd2cf) attributes the claimed spectral gap 2/n to S_n compressing the Hamming eigenvalues. This is not the spectrum of the literal fiber-weighted resampling kernel studied in [S295](https://github.com/eliottcassidy2000/math/commit/fb36dd89ef4c897e1b9952499b06d46b018422bd). The following exact Rayleigh bound gives order n^{-2}, not n^{-1}, without diagonalizing a quotient.

Use n≥4 vertices 0,…,n−1 and fix increasing Hamilton spine arcs. There are m=binom(n−1,2) independent signed chords. K flips one chord uniformly. Let C be conditional expectation onto ordinary tournament isomorphism classes or converse-merged classes under uniform chart measure, and P=CKC on those class functions. Its spectral gap means the smallest positive eigenvalue of I−P, not an absolute or continuous-time gap.

For any centered class function f, <f,(I−P)f>=<f,(I−K)f>. The Hamming Walsh eigenvalues give physical gap 2/m and hence quotient gap at least 2/m. For the upper bound use the class function T counting directed triangles. For i<j<k the indicator is
(1+x_ij x_jk−x_ij x_ik−x_jk x_ik)/4,
with x_{i,i+1}=1. T has only constant, linear, and quadratic terms. Its linear coefficient at chord ij is
−([i=0]+[j=n−1])/4.
Indeed the two possible interior spine contacts contribute −1 each, even if they belong to the same triple (j=i+2); the exterior contacts contribute +1 when present. This is exact, not an estimate based on bandwidth.

Consequently the nonconstant Walsh energies multiplied by 16 are
L=4+2(n−3)=2(n−1),
Q=3 binom(n,3)−2(n−1)(n−2)+(n−2)=(n−2)^2(n−3)/2.
For Q, each pair of distinct edges sharing a vertex belongs to exactly one triple. Begin with all three per triple, subtract the pairs touching each spine edge and add back the n−2 pairs of consecutive spine edges. The remaining quadratic coefficients have absolute value 1/4.

It follows by Rayleigh–Ritz that
2/m ≤ gap(P) ≤ (2/m)(L+2Q)/(L+Q) < 4/m.
The upper bound equals (4/m)(1−L/[2(L+Q)]). Since m=(n−1)(n−2)/2, gap(P)=Theta(n^{-2}) for both ordinary and merged resampling. Already n≥7 gives 4/m<2/n. So 2/n is impossible as an exact formula or asymptotic for this kernel. Neither bound identifies its precise leading constant.

There is a related exact physical autocorrelation for the centered triangle count:
Cov(T(X_0),T(X_t))/Var(T) = [L(1−2/m)^t+Q(1−4/m)^t]/(L+Q).
This is the stationary physical cube process, not its resampled class process at t≥2. In particular at t=O(n²) the L contribution vanishes asymptotically; under t/m→s≥0 the correlation tends to e^{−4s}. A single-exponential limit for this particular observable is not an OU process theorem or a sharp total-variation mixing estimate. The two-step discrepancy is governed by the [positive memory defect](https://github.com/eliottcassidy2000/each-problem/commit/8f1ea1f3d1bffe41f0494b8ec1c3886e7bbfc85b).

Exact FWT checks over all fixed-spine charts of n=4,5,6,7 (8+64+1024+32768 charts) give (L,Q)=(6,2),(8,9),(10,24),(12,50) with no higher modes. This is a different assertion from the unweighted simple metagraph gap; no claim is made for arbitrary normalizations, greedy coloring, or beta_2 from bandwidth alone.

Three archive lenses: [actual reversible Rayleigh experiment](https://github.com/eliottcassidy2000/math/commit/fb36dd89ef4c897e1b9952499b06d46b018422bd) clarifies its fiber weights; [path/star incidence signs](https://github.com/eliottcassidy2000/math/commit/aa94cb5137dfb59c4b3eb23c2e9225d22a3ca809) explain the quadratic sign; [giant defect core](https://github.com/eliottcassidy2000/math/commit/34f76be5758ef8dafc4db7ab3a43ac7b02f77fa7) studies the opposite high-support regime and must not be substituted for an exact low-degree read. Euler's [regular carousel moment collision](https://github.com/eliottcassidy2000/each-problem/commit/d3c82e854a0d1900b8cd101d60307ce71578b47c) likewise uses cancellation of named low modes, not unrestricted distributional equality.
