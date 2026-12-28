# Transfer 1150 — true odd-cycle susceptibility at fugacity two: bias, score mode, and CLT

Pinned source index886/raw887, Opus March22 S156 [source](https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab), independence_poly_deep_s156.py/out. The known bug is the break after the first cycle per support, conflating distinct actual cycles. Consequently an alleged collision in which a true I(Ω,x) polynomial gives different H is impossible under OCF H=I(Ω,2); it is a counting error. Real-rootedness is not universal (see [the sharp nine-site onset](https://github.com/eliottcassidy2000/each-problem/commit/cfeb8c32ff2bc1b56c4560528970352b2675bc22)). The archive's comparison of "fragility" via susceptibility is not proved by a finite graph. Here we obtain the actual uniform-board response at fugacity two, distinguishing ratio from normalized derivative.

Let Z_T(t)=I_T(2t)=Σ_P (2t)^|P| over actual disjoint directed odd-cycle packs, μ_n(t)=E Z_T(t), L_t=Z_T(t)/μ_n(t), X=L_1=H/EH. At t=1 put
```
S_T=Z'_T(1)/Z_T(1)=E[|P| | T,fugacity 2],
b_n=μ'_n(1)/μ_n(1), D=L'_1.
```
Thus S_T is the usual logarithmic susceptibility/mean occupation count (not the second logarithmic derivative). Exact b_n for n≥2 is
```
b_n=−2+2Harmonic_n−Harmonic_floor(n/2)−1[n odd]/n.
```
Here Harmonic denotes the ordinary harmonic numbers, not Hamilton paths. This is the mean pack count under the **packing-size-biased** distribution on boards, not under a uniform board. Our result for the uniform labeled board is
```
E S_T = b_n − 4/n³ + o(n^−3),
Var S_T = 16/n⁵ + o(n^−5),
n^(5/2)(S_T−b_n) ⇒ N(0,16).
```
Moreover with independent standard normals G₂,G₄, jointly
```
(√n(X−1), n^(5/2)(S_T−b_n)) ⇒ (√2 G₂, 2√2(G₂−G₄)).
```
The leading correlation tends to 1/√2, not a deterministic monotonic relationship. After removing the named score wedge from the susceptibility, its remaining first fluctuation is a four-edge-path Gaussian independent of the leading Hamilton mode. This is an unconditioned random-board statement, not a Fisher metric in a different measure or a fixed-score conditional CLT.

## Exact differentiated Walsh contraction
Use the [all-fugacity identity](https://github.com/eliottcassidy2000/each-problem/commit/54f9db2f29bc0665626b1a4396effcb05215a1ea) and [two-fugacity variance theorem](https://github.com/eliottcassidy2000/each-problem/commit/9d95bdb5a7ceeb5144286b16dc00fee382dac786). For an even-path forest F of r edges in c nonempty components, set a_j(t)=2^j μ_j(t)/j!. If σ is its coherent orientation sign then
```
hat L_t(F)=σ 2^c/(n)_r · Q_(r,c)(t),
Q=Σ_(j=0..c) binom(c,j)(2(t−1))^j/(n−r)_j · a_(n−r−j)(t)/a_n(t).
```
Here (a)_k is falling factorial. All other nonempty supports vanish identically. At t=1, a_j(1)=2 for j≥1, a_0=1. Differentiate the exact expression rather than assuming a t>1 asymptotic remains uniform at t=1:
```
Q'(1)= b_(n−r)−b_n + [2c/(n−r)] · a_(n−r−1)(1)/a_(n−r)(1).
```
The annealed EGF is Σ a_j(t)z^j=exp(2(1−t)z)((1+z)/(1−z))^t. Differentiating at1 multiplies (1+z)/(1−z) by −2z+log((1+z)/(1−z)). Thus b_1=0, and for n≥2 the stated harmonic formula follows by coefficient extraction. In particular the second endpoint at z=−1 has not been dropped at the derivative. For r=2,c=1 and n≥4,
```
Q'_(2,1)(1)= 2/[(n−1)(n−2)] if n even;
              2/[n(n−2)] if n odd.
```
For a single four-edge path Q'_(4,1)(1)=−2/n+O(n^-2). More generally fixed r,c gives (2c−r)/n+O(n^-2); pure wedge families (r=2c) cancel the first term. Denote by A=P₂ the normalized Hamilton wedge projection, and by W_r the signed sum over all undirected simple r-edge paths for even r. The exact leading derivative is then
```
D= (4/n⁴) W₂ − (4/n⁵) W₄ + o_L²(n^−5/2),
E[D(X−1)] = 4/n³+O(n^−4).
```
Indeed N_(r,c)=(n)_(r+c) binom(r/2−1,c−1)/(2^c c!); orthogonality yields eight units of scaled variance from each of (2,1),(4,1). For every other fixed shell, exponent for its square norm is at least 6, using r−c+4 for pure wedges, r−c+2 otherwise. The covariance leading term is the exact Q'_(2,1) times Var A=2(n−2)/(n(n−1)); pure double wedges and four-path terms contribute O(n^-4).

### Uniform tail, including rare small denominator
For all marks, |Q'(1)|=O(log(2n)) by the exact harmonic formula, since c≤n−r and the exceptional a_0/a_1=1/2 only reduces the second term. The existing uniform Fourier mass bound from [transfer 1142](https://github.com/eliottcassidy2000/each-problem/commit/21a8d2f36e4f62eea2db90b2cca6cffd8e29d2d5) gives degree r square energy at most (e√3)^r n^-r/2 for X. Consequently D's tail above any fixed degree 2K is O(log² n · n^−K−1) in squared norm. Summing r≥12 makes o(n^-5), and arbitrary fixed K provides arbitrarily high inverse-polynomial L² tails.

The exact ratio is S_T−b_n=D/X. Since Rédei H≥1 and S_T≤floor(n/3), the latter ratio is bounded in absolute value by n+O(log n) on every board. The event |X−1|>n^−1/4 has probability O(n^-M) for any fixed M as proved in transfer1142 by fixed-degree truncation and Boolean hypercontractivity. On the complementary event, D/X=D−D(X−1)+D(X−1)²/X. The expected remainder is at most 2n^-1/4||D||₂||X−1||₂=o(n^-3). Excluded contributions to D and the ratio are negligible by the square bound and bounded ratio. For D(X−1), truncate both at fixed large degree, bound cross terms in L¹ using their arbitrarily small L² tails, and use fourth moments of the truncated polynomials to exclude the rare event. Thus E(S_T−b_n)=−E[D(X−1)]+o(n^-3). For the variance and distribution, ||D/X−D||₂=o(n^-5/2) by the same rare event and the approximation on its complement. The ordinary likelihood derivative alone would not justify these ratio statements.

## Joint Gaussian proof
W_r has exactly (n)_(r+1)/2 disjoint orthogonal Walsh monomials, each squared sign1. Hence W₂/n^1.5 and W₄/n^2.5 each have limiting variance1/2. In any fixed mixed moment, group factors that share an actual arc. A nonzero connected cluster must repeat every distinct arc at least twice, so its union of ordinary sites has at most total marked-edge count/2+1 vertices. The normalization exponent for a cluster of j factors is total marked-edge count/2+j/2. Thus j>2 is suppressed by a power of n, singleton factors have zero expectation, and a surviving pair must have the same two-edge or four-edge support (mixed types cannot). Paired clusters sharing arcs have smaller label count, so the leading joint moments are precisely independent Gaussian pairings. This establishes joint normal convergence. Since X−1=(2/(n)_2)W₂+O_L²(n^-1), inserting the derivative coefficients yields the displayed joint limit and asymptotic correlation.

Small exact tests: at n=3,4,5 cycle packs have at most one cycle, so S_T=(H−1)/H. Independent Hamilton DP on all boards at these orders gives uniform means 1/6,7/15,0.7469988345 and b_n=1/3,2/3,13/15, respectively. At n3 the top wedge uses n−r=1 and must retain the a_0/a_1 exception; computed D variance 4/27 agrees with the exact derivative. These small numbers are checks, not used in the limit.

Three archive lenses: [complex-plane susceptibility and Wick rotation](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c) motivates comparing the genuine logarithmic derivative; [odd hard-core separated peaks](https://github.com/eliottcassidy2000/math/commit/46fc62909aa3de7229ae18e9116c0818e3ee8fa7) reminds that local response is not global ordering; [detuned Dirichlet quadratic susceptibility](https://github.com/eliottcassidy2000/math/commit/ed8c3a6dd1efeb29c85ba72e6ba5668894602b2b) separates a single parameter derivative from the limiting mode. The peer's all-fugacity Walsh contraction and the prior uniform closure-ratio theorem are used at the actual likelihood and rare-ratio steps, not as mere analogies. No extremal theorem or positive-fugacity zero limit inferred.
