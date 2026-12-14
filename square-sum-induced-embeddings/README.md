# Induced square-sum embeddings

The host has vertices 1,...,N and an edge exactly when two distinct labels sum to an integer square. This is not the graph-labeling convention that adds two squares.

The universal one-subdivision height has the optimal quadratic exponent by counting the vertices of subdivided complete graphs. A [general quadratic construction](https://github.com/eliottcassidy2000/math/commit/d8ec75a306c3d339c32b564fc8e6c983dd893834) gives leading constant at most 64; [bipartite originals](https://github.com/eliottcassidy2000/math/blob/d616add5c2390ae3100868bd484fe92df40547a7/research/square_sum_bipartite_subdivision_parity_scale_20261214.md) have leading constant at most 12+8√2, or 16 for equal shores. These are upper constants, not optima. Neither proof embeds the unsubdivided original graph.

The [near-quadratic forest argument](https://github.com/eliottcassidy2000/math/blob/ad88fbf125ad89613c6b19196929c26c0925d26c/05-knowledge/results/induced_square_forests_subdivisions_20261019/INDUCED_SQUARE_FORESTS.md) leaves a separate question: can every n-vertex forest be embedded **without subdivision** below Cn² for a universal constant C? Its greedy degree/codegree proof has a subpower loss. Next test: find a quadratic-scale reservoir where the occupied vertices have small aggregate common-neighbor load, rather than assume pointwise bounded codegree in the full interval.

## Subdivided stars

[Free center](https://github.com/eliottcassidy2000/math/blob/df1ce84961d2e01b9056bb59086d180a323cc1d3/research/square_sum_subdivided_star_free_center_sharp_constant_one_20261214.md): the exact leading height is r². Nonsquare CRT classes remove port conflicts by averaging the center, and a prime-multiple rough gap gives private leaves. [Center fixed at 2](https://github.com/eliottcassidy2000/math/blob/ea90b44964f5357d20b2ae6ea984e641c7689211/research/square_sum_center_two_subdivided_star_sharp_16_over_9_erdos_20261214.md): the exact leading coefficient is 16/9. These resolve the star cases only, not arbitrary forests.

[Quantitative free-center bound](https://github.com/eliottcassidy2000/math/blob/ede3552dee031872dc2fc7b476040bb35318d8f6/research/square_sum_free_center_star_loglog_rate_20261214.md): r²+2r−2 ≤ H(r) ≤ r²+O(r²/(log log r)^(1/3)), by balancing the smallest allowed roots against the nonsquare center average and using the physical moving-window gap sieve.

[Shared interval for many stars](https://github.com/eliottcassidy2000/math/blob/4d70cbba93b902b6b839102adc74f2e026b38ec8/research/square_sum_shared_interval_many_subdivided_stars_20261214.md): disjoint induced subdivided stars with at most r arms each can reuse root indices with distinct labels. For k=o(log log r), a binary local difference-of-squares count controls cross contacts and gives height r²+O(r²(k/log log r)^(1/3)). This treats disjoint components, not additional connecting edges.
