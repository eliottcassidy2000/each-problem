# Archive transfer 1057 — exact non-tournament marginal laws

Source [Kind-Pasteur 2026-03-22 S20ad](https://github.com/eliottcassidy2000/math/commit/d2bd4b7208da3066dc66a2ea6186048b4fd04f7a), index793/raw794.

The archive's own printed table contradicts its conclusion that tournaments have the largest variance explained by marginals. Independent exact arithmetic gives graph Hamilton paths versus anonymous degree sequence at n=5: 2281/2282=99.956%, and 3×3 bipartite permanent versus sorted row/column sums: 97/100=97%. Both exceed tournament 129/133=96.992%. The comparison is model-specific; no absolute information ranking follows. We extend the permutation and matching rows to all orders.

## 1. Permutation inversion and descent conditional expectations

Let pi be uniform on S_n, I its inversion count, D its descent count, f its number of fixed points and t its number of 2-cycles. Let C be its conjugacy class/cycle type. The following exact formulas hold for n>=2:

    E[I|C]=binom(n,2)/2 + [2n−2nf−f(f−1)+2t]/12,
    E[D|C]=(n−1)/2 + [t−binom(f,2)]/n.

Proof: uniformly conjugate a fixed permutation, equivalently assign a uniformly random linear order to its abstract vertices. For an unordered pair {u,v}, an inversion is disagreement between the relative order of u,v and that of pi(u),pi(v). The probability is 0 when both fixed, 1 when swapped, 1/3 when exactly one is fixed, 2/3 when one maps to the other along a longer cycle, and 1/2 for four distinct vertices. The classes have sizes binom(f,2),t,f(n−f),n−f−2t and the remaining count. This proves the inversion formula. For the descent read, the pair must also occupy adjacent positions, probability 2/n. Conditional on that adjacency, the fixed/swap exceptions are still 0/1, but all other cases have inversion probability 1/2: if there is one shared vertex, the third lies before or after the entire adjacent pair with equal probability. Thus the descent formula follows. Inversions are NOT invariant under conjugacy; the conditional expectation is meaningful precisely because conjugacy throws away linear-position information.

For n>=4, the mixed factorial moments of f and t through the orders used here are exactly those of independent Poisson(1), Poisson(1/2): prescribing disjoint marked cycles with total length at most n gives E[(f)_a(t)_b]=2^(−b). Consequently

    Var f=1, Var(f)_2=6, Cov(f,(f)_2)=2,
    Var(2t)=2, Cov(f,2t)=Cov((f)_2,2t)=0.

Here (f)_2 denotes f(f−1), not a variance power. Substituting yields

    Var(E[I|C])=(n²+2n+2)/36,
    Var(E[D|C])=2/n²,
    Cov(E[I|C],E[D|C])=(n+2)/(6n).

The usual inversion variance n(n−1)(2n+5)/72 follows from independent uniform Lehmer digits 0,...,j−1. The descent variance (n+1)/12 follows by summing adjacent-position indicators with covariance −1/12 for overlapping comparisons and zero otherwise. Therefore the exact variance-capture ratios are

    OCR_I(n) = 2(n²+2n+2)/[n(n−1)(2n+5)]  ~ 1/n,
    OCR_D(n) = 24/[n²(n+1)]                ~ 24/n³.

At n=5 these are 37/150 and 4/25. All cycle-type information relevant to the conditional means collapses to f,t, although neither objective is determined. The projected covariance stays of order one even while the respective explained variances have opposite scales. The projected correlation tends to 1/sqrt(2).

## 2. A scalar permanent observer has a sharp sparse-density threshold

Let X be the number of perfect matchings in an n×n bipartite graph with independent Bernoulli(p) edges; K is just its total number of edges. Set N=n², a=(1−p)/p, 0<p<1. No row/column sums are needed for the following exact result.

    OCR_K = Var(E[X|K])/Var X
          = [Σ_(j=1)^n a^j/j! · (n)_j²/(n²)_j] / [Σ_(j=1)^n a^j/j!].

Proof: E X=n! p^n. For a pair of matchings, their common edges correspond to fixed points J of their relative permutation; their joint probability is p^(2n−J). The factorial moments E binom(J,j)=1/j!, by choosing j prescribed matches. Therefore E X²/(E X)²=Σ_(j=0)^n a^j/j!. Conditional on K, every n-subset of the N edge slots is equally likely to be present; E[X|K]=n! (K)_n/(N)_n. The second moment of this conditional read is the same matching formula with the overlap J replaced by the intersection size J' of two independent uniform n-subsets of N. Its factorial moments are E binom(J',j)=(n)_j²/[(N)_j j!]. Expanding E(1+a)^{J'} proves the numerator after removing the mean square. This proof makes no claim that fixed-degree graph ensembles have independent arcs.

For fixed p, put R_n(j)=(n)_j²/(n²)_j. For each fixed j,

    n(1−R_n(j)) → j(j−1).

Each factor (n−i)²/(n²−i) is in [0,1] and n times the sum of its deficits is ≤2j(j−1) for n>=2. Dominated convergence in the factorial series therefore gives the sharper asymptotic

    1−OCR_K = [a² e^a/(e^a−1)]/n + o(1/n).

For p=1/2 that coefficient is e/(e−1). In particular the full degree marginals, which include K, also have variance capture tending to one. Completeness of tournaments is not a necessary explanation for high variance capture.

There is an exact sparse phase boundary for the scalar K observer even when p varies with n. Define a_n=(1−p_n)/p_n. Regard the ratio above as E[R_n(J)] with J a Poisson(a_n) variable conditioned on 1<=J<=n. For a_n/sqrt(n)→c with 0<c<infty, the Poisson law has J/sqrt(n)→c and truncation has negligible probability. For j=O(sqrt n),

    log R_n(j)=−j(j−1)/n + O(j³/n²+j²/n²),

uniformly in that range, by summing log(1−i/n). Thus the limiting OCR is exp(−c²). For c=0, the same ratio tends to one: if a remains bounded the factorial series gives it directly, and if a→infty then J=o_p(sqrt n). For c=infty, monotone likelihood ratio in a makes J stochastically increase, while R_n is decreasing in j. Comparison to a'=b sqrt n for any fixed b yields limsup OCR<=exp(−b²); let b→infty. Consequently

    p_n sqrt n→infty   => OCR_K→1,
    p_n sqrt n→lambda in (0,infty) => OCR_K→exp(−1/lambda²),
    p_n sqrt n→0       => OCR_K→0.

This is a theorem only for the total-edge observer, not a claim that full row/column degree information fails in the low-density regime. It shows that an actually vanishing edge density p_n≫n^(-1/2) can still yield asymptotically perfect variance capture of a nonlinear global count from a single scalar. Nor is high explained variance exact matching-count reconstruction, probability of existence, or an algorithmic permanent hardness result.

## 3. Verification

Enumerated every permutation n=2..8, checking class-specific inversion and descent expectations against the two formulas (all 46,232 permutations). For n>=4 the projected covariance and variance ratios agree, e.g. n=8 inversion 0.13945578, descent 1/24. Separately enumerated every binary matrix n=2,3,4 at p=1/5,1/2,4/5 and grouped by K; the exact formula matches all nine distributions, including 3×3 at p=1/2 with scalar OCR=53/70 (~0.757143), whereas the entire sorted marginal bank gives 97/100. At 4×4 p=1/2 the scalar OCR is approximately 0.7780219780. The two n=5 graph and n=3 bipartite full marginal OCR ratios were independently reduced to exact fractions with integer aggregate sums.

The core finite replay for the permutation means (using any ordinary full permutation generator) reads all entries of each permutation, computes f,t by traversing cycles, and checks group means by summing I,D and dividing by the class count. The permanent scalar formula was also replayed by enumerating every bit matrix and summing indicator products over all matchings, then forming groups with identical K and binomial Bernoulli weight. The proofs above are factorial-moment arguments valid at all sizes, not extrapolations from the census.

## Cross-index lenses

- [Gaussian permanent cycle-pack signal](https://github.com/eliottcassidy2000/math/blob/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b/05-knowledge/results/gaussian_permanent_poset_cycle_signal_20261130/README.md) treats a different ensemble and explicitly separates exact cycle identities from permanent hardness; our density threshold is Bernoulli-only.
- [Functional graph first-hit segments and cycles](https://github.com/eliottcassidy2000/math/blob/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b/research/shannon-crypto-notes-102-functional-graph-first-hit-segments-vs-cycles.md) distinguishes permutation cycle structure from an exploration-order observable. Here f,t are the only cycle marks needed for the two conditional means, by the explicit four-vertex probability split.
- [The Erdős #600 conditional page transport](https://github.com/eliottcassidy2000/math/blob/f6e27d6cbcd910a6f104fd2e2fdcfd77360efb9b/research/erdos600_norm_reservoir_exact_page_transport_polynomial_conditional_expectation_20261214.md) likewise uses exact sampling without replacement rather than independent-neighborhood approximations. The hypergeometric overlap gives a distinct sharp variance threshold, not a solution of #600.
- [Peer's Hamilton likelihood information bank](https://github.com/eliottcassidy2000/each-problem/commit/9c000e64a90d4fb32d33e43f1c7599cde2ccb057) measures a different biased tournament observer. The nonlinear permanent score shows why one must keep the actual ensemble and definition of captured variance separate.

Supporting repository searches for permanent OCR and permutation inversion means did not find this exact comparator. Next test: derive the analogous residual at p√n finite for the *full* bipartite degree margins by tracking common rows/columns, rather than merely the total slot count; or find an exact obstruction showing those margins need more than degree two. No complexity-class or unrestricted conjecture resolution.
