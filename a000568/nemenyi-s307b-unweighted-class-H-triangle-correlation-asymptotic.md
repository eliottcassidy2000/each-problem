# S307b: unweighted class-level Hamilton/triangle correlation tends to one

[Actual S307b](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a) reports converse-merged class correlations 0.9748,0.9598,0.9515 at n=5,6,7. The source observes unweighted classes, not uniform labeled orientations, so even a labeled random-tournament limit does not by itself settle the trend. Here we transfer the labeled moment law with exponential accuracy and prove that the small-order decline cannot persist.

**Theorem.** Under the uniform distribution on either ordinary or converse-merged tournament classes,
  Corr(H,c_3)=1−1/(2n)+O(n^(-2)).
The same asymptotic holds for uniform labeled tournaments. In fact the class correlation differs from the labeled one by O(e^(-c n)) for an absolute c>0. This is a statement of typical fluctuations, not a deterministic two-dimensional geometric embedding or globally monotonic finite-order correlation.

## Exact labeled regression

In the independent fair-sign ensemble let P=H/(n!/2^(n−1)), and W_k denote its degree-2k Walsh component. With s the centered score vector, the degree-two term is W_1=1−||s||²/[n(n−1)]. Also c_3=(n³−n)/24−||s||²/8, hence
  W_1=8(c_3−E c_3)/(n)_2.
Different Walsh degrees are orthogonal. Accordingly the optimal affine regression of normalized H on triangles is exactly 1+W_1, and
  Corr(H,c_3)=sqrt(E W_1² / Var P).
From [the uniform Walsh energy proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), E W_1²=2(n−2)/[n(n−1)] and Var P=2/n−14/(3n³)+O(n^-4). The claimed labeled correlation is immediate by expansion. The [Hermite hierarchy](https://github.com/eliottcassidy2000/each-problem/commit/7fdce998a4d3c5008cdd83c731f6cf3c711eef9e) explains why the next residual is a nonlinear function of the same leading Gaussian, not an independent axis.

## Class-weight transfer, including control of large statistics
Let U=|Aut(T)|. For ordinary classes the density of uniform-class sampling relative to the pushforward of uniform labeled sampling is U/E U (class probability under labeled sampling is n!/(2^N U)). For merged classes and a converse-invariant statistic the analogous reweighting is V=U(1+1_selfconverse), normalized by E V: a self-converse class has only one ordinary class in its merged orbit, whereas other merged classes have two.

We claim E(U−1)≤e^(-c₁n) for some c₁>0. Indeed only permutations with all odd cycles can be automorphisms; a nontrivial one moves s≥3 sites. Its loss in binary pair orbits is at least s(2n−s−1)/3, as follows by counting pairs meeting its moved support (each such pair orbit has length at least 3). There are at most n^s such permutations. If s≤n/2 then loss≥s(n−1)/2; summing n^s2^(-s(n−1)/2) over s≥3 gives e^(-c₁ n), e.g. for sufficiently large n c₁=0.8. For s>n/2 the same loss is ≥s(n−1)/3≥n(n−1)/6, and at most n! permutations contribute; that part is superexponentially small. This is also the normalized Burnside correction.

Self-converse probability is even smaller: a converse-transporter cannot contain an odd vertex cycle of length>1 (some interior edge orbit has odd length and cannot sustain sign reversal), nor two fixed vertices. Thus its permutation has at most one fixed vertex and otherwise even cycles. Only transposed pairs are fixed as unordered edges; at most n/2 such pairs. The pair-orbit count is at most N/2+n/4, N=binom(n,2); even if each orbit is consistent the fraction of boards it can send to converse is at most 2^(-N/2+n/4). Union over n! permutations gives e^(-Ω(n²)). Since U≤n!, multiplying by U preserves that superexponential bound. Therefore E(V−1)≤e^(-c₁n) as well.

Merely small probability of nontrivial U is not sufficient for correlation transfer if variables have enormous outliers. Use Hölder explicitly. Set q=1+1/(10 log n), r=q/(q−1). Since 1≤V≤2n! (or U≤n!), E|V−1|^q ≤(2n!)^(q−1) E(V−1) ≤e^(-c₂ n) for c₂>0. From the full Walsh bound E W_k²≤(4/n)^k/k! and Bonami hypercontractivity on the independent signs,
  ||√n(P−1)||_s ≤√n Σ_(k≥1) (s−1)^k (4/n)^(k/2)/sqrt(k!) = O(s)
uniformly when s=O(log n). The same holds for √n W_1. Thus the first moments and all pairwise second moments of these two variables have L^r norm at most O((log n)²), using s=2r for products. Hölder bounds the change of each expectation under either class reweighting by e^(-c₃n) for some c₃>0, after normalization by the mean-one-plus-exponentially-small total weight. Both labeled variances of the scaled variables tend to 2, so their correlation changes by exponentially little. The triangle coordinate is an affine positive rescaling of W_1, and H of P, so the theorem follows.

Consequently the reported class correlations cannot continue decreasing indefinitely; their limit is one. High correlation is compatible with the [quadratic metric dimension lower bound](https://github.com/eliottcassidy2000/each-problem/commit/21a5871882b2359d884233a534d2269c2c8c4280). This does not classify deterministic same-H/triangle collisions or their residual score constraints.

Three archive lenses: [S307b actual class sampling](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The key new transfer keeps the exceptional automorphism and self-converse weighting, together with sufficient moment bounds rather than merely TV closeness.
