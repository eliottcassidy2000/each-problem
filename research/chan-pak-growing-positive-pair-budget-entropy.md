# Uniform entropy bound for growing positive disjoint-pair budgets

This quantifies the finite core compiler in https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa. Let k=alpha_2(T)>0 (unordered pairs of disjoint odd simple cycles), b>=2, and I=I(T,b). For X>=2 and K>=1 the number of distinct attained heights I<=X having 1<=k<=K is at most
    (6K+1) * exp((6+112 log 2)K) * D! * (2+log_2 X)^(D-1),
    D=floor((1+sqrt(1+8K))/2).
Thus if K<=c log X with any fixed c<1/(6+112 log 2), these heights have zero density as X grows. In particular a positive-density construction within positive pair budget must permit order log X pairs. The alpha_2=0 layer is deliberately excluded.

## Core with linearly many triangle errors
By the cited compiler, the incident-triangle core U has n<=6k vertices, all pairs of disjoint cycles lie on the core, and its intersection-cluster partition is determined by the core board. At most 2k triangles in the core are incident to any disjoint pair. Fix one disjoint triangle pair A,B (exists since any odd cycle support contains a triangle). Every triangle not incident to a disjoint pair must meet both A and B. It can be counted by one point in A, one in B and its third point, so there are at most 9n such triangles. Hence total number C of core triangles is <=56k.

Order a core by nonincreasing outdegree d_i, set t_i=n-i, and D_i=sum_{j<=i}(t_j-d_j). Then D_i is precisely the count of backward arcs crossing the i-th prefix cut: the within-prefix edges contribute equally to both terms. Consequently total backward span W equals sum_i D_i. Count transitive triples by their top vertex and apply summation by parts:
    2C = sum_i (t_i-d_i)(t_i+d_i-1)
       = sum_{i<n} D_i[(t_i+d_i)-(t_{i+1}+d_{i+1})] >= W.
The inequality holds because the bracket is at least one at each step. This is stronger for enumeration than merely paying one unit per backward edge.

## Uniform counting
In the score order, every core is wholly encoded by its backward edges. Give a backward edge of span l weight l. The generating function has at most n choices of edge for each l>=1. At z=1/2 its value is at most exp(n sum_l 2^(-l))=exp(n), using log(1+x)<=x. Thus the number of cores on n<=6K with W<=112K is at most exp(6K)*2^(112K) per order, including all tie resolutions by overcounting. No vertex labels apart from order are stored.

Each core has c<=D clusters. There are at most c! orders for their orientation switches, with ties encoded by zero interval lengths. Rim intervals contribute no cycles. There are at most c-1 remaining intervals; any participating one of size m creates at least 2^(m-1) odd cycles by odd-subset replacement in one triangle (as in the cited proof). Since I<=X, each such size is <=1+log_2 X. Irrelevant intervals can be deleted. These facts bound the number of heights by the stated expression, independently of b. For K=O(log X), the two interval factors cost exp(O(sqrt(K) log(K+log X)))=X^o(1), which proves the density conclusion.

This is a limitation on bounded positive-budget coverage, not on the full Chan–Pak spectrum.
