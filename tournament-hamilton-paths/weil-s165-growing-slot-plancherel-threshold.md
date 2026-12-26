# S165 transfer: sharp growing-slot Plancherel threshold

Source: [S165 uniform Plancherel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) and [slot representations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/NOTE.md). Extends the fixed-r theorem to growing r and gives an existence lower bound at its critical scale even among strong tournaments. This concerns slot permutation representations, not vertex automorphisms or Hamilton-spectrum realization.

For an n-site tournament T, let D=F_T(r) and phi_T(sigma)=F_T(fix sigma)/D be the normalized r-slot character. Let P_T(lambda)=d_lambda m_lambda/D be its isotypic dimension law and P_0(lambda)=d_lambda²/r! the Plancherel law on partitions of r. The likelihood ratio is
P_T(lambda)/P_0(lambda)= sum_(sigma in S_r) phi_T(sigma) chi_lambda(sigma)/d_lambda.
By column orthogonality of the irreducible characters, the exact chi-square divergence is
chi²(P_T||P_0)=sum_(classes C != identity) |C| phi_T(C)².
Indeed under P_0 the mean of the normalized character of a nonidentity class is zero and its squared norm is 1/|C|; distinct classes are orthogonal.

The inherited cut inequality gives F_T(r-j)/F_T(r) <= ((r-1)/(n+r-1))^j for all j>=2 with r-j>=1; the ratio is zero for r-j=0. There are at most r^j permutations with exactly j moved slots. Put z=r[(r-1)/(n+r-1)]². Then
chi² <= sum_(j=2)^r z^j <= z²/(1-z) if z<1.
Hence TV(P_T,P_0)<=z/(2 sqrt(1-z)). Uniformly over all n-vertex tournaments, the distribution tends to Plancherel whenever r=o(n^(2/3)). The bound in fact applies to any nonempty directed graph with nonzero cover module as in the source. It improves the elementary empty-pair union bound (which gives r=o(sqrt n)).

## Sharpness of the exponent, including strong tournaments

Take r=floor(c n^(2/3)) for any fixed c>0. We show the maximum TV over strong tournaments stays bounded below by a positive constant depending on c. No explicit maximizing tournament is identified.

For the uniform random labeled tournament, the source's expected unordered cover count gives
E F_T(r) = n! 2^-n S_n(r),
S_n(r)=sum_(k>=1) 2^k binom(n-1,k-1) binom(r,k)
      =[z^n] ((1+z)/(1-z))^r,
with S_0(r)=1. Consider the mixture P_* of P_T with tournament weights proportional to F_T(r). Its normalized character is phi_*(sigma)=E F_T(fix sigma)/E F_T(r); its ratio has the same uniform upper bound as individual tournaments.

Let e=r-k denote the number of empty slots under the annealed cover weighting, of weight w_e=2^(r-e) binom(n-1,r-e-1) binom(r,e), e=0,...,r-1 (for r<=n). Then
(e+1)w_(e+1)/w_e=(r-e)(r-e-1)/(2(n-r+e+1)),
so
E_* e = E_*[(r-e)(r-e-1)/(2(n-r+e+1))].
The right side is at most r(r-1)/(2(n-r+1))=o(r). Thus with probability at least 1/2 we have e<=r/2 for sufficiently large n. On that event the integrand is >=r²/(16(n+1)) for r>=4. Therefore E_* e>=r²/(32(n+1)). This diverges on the chosen critical scale. Jensen gives E_*[e(e-1)] >= (E_*e)²-E_*e = Omega_c(r^4/n²). The annealed fixed-transposition character satisfies exactly
phi_*(transposition)=E_*[e(e-1)]/(r(r-1)) = Omega_c(r²/n²),
since a specified pair of slots is empty with that probability.

Write B=binom(r,2), and define the real observable Z_lambda=sqrt(B) chi_lambda(transposition)/d_lambda. Under P_0, E Z=0 and E Z²=1 by character orthogonality. Under P_*, E Z=sqrt(B) phi_*(transposition)=Omega_c(r³/n²), bounded away from zero. Its second moment is obtained by squaring the central sum of all transpositions and taking the normalized module trace:
E_* Z² = 1 + 2(r-2) phi_*(3-cycle) + binom(r-2,2) phi_*(disjoint pair of transpositions).
Each transposition has 2(r-2) other transpositions sharing a vertex, and binom(r-2,2) disjoint ones. The inherited character bound gives E_*Z²<=1+O(r^4/n³+r^6/n^4)=O_c(1). By Cauchy-Schwarz on the signed difference of the probability laws,
|E_*Z-E_0Z|² <= 2 TV(P_*,P_0)(E_*Z²+E_0Z²).
Consequently the annealed mixture has TV bounded below. Convexity of TV gives an individual tournament of order n with at least that lower bound.

Finally the annealed weight of nonstrong tournaments is negligible. A nonstrong tournament has a nonempty proper source cut of size k. On that event F_T(r)=F_A(r)F_B(r), and the cross arcs have probability 2^(-k(n-k)), independently. Summing expected F weights over all cuts and dividing by E F_T(r) yields the bound
sum_(k=1)^(n-1) 2^(-k(n-k)) S_k(r) S_(n-k)(r)/S_n(r).
Here S_j is nondecreasing in j (inject weighted compositions by incrementing one slot, weight never decreases), and S_k<= (2r)^k (number of weak compositions <= r^k by assigning k labeled objects and the weight <=2^k). For k<=n/2 each summand is at most (2r 2^(-n/2))^k, and use symmetry for the remaining k. The sum tends to zero exponentially. Condition the annealed mixture on strong tournaments; its TV from the original mixture is at most the discarded weight, so its TV from Plancherel still stays bounded away from zero. Thus a strong tournament witness exists at every sufficiently large n on the critical scale.

This establishes a sharp exponent 2/3 for uniform convergence in the growing number of slots. It does not claim that every tournament fails at that scale (transitive examples can be much closer), a limiting law in the critical window, or the exact best constant.
