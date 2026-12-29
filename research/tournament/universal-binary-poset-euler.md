# A universal partial tournament which actually is a poset

Extend [the fixed-size transitive clique construction](https://github.com/eliottcassidy2000/each-problem/commit/1eee8ed42687556de8e39ca88ea79acb7a03add5). For every n there is a fixed partial tournament, whose arcs include all comparabilities of one poset and no other arcs, met by every n-vertex tournament up to relabeling, with

    f(n) ≥ [(n+1) floor(log₂(n+1)) − 2^(floor(log₂(n+1))+1) + 2]/2
         = (n/2) log₂ n − O(n).

The height is at most floor(log₂ n)+1 for n≥1. The global counting ceiling log₂(n!) is unchanged.

## Balanced binary poset

Define P₀ empty. For n≥1 take left and right recursively on a=floor((n−1)/2) and b=ceil((n−1)/2) vertices. Adjoin a root with an arc to every left vertex and none to the right. Put no arcs between the two children. These arcs form a strict transitive relation: a chain leaving the root stays within the left child, where the root's transitive consequences were already included. Every tournament contains a relabeled copy: choose any vertex with at least (n−1)/2 outneighbors, pick exactly a of them for the fixed left side, and recurse on the remaining b vertices on the right. This covers the entire spanning chart. No induced-copy condition on unconstrained arcs is needed.

Let g count these comparabilities. Then g(n)=a+g(a)+g(b). When a≠b, one child is one vertex larger, and this is exactly the binary search tree of n sorted ranks split at a median (choose the lower median). The sum of sizes of left subtrees equals the sum of the number of left turns on these n ranks. An exact solution, including the even case, is easier through Δg(n)=g(n)−g(n−1). For n=2k, g(2k)−g(2k−1)=g(k)−g(k−1); for n=2k+1, g(2k+1)−g(2k)=1+g(k)−g(k−1), for k≥1. Since Δg(1)=0, Δg(n)=popcount(n)−1. The exact sum g(n)=Σ_{j=1}^n(popcount(j)−1) also gives g(2^r−1)=(r−2)2^(r−1)+1. In the displayed lower bound above, a simpler universal estimate follows by splitting into full binary levels: at each depth, the sum of a over that level is at least (n+1)/2−2^k (for k with n≥2^k−1), because floor((m−1)/2)≥(m−2)/2, there are at most 2^k nonempty subproblems, and their sizes sum to at least n−(2^k−1). Sum k=0,…,floor(log₂(n+1))−1. Exact g(n) is often larger.

## Clique-only version without the log-log loss

When m sites remain, set the next clique size to floor(log₂ m)+1. Greedy induction via an outneighborhood gives a clique of that size. The block sizes depend only on n, so they are fixed in the chart before seeing the tournament. Assign a block of size t its covered countdown ranks j=m−t+1,…,m. Each of its vertices contributes (t−1)/2 fixed arcs, at least (log₂ j−1)/2. Sum the charges: f(n)≥(log₂(n!)−n)/2. Unlike trimming all blocks to a common size, this spends only linear error. It is a different chart from the binary poset, with different forced contacts. Equal-size block roots can still be put in a fixed directed Hamilton order within each size separately; no cross-size Hamilton order is asserted.

Three archive lenses: [binary incidence splitting](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguishes named halves from a scalar count; [staircase growth](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/session222_tiling_recursions_20261107/README.md) suggests a size-adaptive chart; [clean cut and local shapes](https://github.com/eliottcassidy2000/math/commit/97b5c20d5e07311b2e5c23fec42e5f249f325943) suggests keeping recursive interfaces rather than replacing them with global edge statistics. Neither construction improves the leading 1/2, establishes connected comparability, or proves Chan–Pak.
