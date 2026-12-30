# S491 pressure peel: exact forest metrics and random component law

Source [S491](https://github.com/eliottcassidy2000/math/commit/ed04adae8ad9cd940547b21314ff1ebc7ae3c18e), actual pressure arcs and exponential antichain-width routines in lrc_pressure_dag_s491.py. Continuing [S490 pressure forest theorem](https://github.com/eliottcassidy2000/each-problem/commit/4fcfea35ceeaa9c9b72bdc292147a7b242b5e912), the source's slow metrics have closed forms and a nongeometric random control.

## Exact peel and width
Include all vertices, or restriction to nonisolates as some source outputs do. For any strict deletion-pressure forest oriented out from its roots, let h(v) be depth and z(v) the maximum descendant distance, and t(v) its subtree size including v. Source peel layer j consists exactly of vertices h(v)=j; sink peel layer j has z(v)=j. Longest directed chain in edges is max h(v). Reachability-poset width equals the number of leaves (including isolated vertices if retained): leaves are incomparable, and each antichain maps injectively to leaves by choosing a descendant leaf of each vertex (their subtrees are disjoint). No exponential antichain search is needed. The number of total orders respecting strict arcs is n!/∏_v t(v) for the retained n vertices. Induct on the rooted trees: root is first in its tree and child orderings interleave with multinomial coefficients; then interleave different trees. On a circle of distinct positions, components are paths, so each component has width 1 if its root is an end or singleton, width2 if its root is internal. These quantities are computable in O(n) time once the forest is known.

## Untied symmetric dissimilarities: component count equals mutual-nearest pairs
Assume all pair dissimilarities are distinct. The functional nearest-neighbor graph, directed i→nearest(i), has no directed cycles of length≥3, by strict decrease of edge lengths along a non-mutual nearest chain. Every component therefore has exactly one mutual-nearest pair. For an ordinary nearest edge not mutual, strict pressure has the reversed edge. For a mutual pair the two deletion margins differ (their second distances are distinct edges), so exactly one direction remains. Consequently the strict pressure graph has identical weak components to the nearest functional graph. Each pressure root is one member of the mutual nearest pair, namely the one with smaller deletion relief. Thus the component count is already readable from an undirected named pair bank. This is not true for arbitrary tied data without retaining the tie register.

## IID continuous symmetric edge control, exact first two moments
Take independent identically distributed continuous values on the binom(n,2) unordered edges. This is a comparison control, not a random Euclidean metric. Put X equal to the number of mutual-nearest pairs, equivalently pressure components. The probability a named pair is mutual is p=1/(2n−3), since its edge must be the minimum of the 2n−3 edges incident to either endpoint. Hence
    E X = binom(n,2)/(2n−3)
and expected strict arc count is n−E X.

For pairs sharing a vertex the mutual events are incompatible. For disjoint pairs, integrate their two independent uniform-transformed edge values x,y; each has 2n−8 independent external incident edges and the four cross edges must exceed max(x,y). Thus joint probability is
    2∫_0^1∫_0^y (1−x)^(2n−8)(1−y)^(2n−4) dx dy
    = 1/[(2n−3)(2n−5)]     (n≥4).
There are 3 binom(n,3) unordered shared-vertex edge pairs, and 3 binom(n,4) disjoint ones. Summing covariances gives
    Var X = 12 binom(n,4)/[(2n−3)^2(2n−5)].
This also holds at n=3, where X=1. In particular E X ∼ n/4, Var X ∼ n/16; by Chebyshev pressure component fraction converges to 1/4 and arc fraction to 3/4. A strict pressure DAG is therefore an automatic outcome, while its actual peel statistics retain information. One may compare arithmetic runner data with this control without incorrectly treating it as iid edges.

Archive lenses: [rooted carousel repair](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) uses exact named defect metrics; [random switchboard covariance](https://github.com/eliottcassidy2000/each-problem/commit/b3ab10ae42db7f1f12530755e0907744703b8e6e) also requires distinguishing disjoint edge sets from shared ones; [named circular threshold isolation](https://github.com/eliottcassidy2000/each-problem/commit/52c96b91a8f391a1739cda42c9de3b8a3cf5bb14) preserves the actual stationary mark independently of the forest. These exact graph laws do not prove LRC.
