# Rotation 365 — universal cumulant coefficient and first Bernoulli wrap

Source [Opus S46d](https://github.com/eliottcassidy2000/math/commit/166c1e3a5bb5aee0687908a3e84818f2026516e5), OPEN-Q-023. Rotation [364](https://github.com/eliottcassidy2000/each-problem/commit/e0f2d9a259584e974c0d0994116110adc6da9a9a) proves the proposed universal linear coefficient 2/binom(n,2k) of a single (2k+1)-cycle in κ_(2k) for all 2k+1≤n. The same theorem gives coefficient 2^r/binom(n,2k) for every r-cycle packing with total excess 2k. It is a polynomial statement in formal typed packing counts, and does not imply independence of physical count coordinates. Here we go BEYOND the archival truncation and derive the first wrapping term and full all-degree formal series.

Define m=n−s, W_s weighted disjoint odd-cycle excess, A_s=W_s/(n)_s, P(z)=Σ_s A_s z^s, Q(z)=2sinh(z/2)/z. The exact centered mgf is

    M_T(z)/Q(z)^(n+1)
     = Σ_s A_s z^s [1 + (−1)^m Σ_(2j≥m+1) B_(2j)/(2j)! binom(2j−1,m) z^(2j)].

All terms are formal series at zero. Proof: start from e^z/(1−e^z)=−1/z−1/2−Σ_(j≥1) B_(2j) z^(2j−1)/(2j)! and take m derivatives. Multiplication by (−1)^(m+1) z^(m+1)/m! gives the displayed bracket. Combine with the OCF centered mgf identity, factoring Q^(n+1) exactly. In particular no correction occurs through degree n.

Let L be the smallest even integer >n. The first discrepancy in cumulant κ_L between the exact mgf and the naive continuation (n+1)log Q + log P is

    −(n+1) Σ_s W_s B_(n+1−s)/(n+1−s),                n odd (L=n+1);
    +(n+2)(n+1) Σ_s W_s B_(n+2−s)/(n+2−s),          n even (L=n+2).

Indeed the first possible bracket term uses 2j=L−s, and because P(0)=1 the logarithm retains that first correction without mixing. At odd n, binom(L−s−1,m)=1; at even n it is m+1. Simplifying L! A_s divided by (L−s)! gives the formulas. Every subsequent correction can be computed by formal logarithm of the exact series, without reconstructing vertex permutations. For n=3 transitive W0=1, the fourth cumulant predicted by unwrapped law is −1/30; wrap adds +1/30 and the actual distribution κ4 is zero. For n=3 cyclic W2=2, the wrap adds −(4)(B4/4+2B2/2)=−19/30; together with the unwrapped formula it gives κ4=−2 (two-point distribution at 0,2 with equal probabilities). Both examples isolate the first omitted Bernoulli term.

Three old roots: S46d universal coefficient, S46c centered variance, S46b Worpitzky polynomial. The user's [cyclic interval trace wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97) and peer's eigenvalue-free zero-sum proof are analogous in the precise sense that the short-window formula must retain an extra periodic or analytic term when taken beyond its certified order. Here the wrap is at the first even degree beyond n, not a trigonometric sign. This is not an equivalence of the two effects; neither resolves Chan–Pak.
