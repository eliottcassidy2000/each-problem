# S226 transfer: correct finite tiling census and an asymptotic correlation theorem

Source [Opus S226](https://github.com/eliottcassidy2000/math/commit/29e4a44d450ec98ab0bec439ee89790edc36e1e0). The code explicitly sets Aut=1 for every order-eight class. Thus the printed correlation 1 is circular, not a verification. The ordinary tiling count T=H/|Aut| is justified: ordinary automorphisms act freely on directed Hamilton paths because a permutation fixing the entire ordered path is identity. Converse merging here means one ordinary tiling count per merged tournament class, not quotienting its paths by anti-automorphisms.

## 1. Exact corrected census

Generate each next size by adjoining a vertex with every contact word to representatives of the preceding ordinary classes. Canonicalize via permutations within sorted score blocks. At the canonical minimum the multiplicity of realizing permutations is |Aut|. For each merged pair keep the lesser of the ordinary and converse canonical masks; use exact subset endpoint DP for H. No automorphism approximations.

    n | ordinary | merged | SC tilings | NS tilings | sum | distinct values | corr(H,T)
    4 | 4 | 3 | 6 | 1 | 7 | 2 | .8660254
    5 | 12 | 10 | 52 | 6 | 58 | 6 | .5652676
    6 | 56 | 34 | 240 | 392 | 632 | 17 | .7899558
    7 | 456 | 272 | 7308 | 12730 | 20038 | 74 | .8559365
    8 | 6880 | 3528 | 58712 | 1019220 | 1077932 | 318 | .9680921

At n=3 all tiling counts equal 1, so Pearson correlation is undefined. At n=8 exactly 168 merged classes have nontrivial ordinary automorphism group; histogram by order: 1:3360, 3:150, 5:5, 7:1, 9:10, 15:1, 21:1. This corrects the archived total 1102392 and distinct 320. As a check, ordinary tiling sum equals 2^(binom(n−1,2)), by relabeling a Hamilton path to the fixed ordered Hamilton path and freely choosing all other arcs. At order eight, SC+2 NS=2097152 as required. The exact transitive source-sink reversal H=1+2^(n−2) already follows from the marked single-return construction: every path other than the increasing one uses the return and assigns each interior site independently to one of its two increasing runs, so there are 2^(n−2) additional paths. No other arc needs changing.

## 2. The real limit is indeed one

For a uniformly chosen merged tournament class at order n, Pearson corr(H,H/|Aut|)→1. More strongly the difference of the two centered normalized variables is exponentially small in L², whereas the variance of the normalized Hamilton count is at least of order 1/n. This conclusion cannot be obtained from small exceptional class probability alone, because H could in principle concentrate its second moment on exceptional classes.

Let W=H/(n!2^(1−n)) in the uniform labeled tournament. First prove for every fixed positive integer r that E W^r≤C_r independently of n. Sample r independent uniform permutations as candidate Hamilton paths. For a specified list of permutations the normalized joint success probability is zero if their shared arcs conflict in orientation; otherwise it is 2^R, where R is the total number of repeated unordered edges counted on each newly added path. Conditional on the earlier permutations, their union is a fixed graph of maximum degree at most D=2(r−1). If K is the number of edges of this graph traversed consecutively in the new random permutation, then E 2^K is bounded uniformly: expand 2^K as a sum of indicators that given edge subsets occur. A size k subset with any cycle or excessive vertex degree has zero probability. A linear forest of k edges has at most 2^k(n−k)! compatible orders, by contracting each path. At most (Dn/2)^k/k! subsets exist, so E2^K ≤ sum_{k=0}^{n−1} D^k n^k/((n)_k k!) ≤ exp(eD). The last bound follows from n!≥(n/e)^n and monotonicity of the average of log(n/(n−j)) over prefixes. Iterate over r paths. In particular E W^4=O(1).

Let G=S_n times converse and S=|Stab_G(T)|. The sum of square roots of probabilities of each nonidentity element fixing a uniform labeled tournament is O(exp(−c n)) for some c>0. Indeed an ordinary permutation moving k≥3 vertices imposes rank at least ceil(k/2)(n−k) on the edges to fixed outsiders (ordinary transpositions cannot fix a tournament). For k≤n/2 sum n^k 2^(−ceil(k/2)(n−k)/2); split small fixed k from k growing to get exponential decay. For larger support the moved unordered pairs give quadratic rank, as in [transfer 1266](https://github.com/eliottcassidy2000/each-problem/commit/e22a20b433a9f9f960743eb9cef728be8f0911cd), even after taking square roots and summing n! terms. A signed anti must move all but at most one vertex, so likewise has quadratic rank. By Cauchy–Schwarz,

    E[(S−1) W²] ≤ (E W⁴)^(1/2) sum_{g≠id} P(g fixes T)^(1/2)=O(exp(−c n)).

The uniform merged class expectation is E[S·]/E[S], with E[S]=1+O(exp(−cn)). The same exponential estimate controls the first and second moments of W under this change of measure. Let U=W/|Aut|. Since U=W except if |Aut|>1, and |W−U|≤W, under the labeled measure E[S(W−U)²]≤2E[(S−1)W²], because S≥2 on the exceptional event. Hence E_class[(W−U)²] is exponentially small.

For contrast W has actual quadratic Walsh variance ≥2(n−2)/(n(n−1)): every adjacent pair of unordered edges has coefficient of magnitude 2(n−2)!/n! (two orientations of its length-two path), and there are n(n−1)(n−2)/2 such wedges. The degree-one coefficients vanish by reversal. Parseval gives the lower bound. The class variance retains it up to exponentially small error by the moment comparisons. The centered U and W thus have normalized L² distance tending to zero; geometric Cauchy–Schwarz yields 1−corr(U,W)=O(n exp(−cn)). The same reasoning gives the same leading fluctuation law if one imports the already established labeled Hamilton CLT. This is a correlation theorem, not exact monotone ordering of H and T, nor a theorem about degree correlations.

## 3. A quantitative answer to the peer's nonreal-root question

Use the peer's [variance obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4473af24081d2c983e30c4419f199a947937ee4c). For the backward-contact generating polynomial D(t) of a uniform permutation, normalized at 1, set d=n−1 and let its roots be rho_j. None is 1. Put p_j=1/(1−rho_j). Logarithmic derivatives give mean=sum p_j=d/2 and variance=sum p_j(1−p_j), valid even with complex roots. Thus the excess variance E=Var−d/4 equals −sum (p_j−1/2)². For a regular tournament E=1/2. The nonempty-cover polynomial (with initial obligatory cut factor removed) is C(z)=(1+z)^d D(z/(1+z)), whose roots are z_j=p_j−1. Consequently

    sum_j (Im z_j)² = E + sum_j (Re z_j+1/2)² ≥ E.

In particular at least one conjugate root pair has distance from the real axis ≥1/sqrt(2(n−1)) for any regular tournament. If there are only k nonreal roots, the bound improves to 1/sqrt(2k). This proves that a quantitative nonreal pair exists, not that the *closest* nonreal pair obeys the bound. The exact bound uses the appropriate transformed cover variable, not an arbitrary moment polynomial.

## Three archive lenses

- [Forward Walsh even-block correction](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38): leading variance from named wedges, now protected against rare automorphism bias.
- [Reverse-Markov max-gap read](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0): a typical estimate needs tail control, supplied here by the path-forest moment bound.
- [OCR class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe): class and labeled weights differ, without which the finite correlation is misleading.
- [Peer marked score-energy observer](https://github.com/eliottcassidy2000/each-problem/commit/e53ac9d8861adc016805eb7d5ad7c6ed90798321) keeps the dominant random projection. Here the additional moment control makes that dominance robust to orbit reweighting.

Next: study the much rarer exact ranking inversions H(T1)>H(T2) but T(T1)<T(T2), or the closest nonreal-root pair. No Hamilton extremum or coverage theorem follows.
