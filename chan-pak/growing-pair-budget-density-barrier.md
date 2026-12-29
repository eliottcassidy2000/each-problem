# Positive pair budgets below the square-root-log scale cannot cover densely

In the [bounded-core theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa), let R(X,K) count distinct Hamilton-path counts at most X with 1≤α₂≤K. The constants in the fixed-budget estimate can be made uniform:
     
    R(X,K) ≤ (6K+1)·2^binom(6K,2) · c_K! · (2+floor(log₂ X))^(c_K−1),
    c_K=floor((1+sqrt(1+8K))/2).
     
Here K≥1 and X≥1. The exponent and factorial can both be rounded up by using c_K even if a particular core has fewer clusters.

For each admissible board choose its canonical incident core of at most 6K vertices and label those vertices in any order. The number of possible labeled core matrices is bounded by summing 2^binom(u,2) for 0≤u≤6K. The incident triangles and their intersection clusters are intrinsic to this core: all incident cycles and partners survive restriction, and restriction cannot create any new pair. Thus there is no extra choice of cluster partitions. Choose a permutation of its at most c_K clusters recording the order in which the spectators switch from dominating to dominated. Simultaneous switches can be serialised by inserting zero-size intervals. Remove source and sink rims. At most c_K−1 interval sizes remain; any interval with no cycle participation can be deleted, and every contributing interval has size at most 1+floor(log₂ X) by the odd-subset inflation bound. Each described board determines at most one H, so overcounting by all tuples gives the bound without any dependence on unlabeled enumeration or the finite cap filter.

Consequently, for fixed δ>0 and K≤(1−δ) sqrt((log₂ X)/18), we have R(X,K)≤X^((1−δ)^2+o(1)). More generally if K~c sqrt(log₂ X) the exponent is at most 18c²+o(1), since log₂(c_K!)=O(sqrt K log(K+1)) and the interval term is O(sqrt K log log X). Thus positive-density coverage from positive pair budgets requires K at least (1−o(1))sqrt((log₂ X)/18) along any sequence of scales with coverage bounded below. The α₂=0 layer is deliberately excluded; this neither counts primes among attainable heights nor proves unrestricted Chan–Pak.
