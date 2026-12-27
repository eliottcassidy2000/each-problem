# Exact order-eight sampling audit

Source: [kind-pasteur S107g](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce). The archive sampled 50,000 independent fair tournaments and observed relative variance .23722172, comparing it to the subsequently corrected grand-formula prediction 59/252. Earlier exact even-block work gives 131/560, not 59/252. Here the sampling scale itself is computed exactly, including the random denominator.

Enumerate the 6,880 isomorphism classes of order eight, weight each by 8!/|Aut(T)|, and compute H via subset/end-vertex dynamic programming. The sum of weights is 2^28. An independent exact replay yields the weighted raw sums for k=0,...,4:
268435456, 84557168640, 32866314485760, 14283054734376960, 6669964334392934400.
Thus E H=315; E H²=1958985/16; E H³=3405345615/64; E H⁴=25443894708225/1024. There are 320 distinct H values.

For g(a,b)=b/a²−1, its derivative at the actual moments is (−2b/a³,1/a²). The two-dimensional iid CLT and delta method give asymptotic variance of sqrt(M)(g(sample means)−131/560) equal to
(−2b/a³)² Var(H)+2(−2b/a³)(1/a²)Cov(H,H²)+(1/a²)²Var(H²)
= 607225253/5334336000.
At M=50,000 the asymptotic standard error is .0015088627. The reported value lies 2.183 such errors above the true value. The two competing formula predictions differ by only 1/5040, about .132 standard errors. Even a sample of roughly 11.1 million is needed for that separation to be one standard error (not a guaranteed decision). The finite census rather than this normal approximation distinguishes the formulas.

Reproduction: generate all unlabeled tournaments recursively by appending each possible contact vector and deduplicating under vertex permutations; for each representative count permutations preserving all adjacency entries (one may prune by outdegree). For each singleton v initialize f({v},v)=1; extend by f(S∪{w},w)+=f(S,v) when v→w, w∉S; sum f(V,v). Accumulate the integer moments with the orbit weights. No model of independence between edges of different H paths is used.

This transfers the genuine experiment while correcting its inferential reach. The previous [permutation overlap PGF](https://github.com/eliottcassidy2000/each-problem/commit/54d93d8735bc5bbaafe4fce7d3bff2c6f9f391f5) supplies another exact finite-moment route.