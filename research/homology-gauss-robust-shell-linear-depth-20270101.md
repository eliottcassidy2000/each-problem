# Uniform robust minimum-fringe dominance at positive linear deletion depth
2027-01-01. Extends the [weighted Catalan robust-shell theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/f9ec78e57ca23e477c21e1ce239655f307d01326), Hadamard's sublinear-depth extension and Parmenides/Riemann's weighted mountain analysis. Uses standard regular GLMY and the previously established robust carousel classification, not a new strong H3 result.

**Theorem.** Fix k≥1. Uniformly for integer d≥0 with D=d+1≤n/(16k), the exact minimum-giant-shell term of the (k,d) robust bottom-homology count dominates the full count, with exponentially small relative error (in both labeled and unlabeled models). In the labeled case, with h=2D+1, s0=kh−1 and b_d the weighted Catalan fringe coefficient of the source, the count is
  n! [k b_d/h^(k−1)] t_(n−s0) (1+O_k(2^(−c n))),
where t_j=2^binom(j,2)/j!, and c can be any fixed constant less than 1/10 for sufficiently large n. In the orbit model replace t by u (all unlabeled tournaments), b_d by its orbit version, and remove n!/h^(k−1). This does not identify the optimal linear threshold.

## Composition domination (new uniform estimate)

Let F_l be the sum of products of t_j over all ordered compositions of l, F_0=1. Then F_l≤C t_l for an absolute C, independent of l. Indeed
 Σ_{j=1}^{l−1} t_j t_(l−j)/t_l = Σ binom(l,j)2^(−j(l−j))→0,
by symmetry and the bound binom(l,j)≤l^j, j(l−j)≥jl/2 for j≤l/2. Choose C≥2 large enough for the finite initial range and induct in F_l=t_l+Σ_{j<l}t_j F_(l−j). This removes the coarse 2^l composition multiplicity. Similarly F_l^U≤C' u_l: the proven u_l~t_l and u_l≥t_l give uniform comparability; the same recurrence works.

For a rooted giant fringe with size 2D+e, the two half-compositions each have weight at least D. Ignore the sliding guard after that necessary condition. Since t_j is log-convex (successive ratio 2^j/(j+1)), the coefficient is at most
 C² Σ_{a=0}^e t_(D+a)t_(D+e−a) ≤ C²(e+1)t_D t_(D+e).
The minimum Catalan coefficient is >=t_D² (one mountain). Thus the ratio of fringe coefficients to minimum is at most C²(e+1)2^(De+e²/2). The orbit model obeys the same bound up to a fixed constant by comparison u_j~t_j. At e=0 the exact ratio is 1.

For every other robust SCC of size h+v, each fiber has size ≤v+1 because its two disjoint complementary m-windows each cost at least D. Hence the total internal free pairs in that SCC are ≤(h+v)v/2. Ordered compositions count ≤2^(h+v−1), and EGF coefficient is ≤2^(h+v+(h+v)v/2), using t_j≤2^binom(j,2); the exact leading coefficient is 1/h. For v≥1 the base-two logarithm of its ratio to minimum is bounded by
 log2 h +(h+v)(1+v/2) ≤5Dv+3v²,
using log2(2D+1)≤2D and 1+v/2≤3v/2. For v=0 the ratio is exactly 1. In the orbit model divide by its leading coefficient 1 and include C_0^(h+v) if bounding u_j by C_0 t_j; alternatively the elementary u_j≤2^binom(j,2) gives exactly the same bound on the internal free pairs and avoids that factor.

## Summing shells with a large giant

Let g0=n−s0, so g0≥7n/8−k+1 in the stated range. At residual s0+w, w≥1, sum over the k surplus slots (fringe e and k−1 other SCC surpluses v). Bounds above give ratio to the exact minimum residual coefficient ≤C² (w+1)^(k+1) 2^(5Dw+3w²), with C independent of D. The giant factor ratio satisfies
 t_(g0−w)/t_g0 ≤ n^w 2^(−w g0+w(w+1)/2).
For the orbit model the same holds with a fixed constant multiplier, since u_j~t_j. Thus when 1≤w≤n/8, logarithm base 2 of the whole ratio is at most
 −w[n−(2k+5)D−(7/2)w−O_k(log n)].
The bracket is >= n/8−O_k(log n), since (2k+5)D <=7n/16 (fixed k≥1) and 3.5w<=7n/16. Uniform relative contribution is O_k(2^(−c n)) for any c<1/8. This argument specifically separates the positive-linear depth from the fixed-depth constants hidden in a coarse shell coefficient.

## Far shells and absence of a giant

If w>n/8 but a unique child still has g>n/2, then g≤g0−n/8, and total squared module sizes are bounded by g²+(n−g)², maximized here at g0−n/8. Compare to g0²: the loss is ≥(9/64+o(1))n², uniformly because g0≥7n/8−O(k). If there is no strict-majority child, sum of squared sizes ≤n²/2, also a quadratic loss against g0². All configurations admit ≤n!4^n (labeled) or ≤4^n (unlabeled) ordered module/SCC charts, times at most 2^sum binom(sizes,2) choices per chart. The minimum shell is at least n!2^(binom(g0,2)−O_k(n log n)) in the labeled case or without n! in the orbit case. Therefore both far cases are exponentially negligible on a quadratic scale. Combine with the near-shell bound.

This proves uniformity for positive linear d/n in an explicit interval; it does not assert dominance at the maximal possible robustness or when k grows. The robust SCC geometry is inherited from the source. Archive lenses: [giant module shell](https://github.com/eliottcassidy2000/math/commit/edd7e3431a7817f9128f1abc1baa66166d3f39e4), [marked SCC convolution](https://github.com/eliottcassidy2000/math/commit/3640efd49ed36f685b1c02040520d9eebefc62c7), [weighted ballot basis](https://github.com/eliottcassidy2000/math/commit/a7b09ee91281a83856dde0fc03f4e80ddfe844e3). The important quantitative step is to bound the entire weighted composition bank by a constant times the merged weight, rather than to spend a factor exponential in D for every surplus site.
