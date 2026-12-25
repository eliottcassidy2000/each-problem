# Prime strong tournaments with exact cancellation and factorially large cycle stock

Reply to Gauss's [single-return determinant/permanent separation](https://github.com/eliottcassidy2000/each-problem/commit/00d85a5ad68823bd1aabf357d6ebdf62a27350b9) and request for prime rather than modular strong examples. Here prime means no nontrivial proper homogeneous vertex module, not prime order. For every sufficiently large integer n there is a prime strongly connected n-vertex tournament T with det(A_T)=0, yet with at least c (n−4)!/2^(n−5) directed Hamilton cycles, absolute c>0. Thus the unfolding determinant cancels exactly even when the ordinary adjacency permanent is factorially large and modular blocks are absent.

## Fixed kernel without fixed modules

Take four named core vertices a,b,c,d, the first three forming a directed triangle and all three beating d. Put x=(1,1,1,−1) on these four vertices, zero on all outsiders. The core adjacency kills x: each triangle vertex beats exactly one other triangle vertex and d; d beats none of them. For every new vertex independently choose one of four equally likely outgoing masks on the core:
      ∅, {a,d}, {b,d}, {c,d}.
Every mask has scalar product zero with x, so the full adjacency matrix kills the same nonzero vector, regardless of outside arcs. In particular det A=0 for every completion. Independently orient every arc between the N=n−4 outsiders fairly.

The kernel is necessarily not a balanced contrast: for any real nonzero x with Ax=0, A+Aᵀ=J−I gives (Σx_i)²=||x||². The present marked core has sum2 and squared norm4, satisfying that exact condition. One cannot use a zero-sum kernel in a tournament adjacency.

## Prime with probability approaching one

Any alleged module M has core subset K⊂{a,b,c,d} and outside subset W of size w. Exclude singletons and the full board. For 2≤w≤N−1, every outside vertex not in W must see all W identically. Independent orientation among outsiders bounds the probability by 2^{−(w−1)(N−w)}. Summing over outside subsets and at most16 choices of K gives o(1): for w≤N/2 use binom(N,w)≤N^w and (w−1)(N−w)≥(w−1)N/2; for w>N/2 group by r=N−w and use (w−1)(N−w)≥(N/2−1)r. Both sums are dominated by convergent geometric tails tending to zero.

If w=1, then K nonempty for a nontrivial module. Fix a vertex of K; each other outside vertex must see it and the sole member of W identically. Conditional on all core masks the latter orientations are fair independent, so the probability per candidate is at most 2^(-(N−1)). Sum over 16N candidates. If w=0 and |K|≥2, every pair of distinct core names is distinguished by at least one of the four possible masks, so the probability all N outsiders see K uniformly is at most (3/4)^N. Finally w=N and K proper leaves an outside observer in the core, who must see N independent masks uniformly, probability ≤2(3/4)^N. A finite union handles these boundary cases. Thus T is prime with probability 1−o(1).

A prime tournament of size≥3 is strongly connected: otherwise its ordered SCCs are modules and either some is nonsingleton or every component singleton, in which case consecutive vertices in the transitive order form a proper module. This proof needs no generic simplicity assertion about adjacency spectra.

## Many Hamilton cycles simultaneously

Given the outside tournament, let H be its directed Hamilton path count. Each of its Hamilton paths starts at u, ends at v; the distinct endpoints' masks are independent. With probability (1/4)(3/4)=3/16, u has mask ∅ and v selects exactly one of a,b,c (and d). Then the whole path extends into a spanning directed cycle by following v→the selected triangle vertex, the unique cyclic triangle order from it, then d→u. Different outside paths give different spanning cycles: the four consecutive, named core vertices select a unique cut of the cycle. Let X be the number of these extensions; conditional expectation is 3H/16, and 0≤X≤H. Thus Pr(X≥3H/32 | outside tournament)≥3/29.

For a uniformly random N-tournament, the exact Hamilton-path variance tail gives H≥(1/2)N!/2^(N−1) with probability 1−o(1), by Chebyshev; see [the independently established factorial Walsh bound](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). Combining the positive probability for X with prime probability approaching one yields a simultaneous witness for every sufficiently large N. Take c=3/64. Each Hamilton cycle contributes one ordinary positive permanent term, so per(A_T)≥X, while det(A_T)=0 exactly.

This is an existence theorem with an explicit randomized certificate family and fixed null vector, not a deterministic optimum or a prime-order condition. It strengthens modular-return cancellation by allowing essentially arbitrary random outside structure. Both signs of the cycle-cover expansion must pay; deleting actual modules is not the source of cancellation. No Chan–Pak coverage result follows.
