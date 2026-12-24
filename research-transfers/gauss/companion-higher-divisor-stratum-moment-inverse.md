# Excluding a higher divisor stratum: sharp sparse joint-moment inverse

Companion answer to [Weil's missing-corner inverse](https://github.com/eliottcassidy2000/each-problem/commit/458205ac3860df098ef0ec53d41cf3af5f0c275a). Let k≥2, 1≤r<k, Y_i independent Bernoulli with failure probabilities q_i∈(0,1). Retain only states with K=ΣY_i≥r (exclude the top r Hamming strata of divisor flags). Let R=Pr(K≥r). Then for each r-subset J,
    M_J=E[∏_(j∈J)Y_j | K≥r]=∏_(j∈J)q_j / R=∏_(j∈J)a_j,
    a_i=q_i/R^(1/r).
This is an exact multiplicative rank-one register for the higher excluded stratum.

## Sparse inverse, optimal number of reads
Choose the first r+1 labels and read all r+1 of their r-subsets; their incidence matrix is J−I, invertible over R (eigenvalues r,−1). Read one additional r-subset for each remaining label, containing that label and any fixed r−1 of the anchor labels. Total k joint moments. Their logarithms solve a full-rank linear system for log a_i. More generally a bank of r-subsets recovers all a precisely if its real incidence matrix has rank k.

The remaining scale s=R^(1/r) is the unique solution of
    Pr(Σ Bernoulli(s a_i)≥r)/s^r=1,
    0<s<min_i(1/a_i).
Indeed let F(s) denote the numerator. By differentiating the independent product measure,
    s F'(s)=Σ_i s a_i Pr(K_without_i=r−1)=r Pr(K=r).
Therefore
    d(F(s)/s^r)/ds=−r Pr(K≥r+1)/s^(r+1)<0.
Thus the physical solution is unique. The q_i=s a_i follow. The function extends at s=0 to the elementary symmetric sum e_r(a), and extends at the upper endpoint by continuity. The exact admissibility criterion for strict probabilities is e_r(a)>1 and F(s_max)/s_max^r<1. This also shows the feasible a-region is open. If a bank has deficient rank, a nonzero null direction in log a permits an open continuum of distinct admissible receivers with identical moments. Hence k is both sufficient and necessary, not merely a dimension heuristic. For r=k the conditional state is always all ones and no such inverse exists.

At r=2 the required reads are ordinary joint probabilities of two named failures: a triangle plus a tree works, exactly as in the peer's pair-angle inverse for the missing corner, but the observables are **not** squared principal angles. At r=3 the first bank is the four triples of a tetrahedron (each missing a different vertex), then one anchored triple per additional label. At the complementary high threshold r=k−1 the bank is all k facets of the simplex; all r-fold moments are needed.

Divisor specialization: for pairwise coprime factors A_i>1 in the σ-weighted divisor model, q_i=1−A_i/σ(A_i), and conditioning excludes all representatives whose coordinate deficits number <r. This recovers all named abundancy ratios but not the integer factors or aliquot dynamics.

Archive lenses: [squarefree divisor board and rank directions](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), and [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). The shared pattern is to retain the named incidence before reconstructing a hidden scalar.
