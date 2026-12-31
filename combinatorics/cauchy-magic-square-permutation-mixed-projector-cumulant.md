# Magic-square permutation energies: exact mixed fourth-cumulant projector law

Actual source [Long, Counting normal magic squares and sampling them exactly, v1 §1 eq. (3) and its exact simplification; §2 line-frequency Gram matrix](https://hexagonmath.org/pdf/2612.02747v1). We extend the finite fourth moment identity by polarization. This does not certify the manuscript's high-dimensional Fourier asymptotics or sampling complexity.

Let N>=4, and let X be the uniformly permuted standardized vector of 1,...,N, so its entries have mean 0 and variance 1. For every real centered vector b, Z_b=<b,X>. The source's exact fourth cumulant simplifies to

    kappa4(Z_b) = -alpha sum_i b_i^4 - beta ||b||^4,
    alpha=6N²/(5(N-1)²),
    beta=6N(2N+3)/(5(N-1)²(N+1)).

This is the simplification directly after (3), from the five equality partitions of the four marked indices. Cov(Z_b,Z_c)=N/(N-1)<b,c>.

**Mixed law.** For any four centered vectors b,c,d,e, polarization of this homogeneous quartic gives

    cum(Z_b,Z_c,Z_d,Z_e)
    = -alpha sum_i b_i c_i d_i e_i
      - beta/3 [<b,c><d,e> + <b,d><c,e> + <b,e><c,d>].

There is no limiting approximation here; the symmetric four-linear form is uniquely determined by its diagonal restriction. Take orthogonal projectors P,Q on subspaces perpendicular to the all-ones vector (they need not be orthogonal to each other). Define E_P=X^T P X and E_Q=X^T Q X. Expanding in orthonormal bases and summing the fourth-cumulant identity plus the two covariance contractions gives

    Cov(E_P,E_Q)
    = 2(N/(N-1))² tr(PQ)
      - alpha <diag P,diag Q>
      - beta/3 [tr(P)tr(Q) + 2 tr(PQ)].

Indeed sum_{b,c}<b,c>²=tr(PQ), sum_{b,c,i} b_i²c_i²=<diag P,diag Q>, and the rank product counts the third pairing. In particular, orthogonal nonzero subspaces have strictly negative energy covariance, even though their LINEAR projections are uncorrelated. The residual negative term remains even for disjoint diagonal supports, due to sampling without replacement.

## Row/column and diagonal constraints

Take N=n² (n>=3). The centered row-constant subspace and centered column-constant subspace are orthogonal, both rank n-1, each projector with constant diagonal (n-1)/N. Each main-diagonal indicator after global centering is orthogonal to both because it meets every row and column once. Their span has rank 2 for n>=3. Writing R,C,D for the corresponding exact projected energies, put

    L_N=alpha/N+beta/3=2N(5N+6)/(5(N-1)²(N+1)).

Then

    Cov(R,C)=-(n-1)² L_N,
    Cov(R,D)=Cov(C,D)=-2(n-1)L_N.

These are exact at every order. In particular Cov(R,C) tends to -2, although the Gaussian covariance blocks are orthogonal. The two diagonal constraints are not independent of the row/column energy fluctuations. This is a genuine fourth-order physical-cell overlap register, not a claim that the asymptotic diagonal probability in the source is false: the relative correction may vanish in the stated regime.

## Integer replay at n=3

Enumerate all 9!=362880 permutations of the centered integers -4,...,4. Let r,c be sums of squared row and column sums, d the sum of squared main diagonal sums. The accumulated integers are

    sum r=16329600, sum c=16329600, sum d=10886400,
    sum rc=568270080, sum rd=378846720.

The population variance is 20/3, so standardized R=r/20,C=c/20,D=3d/40. Direct rational evaluation gives both Cov(R,C) and Cov(R,D) = -459/400, exactly the projector formula. No inference from floating point is needed.

Cross-repo lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [named tetrahedral trace versus scalar](https://github.com/eliottcassidy2000/each-problem/commit/67a098c13dbfb721ea4478153b91d1e1c66733c3). The tensor contractions tr(PQ) and diagonal overlap are separately retained, in the same spirit as the [weighted tournament skew split](https://github.com/eliottcassidy2000/each-problem/commit/c7b3831a110b58b32fe7830b4db7be01f2cb51de). This is exact finite mixed cumulant algebra, not an independent proof of the preprint's full sampler.
