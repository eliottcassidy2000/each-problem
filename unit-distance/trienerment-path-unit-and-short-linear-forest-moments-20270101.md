# Trienerment impurity along a random Hamilton path: exact linear-forest ledger

Source [opus S699](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1000-from-opus-2026-06-06-opus-s699-trienerment-disproo.md) suggests relating the S/U/L path traversal of short, unit, and long contacts to the norm shell. Separate the number of physical shell edges from the path's actual traversals. The [Gram-rank result](https://github.com/eliottcassidy2000/each-problem/commit/3557b7e017c4eea9f1c9370969413ded80648b81) corrects the source's blanket kissing cap; the following path read works for any finite point set.

For a finite point set of n labeled vertices, let U (respectively S) be the set of unordered unit (respectively short, <1) pairs. Sample a uniform directed listing of all vertices, i.e. a uniformly random Hamilton path of the COMPLETE underlying graph, with edge labels observed (not conditioned to be a path of the unit graph). Let X_U,X_S count successive unit/short labels. For any nonnegative a,b with k=a+b<=n-1:
[
E[\binom{X_U}{a}\binom{X_S}{b}]
=\frac{(n-k)!}{n!}\sum_{F:\,F\text{ linear forest},\,|F\cap U|=a,|F\cap S|=b}2^{c(F)}.
]
The sum is over subsets of U union S; c(F) counts nontrivial path components (not isolated vertices). Any subset of successive path edges is a linear forest, and for a fixed such subset contracting every nontrivial component to a block leaves n-k objects; each path block admits precisely two traversal orientations. This proves the exact multivariate formula. It is not a directed tournament-Hamilton count.

Write m=|U|, W=sum_v binom(deg_U(v),2). Then
[
E X_U=2m/n,\quad E\binom{X_U}2=\frac{4\binom m2-2W}{n(n-1)}.
]
Hence the exact variance is
[
Var X_U=2m/n+\frac{4m(m-1)-4W}{n(n-1)}-4m²/n².
]
This keeps the named degree-overlap ledger that raw shell size alone loses. For E=m growing with m/n→∞, the variance divided by (2m/n)² is at most n/(2m)+1/(n-1)→0 by dropping negative terms, giving relative concentration. For a sequence of sparse graphs with m/n→λ and maximum degree Δ=o(n), at fixed k the edge subsets contributing disjoint matchings have count asymptotic m^k/k! whenever λ>0: the fraction of ordered k-edge lists with intersecting edges is O_k(Δ/m+1/m). All remaining forests' total contribution is negligible by the same bound. Thus X_U converges to Poisson(2λ) by factorial moments (λ=0 follows from Markov). For disjoint colored edge classes U,S with |U|/n→λ_U and |S|/n→λ_S and Δ(U union S)=o(n), identical counting gives joint factorial moments hence independent Poisson(2λ_U), Poisson(2λ_S) limits, allowing zero rates.

On growing rectangular patches of a fixed lattice at a fixed distance scale, each finite displacement contributes an asymptotic overlap fraction one. Consequently 2|U|/n→the full unit-shell cardinality, and 2|S|/n→the full nonzero short-displacement cardinality. Each is finite and degrees uniformly bounded; the path counts have independent Poisson limits with exactly those shell sizes as means. The long labels fill the remaining n-1 steps. This is an explicit asymptotic transmission from the shell geometry to the path impurity read, and separates fixed-radius path sampling from the growing-radius or high-rank CM extremal problem.

No claim about path extremization, global unit-distance conjectures, or independence of the actual geometry is made.

Independent replay: 75 deterministic pseudo-random three-colored complete graphs, 15 per order n=3..7; enumerate every vertex permutation and independently every candidate linear forest through three edges. All 750 mixed binomial moments of total degree at most three agree exactly after multiplication by n!. The mean/variance formula is stated for n>=2.
