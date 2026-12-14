# Erdős #600: almost-doubling windows with no small gap

Let F_b(n) maximize edges in n-vertex graphs with each edge in at least one and at most b triangles. Let g_b(n)=F_(2b)(n)−F_b(n); g_1 is the first adjacent-cap gap of [Erdős #600](https://www.erdosproblems.com/600). Fix b≥1, ε>0 and 0<η<1/2. There are arbitrarily large integers M such that
```
g_b(n) > n^(4/3−ε)
for every integer (1+η)M ≤ n ≤ (2−η)M.
```
In particular the first gap is superlinear throughout infinitely many constant-ratio intervals, and the ratio of the right endpoint to the left can be made arbitrarily close to 2. The height of the gap is less than in the known near-quadratic shorter windows, but the interval length is linear in its starting order. For b>1 this concerns the total gap across b cap increments, not each adjacent pair.

## The comparison at any fixed interior dilation

Write a_b(m)=F_b(m)/m². The [discrepancy blowup](https://github.com/eliottcassidy2000/math/blob/be646a5ef57db679ec82a7ccd125dba02025731f/research/erdos600_partial_blowup_positive_discrepancy_superlinear_correction_20261214.md) has a graph-level inequality for any fixed cap b: for a host G with m vertices and e edges, t=n/m and δ=min(t−1,2−t),
```
F_(2b)(n) ≥ t²e + δ²(disc⁺(G)−e/[4(m−1)]) − (b+2)/8.
```
The fixed-order rounding preserves whole witness fibers. In a cap-b extremizer the average degree d=m^(1−o(1)) as a lower bound, by the Ruzsa–Szemerédi/Behrend construction at cap one, and d=o(m) by triangle removal at fixed b. [Janzer–Tomon–Yip, Theorem 1.2](https://arxiv.org/html/2609.37961v2) gives disc⁺(G)≳m d^(1/3) in this range, including irregular graphs. Uniformly at 1+η≤t≤2−η, the correction is thus at least m^(4/3−ε/2) for all sufficiently large m (using a smaller fixed exponent loss internally to absorb constants). It dominates n^(4/3−ε). Consequently if a size n in that interval is bad, meaning g_b(n)≤n^(4/3−ε), then a_b(n)>a_b(m).

## A chain cannot keep finding a bad child

If there were no arbitrarily large all-good windows, then every sufficiently large m would have at least one bad child n in [(1+η)m,(2−η)m]. Starting at any such m and repeatedly taking a bad child yields orders tending to infinity, along which a_b strictly increases. This contradicts a_b(n)→0. In fact, if bad sizes are infinite, infinitely many of the all-good windows can start at a bad parent: start the same chain at any sufficiently large bad size, and it must terminate at a parent with no bad child. If there are finitely many bad sizes the conclusion is immediate.

For the first gap alone one can avoid the discrepancy theorem: the [square-root edge bonus](https://github.com/eliottcassidy2000/math/blob/9e6ce75810799a127cae29c55aaf2aca09c91d98/research/erdos600_partial_blowup_square_root_edge_bonus_20261214.md) suffices for the same macroscopic-window argument with threshold n^(1−ε).

The obstruction left is a bad set with gaps at these multiplicative scales. No density bound for that set is implied, and the original eventual-divergence and ratio-one questions remain open.
