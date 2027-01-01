# Exact Hamilton orthogonality on switching orbits, and why the spine gauge differs

Source [kind-pasteur June 13 S5, THM-499](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5), which attributes empirical determinant/Hamilton decorrelation to one being spectral and the other not. That observation alone is not a mathematical orthogonality argument. Here an exact mechanism is available for uniformly labeled tournaments, and its distinction from a fixed-spine tiling is measurable.

Let T be a tournament on n named vertices. Switch by signs ε∈{±1}^n, reversing every edge between opposite signs, with global reversal of all signs acting trivially. Write H(T) for the number of directed Hamilton paths, μ_n=n!/2^(n−1).

## Exact conditional expectation on every switching orbit

Fix any ordering π of the vertices. For it to become a directed Hamilton path after switching, each consecutive edge specifies the product ε_(π_i) ε_(π_(i+1)) uniquely. Those n−1 constraints form a spanning path, hence have exactly one solution modulo common sign. Thus among the 2^(n−1) switches, every labeled ordering is directed for exactly one switch. The switch action on tournaments is free modulo common sign: if no arc changes then every pair has equal signs, hence all signs are equal.

Summing over all n! paths proves the exact identity, for EVERY founder tournament,

  2^(-(n−1)) Σ_[ε] H(T^ε) = μ_n.

Now let T be uniform labeled, and let F be any real-valued switching-invariant function. The switch classes are equal-size and uniform conditional on their class, so

  E[H | switching class] = μ_n,  E(H F)=μ_n E F,  Cov(H,F)=0.

In particular det(I+S), any skew-spectral statistic, or any switching-class function is exactly orthogonal to the first centered Hamilton read in the uniform labeled model. This is much stronger than an accidental absence of Pearson correlation, and it is not a claim of independence. The proof uses the path's literal spanning-tree constraint, not a spectral versus nonspectral partition.

## The fixed forward-spine gauge is size-biased

Let P_0 be the named ordering 0,…,n−1, and let E_sp denote the uniform labeled-tournament expectation conditional on P_0 being directed (the usual spine tile cube). For every relabeling-invariant observable Y, symmetry of all n! orderings gives

  E_sp Y = E[Y H]/μ_n.

Indeed sum E[Y 1_{π directed}] over π; each term is E[Y] times the same conditioned read, and P(π directed)=2^{-(n−1)}. In particular for a relabeling- and switching-invariant F,

  E_sp F=E F,
  E_sp H^r F = E(H^(r+1)F)/μ_n.

Hence

  Cov_sp(H,F) = Cov(H²,F)/μ_n.

The exact unconditioned covariance is zero, but it does not force spine-gauge covariance zero. The exponential tiling compression preserves the switching-class marginal while size-biasing relabeling-invariant Hamilton observables. A nearby mistake is to conclude that spectral versus nonspectral means independent; these exact formulas show which conditional moment the chart actually measures.

## Concrete determinant check

For D=det(I+S) (unscaled), exhaustive labeled enumeration and independent subset DP for H give:

| n | Cov(H,D) | Cov(H²,D) | Cov_sp(H,D) |
|---|---:|---:|---:|
|3|0|0|0|
|4|0|−6|−2|
|5|0|−165/8|−11/4|
|6|0|−945|−42|

The spine values were recomputed directly on the subset with all forward consecutive arcs, not obtained only by substitution. The counts n=3,…,6 were 8,64,1024,32768 boards. Determinants used literal integer Laplace elimination; Hamilton counts used subset DP. Thus already at n=4 the uniform labeled covariance vanishes but the fixed spine covariance does not, and neither model licenses independence. Scaling D by any deterministic positive function of n preserves these distinctions.

## The next conditional moment is a cycle consistency register

For two orderings π,σ, the switch constraints on their two spanning paths either agree with the unique switch for π or they do not. Their consistency is exactly the signed cycle condition on the union graph (including repeated edges with incompatible direction requests); one may pick the π-path as a tree and check each extra edge of σ against the implied product along the tree path. Hence, conditionally on a switching class, the second moment of H is 2^(-(n−1)) times the number of ordered pairs of orderings with consistent union constraints. The first moment has no such cycle test and is universal; the second already retains switching-invariant cycle signs. This is a concrete next Walsh register rather than an assertion that H is spectrally determined.

Related lenses: [the original determinant/spectral boundary](https://github.com/eliottcassidy2000/math/commit/cc7f78e3aaf5ec64c050f5240d712df295f54af5), [exact marked spectral coronal](https://github.com/eliottcassidy2000/each-problem/commit/8cad1257be20853268b00afd8b522c5d8891d618), and [Type II switching marks](https://github.com/eliottcassidy2000/each-problem/commit/2c9729163ab1fc1ef6e8462d57bc371e05734f80). The first-moment theorem is exact for all n; neither high-Hamilton independence nor a Chan–Pak prime-count theorem follows.
