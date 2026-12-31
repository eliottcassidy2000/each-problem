# A fugacity contrast reveals a second Gaussian tournament statistic

Let Z_z=F_T(z)/E F_T(z)−1 for the uniform tournament and fix a real fugacity z>2. Use the [all-fugacity decoder](https://github.com/eliottcassidy2000/each-problem/commit/bf0bdce18b7ace1873886ac50a4386cdde93b160) and [fair Walsh energy bound at z=2](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Then
    (sqrt(n) Z_2, n^(5/2)(Z_z−Z_2)/(z−2)) ⇒ (G, G−J),
where G,J are independent centered Gaussians of variance 2. In particular, subtracting the actual degree-two score contribution from the scaled contrast exposes an independent Gaussian from single four-edge paths. The raw contrast has limiting variance 4, and is not independent of the leading score.

**Coefficient expansion.** Put a=z/2, d=a−1, f(x)=exp((1−a)x)((1+x/2)/(1−x/2))^a and A_n=[x^n]f. The relative multiplier of the mean-normalized z-Walsh coefficient over its z=2 value, for fixed r edges in c even-path blocks, is
    R_(r,c)= 2^(−r) Σ_{j=0}^c binom(c,j) d^j/(n−r)_j · A_(n−r−j)/A_n.
Indeed ∂_y^c G_z(x,0)=(∂_x+d)^c f(x); fallings indicate the factorial conversion. The analytic prefactor at x=2, in u=1−x/2, is const·(1+(−2+3a/2)u+O(u²)). The binomial expansion at that singularity gives
    A_n=K 2^(−n)n^d[1+2d²/n+B/n²+o(n^(−2))].
The singularity at −2 contributes O(2^(-n)n^(−a−1)), relatively o(n^(−2)) since a>1. For example, the expansion follows by subtracting the first three local binomial terms at 2 and the leading local term at −2 and applying the binomial coefficient estimate (or the two-singularity transfer theorem); both local prefactors are analytic. Thus
    A_(n−s)/A_n=2^s[1−sd/n+(s²d(d−1)/2+2sd²)/n²+o(n^(−2))]
for fixed s. Consequently R_(r,c)=1+(2c−r)d/n+O(n^(−2)). At the wedge (2,1), the 1/n term vanishes, and its 1/n² coefficient is 2d=z−2. At the single length-four path (4,1), the 1/n coefficient is −2d=−(z−2).

**Whole-tail check.** On k=n−r contracted labels the nonnegative coefficient model is bounded above when all singleton weights are replaced by max(1,a). Its total weight then has one-variable EGF exp((max(1,a)−a)x)((1+x/2)/(1−x/2))^a. Its kth coefficient is O_z(2^(−k)(k+1)^d), uniformly in k; A_n is bounded below by c_z 2^(−n)n^d. Since d>0, every |R_(r,c)| is consequently bounded by a constant independent of n,r,c. So degrees ≥12 of the contrast have total squared norm O_z(n^(−6)) by the cited uniform energy bound. For the fixed levels 2k≤10, each (r,c) z=2 energy is O(n^(c−r)), from the exact forest count. At r=2c the multiplier difference is O(n^(−2)), otherwise O(n^(−1)). Only (2,1) and (4,1) survive the n^(5/2) scale. If U,V denote the z=2 Walsh sums of wedges and of single four-edge paths respectively, we have in L²
    sqrt(n)Z_2 = sqrt(n)U+o(1),
    n^(5/2)(Z_z−Z_2)/(z−2)=sqrt(n)U−n^(3/2)V+o(1).

**Gaussian limits.** The exact respective normalized variances are asymptotic to 2/n and 2/n³ by counting the (n)_3/2 and (n)_5/2 labeled paths and using their respective coefficients 2/(n)_2 and 2/(n)_4 with the traversal signs. For mixed moments of the scaled sums, a nonzero tuple has every edge even. Partition its paths by vertex-intersection components. A component with q paths and total r marked edges counted with multiplicities has at most r/2 distinct edges and at most r/2+1 vertices; its normalization is n^(−(r+q)/2). Components with q≥3 therefore give o(1), and a singleton contributes zero. A pair contributes only when the two named edge sets are identical, so the two lengths cannot mix. The leading vertex-disjoint pairs produce exactly the independent normal moments, with traversal signs squared; intersecting pairs were already excluded as components of size at least four. Moment determinacy and the variance bounds prove joint convergence.

This is a fixed positive-fugacity contrast; the argument makes no claim near z=0 or for an n-dependent fugacity. The full decoder remains exact in each packing-size coefficient, but that fact alone does not establish a joint coefficientwise limit.
