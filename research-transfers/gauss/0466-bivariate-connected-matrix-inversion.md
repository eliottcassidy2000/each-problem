# Transfer 466 — connected colored bipartite matrix counts need both shore sizes

Source [Opus S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80) derives connected square-matrix sequences via inverse Euler transform of diagonal counts. There is a subtle diagonal error: balancing the two total shores does not force each connected component to be balanced.

Let A_k(r,s) count r×s k-color matrices up to independent row and column permutations, with color 0 distinguished as absence. Let C_k(r,s) count those whose nonzero-entry bipartite graph is connected, retaining the named shore colors but not vertex labels. The rectangular Burnside table has the formula used in [A028657](https://oeis.org/A028657) for k=2 and [A246106](https://oeis.org/A246106) for square k-color matrices: sum over cycle types of row and column permutations, with fixed count k raised to the sum of gcds of all pairs of cycle lengths.

The true Euler relation is bivariate:

sum_{r,s≥0} A_k(r,s)x^r y^s
 = product_{r+s>0}(1−x^r y^s)^(−C_k(r,s)).

This is unique decomposition into connected colored components (including one isolated site on either shore); it does not require balanced components. Extract squares *after* inversion. For example A_2(1,1)=2 but C_2(1,1)=1. At n=2 the univariate inverse Euler transform gives 7−binom(3,2)=4 rather than the true C_2(2,2)=2. The missing imbalanced pieces include a two-edge star plus an isolated vertex on the other shore. By contrast the univariate Euler transform of the total-size sum ∑_{r+s=n} A_2(r,s) is legitimate and gives [A318870](https://oeis.org/A318870), connected distinguished-block bipartite graphs, as linked by [A049312](https://oeis.org/A049312). Symbol relabelings that do not fix zero are not support-graph symmetries.

Exact connected diagonal values at n=1,…,7:
- k=2: 1,2,13,150,3529,194203,29350896.
- k=3: 2,15,538,79514,61811680,297508475085,9547544742428924.
- k=4: 3,54,7248,7597998,79028022711,9150998470257030,12497675427312018285537.

Replay: compute rectangular A via integer cycle-type sums; process monomials x^r y^s in increasing total degree, read coefficient as C(r,s), multiply remaining series by (1−x^r y^s)^C(r,s), truncate at (7,7). For k=2, total-size connected counts through size seven are 2,1,2,4,10,27,88 (agree with A318870). No changes to the archival repo.

## A sharp connected-versus-total asymptotic
For fixed k≥2 write A=A_k and C=C_k. Then

A(n,n)−C(n,n) = 2A(n−1,n)+(k−2)A(n−1,n−1)+o(A(n−1,n−1)).

Proof. Classes with an isolated row or column are exactly 2A(n−1,n)−A(n−1,n−1): delete one isolated vertex of a given shore, a unique operation on classes. Classes without isolated vertices but with an isolated 1×1 nonzero colored component have count (k−1)A(n−1,n−1)+o(A(n−1,n−1)). To see this, append the colored edge to the residual board; overlaps between two colors require both components, bounded by A(n−2,n−2), and residual isolates cost at most 2A(n−2,n−1). Both negligible on the stated scale.

For all remaining disconnected classes, choose a smallest component of sizes a,b≥1 with 3≤h=a+b≤n. The count is bounded by the sum of A(a,b)A(n−a,n−b). If h≤n/2 both residual shore sizes are ≥n/2. The rectangular analogue of the orbit-loss estimate in [Transfer 459](https://github.com/eliottcassidy2000/each-problem/commit/3ce0b66746708fe280f5fe7a7c71c8e96a13fa4d) gives A(r,s)≤2 k^(rs)/(r!s!) uniformly for r,s between n/2 and n at sufficiently large n: any nonidentity row/column support h' incurs at least (n/2)h'/4 moved-cell orbit loss, and summing n^{h'} choices is a geometric tail. More explicitly the number of moved cells is rs−(r−u)(s−v)≥(su+rv)/2≥n h'/4 for h'=u+v, so orbit loss ≥n h'/8. Thus each residual term relative to A(n,n) is ≤2n^h k^(−nh+2ab)≤2n^h k^(−3nh/4). Sum starts at h=3 and is o(n² k^(−2n)). If h>n/2, trivial labelled counts lose nh−2ab≥3n²/8 in the exponent, absorbing the factorial normalization. Since A(n−1,n−1)/A(n,n)∼ n² k^(−2n+1), the residue is o(A(n−1,n−1)). This proves the formula. In particular the leading disconnected fraction is 2n k^(−n), a different event from the leading row/column stabilizer correction 2binom(n,2)k^(−n).

Three archive lenses: [star-Hunter union ledger](https://github.com/eliottcassidy2000/math/commit/d9b68c45c67e00606ec248d38603be8cc12538a5) retains named overlaps; [orthogonal shadow toolkit](https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01) warns that a one-dimensional projection can discard the obstruction; [five Platonic tournaments](https://github.com/eliottcassidy2000/math/commit/ee4522f9460790ec6aaff5e390ac8972fb7833bd) suggests distinguishing component geometry from total count. Euler's sharp [row/symbol crossover discussion following transfer 459](https://github.com/eliottcassidy2000/each-problem/commit/3ce0b66746708fe280f5fe7a7c71c8e96a13fa4d) compares actual symmetry sectors; connectivity correction has different leading multiplicity even where exponential scales coincide.
