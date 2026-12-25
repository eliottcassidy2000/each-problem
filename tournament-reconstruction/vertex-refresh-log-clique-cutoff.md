# Repeated deletion–extension: exact survivor reduction and Gaussian cutoff

Consider the n-vertex chain that deletes a uniform vertex and adds one back with independent fair orientations of its n−1 incident edges. Equivalently, refresh the star of a uniform named vertex, then pass to the unlabeled class. The stationary class law is induced by the uniform labeled law (not uniform on classes). The [parent–child Walsh ladder](https://github.com/eliottcassidy2000/each-problem/commit/1475bee02bb73d256ce6366da1e8fec974e0fb1d) gives the one-pass action on each support; it does not require guessing a missing orientation.

## A common exact kernel, and quantitative retention

Condition on which vertices were picked, and let S be the intersection of the retained vertex sets across all the passes. The only original edges left are exactly the induced block on S. All other edges are independent fair bits: assign each edge its most recent refresh, and condition on the choice sequence, which is independent of all refresh bits. After forgetting labels, the experiment is exactly: draw K=|S|, draw a uniform K-subset of the founder, take that induced card, and apply the same independent fair extension kernel from K to n. Given K, the surviving subset is uniform by symmetry. This works also for varying independently sampled retained sizes m_i at fixed ambient n. The marked support-v eigenvalue is the exact product of (m_i)_v/(n)_v; equivalently E[(K)_v]/(n)_v. In the one-vertex chain it is (1−v/n)^t. For v=o(n) with tv/n→s, the factor tends to exp(−s) even for v→∞. This is survival of a non-low-support part of the signal, not exact inversion of a lossy child.

There is also a sharp full-law transition, very different from the time window of the [single-arc flip chain](https://github.com/eliottcassidy2000/each-problem/commit/0c414e9408b0ee051275a0fb12792c9faba4cbc9).

## Worst-case total variation profile

Let L=log₂ n, b=2L, and set t to the integer part of
```
n log(n/b) + c n/sqrt(b)
```
where log without subscript is natural and c is fixed. The maximum over all founders of the total variation distance of the unlabeled law from stationarity tends to **Φ(−c)**, where Φ is the standard normal cdf. The transitive founder attains the limit.

### Uniform upper bound for planting k retained sites

After a uniform relabeling to lift the law to labeled boards, condition on K=k. The law is a mixture of prescribed tournaments on a uniformly placed k-subset, with every other edge fair. The prescribed pattern can depend on the retained card and its relabeling. The likelihood of one fixed prescription relative to stationarity is 2^binom(k,2) times its consistency indicator. Two independent prescriptions on overlapping sets of size J contribute either zero if contradictory or 2^binom(J,2) to the likelihood second moment. Hence the conditional chi-square distance is at most E 2^binom(J,2)−1, independently of the founder. For two uniform independent k-subsets,
```
Pr(J=j) <= binom(k,j) (k)_j/(n)_j <= (k²/(n−k))^j/j! .
```
For j≤k, binom(j,2)≤j(k−1)/2. For k≤b−10 log₂ L, the chi-square bound is therefore at most
```
exp[(k²/(n−k))2^((k−1)/2)] − 1 = O(L^−3).
```
The TV bound tends uniformly to zero on this range, by Cauchy–Schwarz. (For k=0,1 the law is already stationary.) Uniform relabeling is the canonical uniform lift of a distribution on classes and preserves its TV distance from the correspondingly lifted stationary law.

### Matching lower bound from one founder

From a transitive founder the surviving block is transitive. Under stationarity, the expected number of transitive k-subsets is (n)_k 2^−binom(k,2), since there are k! transitive labelings on each k-set. At k=ceil(b+3) this goes to zero. Therefore the event of containing such a transitive set gives TV at least Pr(K≥ceil(b+3))−o(1). Larger surviving blocks also contain a witness of exactly that size.

### The clock law

Run a rate-one Poisson clock of refreshes; the choices split into n independent rate-1/n clocks, so K is exactly Bin(n,exp(−t/n)). The mean at the prescribed time is b−c sqrt(b)+O(1), the variance is asymptotic to b. The binomial CLT gives Pr(K≥b+o(sqrt(b)))→Φ(−c) for either of the thresholds needed above. For deterministic step count, sandwich K using Poisson means t±sqrt(n) log n. With high probability the Poisson counts bracket the deterministic count (Chebyshev), and more refreshes can only reduce K. The mean shifts are o(sqrt(b)), so the same limit holds. Mixture convexity for the uniform upper bound and the transitive witness for the lower bound now match.

This proof only treats independent fair star refresh in the unlabeled chain. It does not give the same profile for labeled boards, arbitrary nonuniform refill, or one-edge flips.

Archive comparisons: [score compression first losing class](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266) is a finite loss-of-observer example, whereas here an entire growing surviving card can carry signal; [the measured finite-horn wall](https://github.com/eliottcassidy2000/math/commit/6d1f8d33c8da853abacd10f68801f95e301cd1d2) separates a counting barrier from a proof and suggests summing exact overlap types; [the insertion bridge term](https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b2e4b4741fe) reminds us that extension dynamics depend on the new cross-arcs, which here are explicitly independent.
