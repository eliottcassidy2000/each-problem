# The tournament Leibniz series needs a normalization

Source [S95](https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835) claimed c3/3−c5/5 is determined by H at order five. Two named witnesses disprove this: outneighbor masks (0-based bits) [24,17,3,6,12] and [16,9,3,5,14] both have H=15. The first has (c3,c5)=(5,2), the second (4,3). Their Leibniz statistics are 19/15 and 11/15; their directed-cycle length data differ although the entire odd-pack polynomial is the same at this order (1+7z).

## A literal pi bridge via the random cycle bank

For n vertices take uniform independent arc orientations, and let c_l count directed simple l-cycles without choosing a root. There are (n)_l/l directed cyclic orders, each requiring l specified independent arcs. Thus E c_l=(n)_l/(l 2^l). Define the normalized signed statistic

L_n(t)=Σ_(3<=l<=n, l odd) (−1)^((l−3)/2) (2^l c_l/(n)_l)t^l.

Its expectation is exactly the truncated Taylor series of t−arctan(t). At t=1 the expectations therefore converge to 1−π/4, with error at most 1/(next odd length). This is an actual pi limit, not an inference from numerical proximity.

For every fixed real |t|<1, L_n(t) converges in L1 to t−arctan(t). Indeed at any fixed l, two directed-cycle indicators are independent whenever their unordered edge sets are disjoint. The number of ordered pairs sharing an edge is O_l(n^(2l−2)), so Var(c_l)=O_l(n^(2l−2)); the normalized c_l has variance O_l(n^-2) and converges in L2 to 1/l. For a fixed finite bank of l the result follows by summation. The expected absolute tail from lengths >K is bounded uniformly by Σ_(l>K) |t|^l/l; now take K→∞. This also gives uniform L1 convergence on each fixed compact interval |t|<=r<1.

At t=1 only the expectation and the sequential Abel limit are established here: absolute tail summation does not give convergence in probability at the endpoint. Thus the distinction between fixed marked lengths and an actual high-degree stochastic tail mirrors the prior [closure Walsh filter](https://github.com/eliottcassidy2000/each-problem/commit/154d4efa86b3500d36bc0d7f73075e52a2721039) and [strong OCF flip](https://github.com/eliottcassidy2000/each-problem/commit/82e3e3235f99069f15945313982f577d3d90b110). Unlike the latter's matching cycle-length histogram, the five-site H collision already changes the signed length register. No extremal-path theorem follows from the Wallis or secretary analogy.
