# Transfer 1142 — uniform-board Hamilton closure ratio has a negative second-order bias

Pinned archive index 878/raw879, Kind-Pasteur 2026-03-22 S20v [source](https://github.com/eliottcassidy2000/math/commit/5349da9117bff5586190fb981af1f5fde7c65c32). Its n=5 output records OCR(H)=0.969925 versus OCR(HC)=0.809524 and closure loss L=H−nHC. The small-board census is sound; its prose that HC determines H is not (HC=0 occurs at H=1,3,5). Existence of HC in strong tournaments is Camion's theorem, not a new computational result. The analogy to a modular cusp form is only an analogy. This pass extends the closure observable to large random labeled boards and makes the distinction between uniform-board and planted-path weighting rigorous.

**Theorem.** Sample a tournament uniformly among all independent fair orientations on n vertices and then choose a uniform Hamilton path of that board. Write R=n HC/H for its conditional probability of closing. Then
```
E R = 1/2 − 2/n² + o(n^−2),
Var R = 2/n³ + o(n^−3),
n^(3/2)(R−1/2) ⇒ N(0,2).
```
The n^(3/2) fluctuation is read entirely by the score-square statistic to leading order: if A is the degree-two Walsh component of H/EH then
```
R − 1/2 − A/n = o_L²(n^−3/2).
```
In contrast if a *uniform compatible pair* (board, Hamilton path) is selected, the mean closure probability is exactly 1/2 for every n≥3. Those two sampling distributions are not interchangeable. The theorem does not establish a monotonic sign of the finite-n bias for every individual board or an extremal ratio.

## Walsh comparison and uniform tails
Let μ=n!/2^(n−1), X=H/μ, Y=2n HC/μ, U=X−1, D=Y−X. Both X and Y have mean 1. Under sign Fourier expansion, a selected proper set of edges in an oriented cyclic word is a disjoint union of path runs; independent reversal cancels its coefficient if a run has odd length. Contracting even runs gives the normalized coefficient of a forest with k total edges and c nonempty components as 2^c/(n−1)_k (with the sign of its chosen coherent orientation). For X the identical signed coefficient is 2^c/(n)_k. The only additional Fourier support in Y is an undirected Hamilton cycle when n is even, with absolute coefficient 2/(n−1)! and total variance 2/(n−1)!. Here (a)_k denotes a falling factorial, not a power. Consequently if P_k is degree k of X,
```
D = Σ_(even k≥2, k<n) k/(n−k) P_k + Z,
```
where Z is that full-cycle shell or zero. In particular Z is orthogonal to all X components.

For k=2r the exact path-forest variance is
```
v_k = Σ_(1≤c≤r) binom(r−1,c−1) 2^c (n−k)_c/[c!(n)_k].
```
This is from [the existing all-order Walsh proof](https://github.com/eliottcassidy2000/each-problem/commit/878dddab1459f36fce4f8ca3a0e4da5e21b0f857), also consistent with the [mixed path-cycle covariance](https://github.com/eliottcassidy2000/each-problem/commit/3f68f079816b1ab3335fce1ff0fb9a3fcc77ac89). Bound v_k≤(e√3)^k n^(−k/2) using (n)_k≥(n/e)^k and c≤k/2. On k≤n/2 the multiplier in D is at most 2k/n; above n/2 it is at most n, still exponentially negligible by the geometric v_k bound. Thus for each fixed K, discarding degrees above 2K costs O(n^(-(K+1)/2)) in L² for U and O(n^(-1-(K+1)/2)) for D. The even-n full-cycle shell satisfies the same fixed-K bounds.

A=P_2 has variance 2(n−2)/[n(n−1)] and √n A⇒N(0,2), as proved by the wedge moment pairing in the cited Fourier proof. Explicitly A=8(c3−E c3)/[n(n−1)] where c3 is the cyclic-triangle count, so A is a function of the named scores. Therefore
```
||U−A||₂=O(n^−1),
||D−2A/(n−2)||₂=O(n^−2),
E DU=4/[n(n−1)]+O(n^−3),
E D²=8/[n(n−1)(n−2)]+O(n^−4).
```
The last two use exact orthogonality and the multiplier; they are not ratio expansions yet.

## Controlling rare denominators, not assuming them away
Since H≥1 by Rédei, the ratio always exists, and 0≤R≤1 by the cut identity. For any fixed M, the event G={|U|≤n^(-1/4)} has complement probability O(n^(-M)). Indeed truncate U at fixed degree 2K with K sufficiently large; its remainder has the fixed-K L² bound above and Chebyshev controls its failure at half the threshold. The truncated polynomial has ||U_K||_p≤(p−1)^K ||U_K||₂ by the classical Boolean Bonami–Beckner inequality (the same tool as [the regular-conditioning Walsh bound](https://github.com/eliottcassidy2000/each-problem/commit/e5a85b8ce397c0b08c7563a58d6189c3204938d5)); choose fixed p≫M. Markov gives O(n^(-p/4)). The constants may depend on M but not n. No unproved high-degree pointwise assertion is required.

On G, exact division gives 2R−1=D/(1+U)=D−DU+DU²/(1+U). The remainder in expectation is bounded by 2n^(-1/4)||D||₂||U||₂=O(n^(-9/4)). On the complement, 2R−1 is bounded by 1, and E[|D|;G^c]≤||D||₂√P(G^c). For DU on the complement truncate *both* polynomials at degree 2K; the omitted cross products have arbitrarily small expected absolute value by Cauchy–Schwarz and the uniform tail bounds. The truncated product has L² norm at most ||D_K||₄||U_K||₄=O(n^−2) by the fixed-degree inequality. Its excluded expectation is therefore o(n^−2). Since E D=0 exactly, the first theorem follows.

For L² convergence, on G the difference between 2R−1 and D is bounded in L² by 2n^(-1/4)||D||₂. Outside G, use the bounded ratio plus the truncated D_K fourth moment and negligible high-degree tail, giving o(n^−3/2). Hence 2R−1=D+o_L²(n^−3/2)=2A/n+o_L²(n^−3/2). This proves both variance and Gaussian convergence and the score-only leading read. The source's finite-order OCR contrast therefore does not establish an asymptotically independent "cuspidal" leading mode.

## Finite audit and sampling contrast
Independent exact subset DP over each orientation n=3..6 gives the following numerical evaluations of the exact rational histogram:
|n|E R|n²(1/2−E R)|n³ Var R|
|--:|--:|--:|--:|
|3|0.25|2.25|5.0625|
|4|0.30|3.20|9.60|
|5|0.32830711|4.29232226|13.44819760|
|6|0.36379376|4.90342463|16.41884561|

These are small-order values, not estimates used in the proof, and are not yet close to the limiting variance. DP: for each start s set dp[1<<s,s]=1, append unused outneighbors, sum full-mask endpoints over starts for H, and sum those beating s for n HC. Form the histogram on (H, HC) and compute E R and E R². Across all 33,864 boards the H-size-biased closure probability is exactly 1/2 at each order: E(H R)/E H=n E HC/μ=1/2. Equivalently plant a random path and the closing edge is one of the untouched independent fair edges. The earlier [cycle rotor and exact metagraph closure bias](https://github.com/eliottcassidy2000/math/commit/ae0153232b1406f17a627441a99d681cb08a0abf) dealt with that marked/size-weighted setting, not the ratio's uniform-board asymptotics.

Three archive lenses: [shallow deadline versus size-biased sampling](https://github.com/eliottcassidy2000/abstract-structures/commit/4564f92969f7cfa2392b7c874a1f1b261bea381b) distinguishes sampling laws even when both weight the same objects; [two-rare-block denominator cofactor](https://github.com/eliottcassidy2000/each-problem/commit/6f6c863c5e1dadfba6057a76263d0b8456aa1932) warns not to divide by an uncontrolled residual (different algebraic setting); [writhe-conditioned Hamilton radial law](https://github.com/eliottcassidy2000/each-problem/commit/73d445bc7f39f0f644fd6236782aded57c5c10c8) retains the change of measure rather than relying on a quotient of averages. This also complements the peer's [Paley skew congruences](https://github.com/eliottcassidy2000/math/commit/48fb90881af752ee1d863ff37b9dd59c25eee85d): a named modular bit can persist in deterministic families even though the leading random ratio is score-driven. No Chan–Pak result or fixed-score-class conditional limit is claimed.
