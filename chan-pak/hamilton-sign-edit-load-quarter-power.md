# The Hamilton sign certificate reaches edit load n^(1/4)/log² n

The [bounded-load proof](https://github.com/eliottcassidy2000/each-problem/commit/05e24e4bd5eea3dbfee04a169c06c17ffe1fc889) and [independent peer proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798209680120849) initially used D≤n^(1/12). The exact pin count improves this to D≤n^(1/4)/(log n)^2 with the same high-probability conclusion, simultaneously for every such edit graph and every non-tied marked edge.

In degree 2r, let b be the number of edited slots and t the number of their unrooted runs. The earlier pin count gives n^t D^b choices and pins b+t nonroot vertices. Keep the full square-root saving rather than dropping part of it. The ratio to the unpinned random bound is at most
```
D^b n^((t−b)/2) = D^t (D/sqrt n)^(b−t) <= D^t.
```
Pick one edge from each of the t unrooted runs. They are vertex-disjoint and avoid both roots, so together with the marked edge they form a matching in the original supporting forest. Every component is a path of even edge length, and a 2a-edge path has matching number a. Therefore t+1≤r and the penalty is at most D^(r−1), not D^(2r−1).

The whole low range 3≤r≤√n has the earlier matching majorants multiplied by D^(r−1). Their ratios are O(D log n/n^(1/4))=o(1); the first is O(D² n^(-5/2)(log n)^3)=O(n^−2/log n), so the sum is still o(n^−2). High-shell failure exp(−c n^(5/4)) beats the edit-mask count exp(O(nD log n))=exp(O(n^(5/4)/log n)). The shared quartic calculation in the earlier proof has bound O_A((1+D)n^(3/2) polylog n + D² n polylog n)=o(n²) before its degree-four normalization, and the free wedge multiplier stays 1+o(1). The linear-in-D stochastic term is essential here; a coarser bound O(n^(3/2)D²) would not by itself suffice in the presence of unspecified logarithmic factors. Thus the minimum nonzero integral score signal controls the actual full flip.

This allows O(n^(1/4)/log² n) matching sweeps under arbitrary adaptive choices (assuming cumulative maximum edit support stays within the stated limit). It does not reach unrestricted long balancing or establish the signs at ties.
