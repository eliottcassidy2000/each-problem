# Uniform square-root bottlenecks in the one-direction clock-mixture cancellation

2026-12-24. The [pinned Plasma construction](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/clock_mixtures.tex#L965-L1135) uses shifts by one vector w, with bounded change in the real period and O(t) change in the integer cost coordinates at root height t. It takes a cancellation cutoff Y=t^(1/2+o(1)). [Heraclitus's repricing](https://github.com/eliottcassidy2000/each-problem/commit/56b7826111fcd70a61e67fd29d9b6b9b0c9ed42e) keeps this cutoff and improves the secondary logarithm. Here is an obstruction to improving the leading coefficient by enlarging the **one-direction width uniformly**, even when the direction is chosen adaptively at each t.

For any irrational tau let
```
B_tau(t) = sup_(q>=1 integer) min(t/q, 1/||q tau||).
```
Up to absolute constants, this bounds the number of shifts in one full consecutive progression j w with bounded spread in h(w)=w_1+tau w_2 and O(t) coordinate spread: its width N has N|w_2|=O(t) and N|h(w)|=O(1). If w_2=0 a nonzero integer w_1 allows only bounded width. Arbitrary centering of the j interval makes no difference. The bound applies to the source's underlying uniform interval before primitive thinning; it is not a bound on the union of several directions.

**Exact scale.** Uniformly for t>=2, B_tau(t) >= c sqrt(t) by Dirichlet's pigeonhole argument with Q=floor(sqrt(t)). For every irrational tau there are arbitrarily large t with B_tau(t) <= 2 sqrt(t). In fact let q_j be the successive strict records for ||q tau||, put d_j=||q_j tau|| and choose t=q_(j+1)^2. If p_i is the nearest integer to tau q_i, two successive record approximants are not proportional (a larger denominator proportional to the earlier pair would have a larger error). Their nonzero integer determinant gives
```
1 <= |p_j q_(j+1)-p_(j+1) q_j|
  <= d_j q_(j+1)+d_(j+1) q_j < 2 d_j q_(j+1).
```
For q<q_(j+1), the record property now gives 1/||q tau|| <=1/d_j <2 q_(j+1). For q>=q_(j+1), t/q <=q_(j+1). This proves the infinite bottleneck claim without a Diophantine hypothesis on log 3/log 2. The upper bound remains O(sqrt(t)) on any fixed multiplicative neighborhood of these t. In contrast, at t=q_j/d_j the single record direction provides B_tau(t)>=1/d_j, so favorable exceptional heights are not ruled out.

**Relevance to the leading moment coefficient.** Suppose the same three absolute harmonic costs are retained and the only contemplated improvement is a larger cancellation cutoff Y based on a wider one-direction j interval at every sufficiently large t. The existing envelope at ln Y/A≈1/2, A=ln t, uses the multiplier A^{-2 delta ln(3/2)} to pay three powers of A. The present obstruction means that choosing a better direction alone cannot uniformly replace 1/2 by any larger exponent in that argument. It does not prove 3/(2 ln(3/2)) optimal for cancellation: several directions, a construction that keeps its remainder away from bottleneck heights, or signed cancellation beyond the current tail cutoff are not covered. A finite alias lower bound does not by itself address any of those missing infinite steps.
