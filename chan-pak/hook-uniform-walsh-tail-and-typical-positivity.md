# Uniform hook-tail bound and simultaneous typical hook positivity

Let h_j(T)=[s_(n-j,1^j)]U_T, 0<=j<n, for a uniform labeled tournament; mu=n!/2^(n-1). By the [signed-cover identity](https://github.com/eliottcassidy2000/each-problem/commit/6551e63366325cc7effa9f1ad964feb9c9d94b3a), sum h_j t^j=B_T(t)/(1+t), and every E h_j=mu. Euler's [exact wedge projection](https://app.slack.com/archives/C0CR5PHT4LR/p1798499427571429) gives Hamilton's quadratic term for endpoint hooks and (n-4)/(n-2) times it for interior hooks. We control all higher degrees uniformly rather than extrapolating this fixed coefficient.

Claim: for every j, every even degree d=2k>=2, the Walsh energy of h_j/mu at that degree is bounded by 64(18/n)^k. All nonempty odd levels vanish. To prove it, a support forest consists of r disjoint even-length nontrivial paths, with total length d; otherwise its coefficient is zero, by the known Hamilton path Walsh forest expansion on each shore. Assign each whole component to one of the two shores (a forest cannot cross the shores because each selected edge must lie in a single shore). If the first shore has size l, the assigned path edge totals are d_1,d_2 and the path counts r_1,r_2. The contribution to the normalized coefficient b_l=[t^l]B_T/mu, apart from the common reference sign, for an interior l is
2^(r+1)/(n)_(d+r) * (l-d_1)_(r_1) (n-l-d_2)_(r_2),
with zero unless the shores can contain their assigned d_i+r_i vertices. This follows from probability (l)_(d_1+r_1)(n-l)_(d_2+r_2)/(n)_(d+r), times the normalized shore coefficients 2^r/[(l)_(d_1)(n-l)_(d_2)], and the mean interior weight 2. For an empty shore its forest must be empty and its coefficient is 1. At l=0,n the formula with weight 2 must be halved.

As a function of l on its feasible interval, each nonnegative factor product is log-concave and unimodal (each linear factor is monotone affine positive there, log of product concave); outside set zero. Its maximum is <=(n-d)_r because choosing ordered labels from two disjoint pools injects into choosing r from their union. Its alternating partial sum has absolute value at most 3 times its maximum by summation by parts / total variation. Division by 1+t gives exactly such alternating partial sums. Sum over the 2^r assignments and include endpoint halving corrections; hence every hook coefficient is bounded by
8*4^r/(n)_d.
The exact number of supports of type (d=2k,r) is (n)_(2k+r) binom(k-1,r-1)/(2^r r!) (order the paths and their vertices, forget orientation and component ordering). Squaring the coefficient and summing gives at most
64 sum_r 8^r binom(k-1,r-1)(n-2k)_r/[r!(n)_(2k)]
<=64*9^k/(n)_k <=64(18/n)^k,
since (n-2k)_r <= (n-k)_k and k<=n/2.

By Boolean hypercontractivity (degree 2k multiplies L² norm by at most (p-1)^k in L^p, p>=2), the tail beyond degree two has L⁴ norm O(1/n) uniformly in j. Consequently the union bound over n hooks gives
max_j sqrt(n)|h_j/mu -1-Q_n| → 0 in probability,
where Q_n is Hamilton's leading score-wedge projection. Indeed the exact wedge factors differ from 1 by O(1/n), Q_n=O_p(n^-1/2), and the union of tail events has probability O(n^-1) by fourth-moment Markov. Thus all hooks, including indices varying with n, have the same Gaussian fluctuation simultaneously in sup norm, not merely on a finite family.

Stronger typical positivity: choose p=c sqrt(n) for a sufficiently small absolute c and n large. The entire centered hook polynomial has L^p norm <=8 sum_{k>=1}[(p-1)sqrt(18/n)]^k <=1/2, uniformly in j. Markov and union bound therefore give
P(any hook h_j<=0) <= n * 2^(-c sqrt(n)) = exp(-Omega(sqrt(n))).
This does not assert universal positivity (S10 finite counterexamples remain valid). The conclusion also holds in the fixed Hamilton-spine chart: the negative-hook event is invariant, and its chart probability equals E[H/mu *1_event] <= ||H/mu||_2 controlled times sqrt(event probability), by Hamilton size bias. The uniform sqrt(n) approximation likewise transfers, along with [shared tower correlation 2/3](https://github.com/eliottcassidy2000/each-problem/commit/dfa273267b3cce9cb9b4d87c1053699a75e301b8).

Scope: complete uniform ensemble hook-tail theorem, not all-tournament Schur positivity and not deterministic Chan–Pak coverage.