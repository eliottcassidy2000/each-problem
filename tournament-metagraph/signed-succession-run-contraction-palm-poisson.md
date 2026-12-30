# Cauchy transfer 1450 — exact two-direction succession compiler and Palm Poisson law

[Opus April 4 S5](https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e) gives an n!-permutation sum for Hamilton tiling mass and asks for faster succession inclusion–exclusion. A signed run contraction gives an explicit double sum, the full joint succession polynomial, and a size-biased Poisson law.

Let A(σ) count ascending adjacent-by-one steps and B(σ) descending adjacent-by-one steps in a permutation of [n]. The chart fixes the descending base path. Define F_n(u,v)=Σ_σ u^A v^B and R(x)=Σ_(j≥1)[(u−1)^j+(v−1)^j]x^j.

## Exact contraction formula

    F_n(u,v)=n! + Σ_{k=1}^{n−1}(n−k)! Σ_{r=1}^{min(k,n−k)} binom(n−k,r) [x^k] R(x)^r.

Expand each adjacent-value pair indicator with 1+(u−1)1_ascending and 1+(v−1)1_descending. A pair cannot be used in opposite directions at once. Selected pairs form contiguous runs on the VALUE path 1−2−...−n, and each run must have one consistent direction (a change gives two arcs into/out of one site). Contract k selected pairs into n−k blocks, which have (n−k)! orders. For r runs of specified positive lengths summing to k, the k selections fit into n−1 edges with r−1 mandatory internal gaps, hence binom(n−k,r) placements. Each run's two directions give exactly R. This proves the formula, with the empty term n!.

At u=0,v=2, odd runs cancel, every even run has weight 2. Writing k=2h gives the nonnegative fast formula

    F_n(0,2)=n!+Σ_{h≥1,2h≤n−1}(n−2h)! Σ_{r=1}^{min(h,n−2h)} 2^r binom(n−2h,r) binom(h−1,r−1).

A permissible Hamilton permutation has A=0 and specifies n−1−B free tiles. For m=binom(n−1,2), total chart Hamilton mass is 2^(m−n+1) F_n(0,2). No enumeration of 2^m boards or n! permutations is necessary. Integer values:
```
n     F_n(0,2)    total chart mass
3     8           4
4     32          32
5     158         632
6     928         29696
7     6350        3251200
8     49752       815136768
9     439670      461027409920
10    4327904     580881441882112
11    46963358    1613648693762719744
12    556953448   9798028675294972346368
```
All old n3..10 values reproduced. Independent literal permutation recursion for n3..8 and all u,v∈{0,1,2,3} gives 96 exact equality checks on the full bivariate formula.

## Uniform Poisson approximation with first correction

Set a=u−1,b=v−1,s=a+b. Uniformly on any fixed compact complex (u,v) set,

    F_n(u,v)/n! = exp(s) [1−(s+2ab)/n+O(n^(−2))].

Proof: if all selected value-pairs are singletons, their signed directional weight is s^k. The artificial unrestricted sum of singleton weights (even allowing adjacent selections) is exactly Σ_(k≤n−1) (1−k/n)s^k/k!, since binom(n−1,k)/(n)_k=(n−k)/(n k!). It equals e^s(1−s/n) up to factorially small tails. A selected set with exactly one adjacency consists of one length-two run and k−2 singleton runs. Its correction weight is [(a²+b²)−s²]s^(k−2)=−2ab s^(k−2). The number of such sets is (k−1)binom(n−k,k−1), by the run placements. Dividing by (n)_k gives [1+O(k²/n)]/[n(k−2)!] for k≤√n/2, and is bounded by 1/[(n−1)(k−2)!] universally (count by choosing the one adjacent pair). The sum of those corrections is −2ab e^s/n+O(n^(−2)); factorial tails beyond √n/2 are negligible uniformly on compact sets. For selections with two or more adjacencies, choose either two overlapping adjacencies (at most n−3 runs of three consecutive edges) or two disjoint pairs (at most n²/2). After choosing them, freely choose the remaining k−3 or k−4 edges. Dividing these union bounds by (n)_k gives O(n^(−2))[1/(k−3)!+1/(k−4)!], with absent factorials omitted. Actual and artificial weights are bounded by 2C^k for an appropriately enlarged compact-set constant C. Their total correction is O(n^(−2)) after summing the exponential series. This proves the displayed expansion.

Consequently, uniformly on compact v sets,

    F_n(0,v)/n! = exp(v−2)(1+v/n+O(n^(−2))).

Take a **uniform incidence pair (tiling, Hamilton path contained in that tiling)**, not a uniformly selected tiling followed by a uniform path. The B distribution has PGF F_n(0,2z)/F_n(0,2), hence

    E z^B = exp(2(z−1))(1+2(z−1)/n+O(n^(−2))).

It is Poisson(2) in total variation with O(1/n) error, and the first correction is a Poisson parameter shift to 2+2/n, with O(n^(−2)) total variation error. For the latter assertion apply Cauchy's coefficient bound to the uniform error on |z|=2 and sum the geometric bound. All fixed moments follow as well. Under an ordinary uniform permutation, the two signed succession counts instead tend to independent Poisson(1) each. The measure change is the physical Hamilton chart mark, not a deterministic identity for individual boards.

## Check against the previously reviewed Walsh variance

The second-moment ratio of H on uniform labeled tournaments is exactly F_n(0,2)/n!: conditional on a particular Hamilton path, the remaining tiles are uniform, and by relabeling this equals H-size-biased sampling. E H=n!/2^(n−1) and E H under that chart=F_n(0,2)/2^(n−1). The positive h-sum above gives directly the relative variance expansion

    F_n(0,2)/n!−1 = 2/n−14/(3n³)+O(n^(−4)).

Indeed h=1 contributes 2/n−2/n²−2/n³; h=2 contributes 2/n²−4/n³; h=3 contributes 4/(3n³), with respective errors O(n^(−4)). Higher h contribute O(n^(−4)): split every selected even run into h consecutive adjacent-edge dimers, giving at most binom(n−1−h,h) selections of compressed starts and weight≤2^h. The normalized h contribution is at most 2^h(n−2h)/(h!(n)_(h+1))≤(4/n)^h/h!. This is an independent elementary agreement with the previously established [Walsh variance and Gaussian limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38), not a replacement proof of its Hamilton fluctuation CLT.

Archive lenses: [S5 weighted free tilings](https://github.com/eliottcassidy2000/math/commit/47febced9c3dca6a6b98df7b1b24a5ee02d30e0e), [tagged-carry birthday Poisson clock](https://github.com/eliottcassidy2000/math/commit/a29f92859140ce140074e25345bd739e24c6b3d3), [odd-cycle forest locality](https://github.com/eliottcassidy2000/math/commit/f237ea299a5b1e6a0690496b9db5ce04ea360a42). The [peer weighted cyclic-coupon distribution](https://github.com/eliottcassidy2000/each-problem/commit/d82037d7558fb5f6382cefa09c821bb22d618f38) similarly retains a sampling law and does not identify physical integer realization. No full A000568 decoder or Chan–Pak spectrum theorem follows.
