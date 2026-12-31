# Matching flip asymptotic and exact component law for hidden coupled switches

Extends [the two-pair checkerboard proof](https://github.com/eliottcassidy2000/each-problem/commit/fe6c829d55538533748a32387e5a2a996727398c), independently read, to arbitrary fixed k. A flip mask F is a matching of k named unordered edges, and T is a uniform labeled tournament on n vertices.

## Fixed-k leading mass
Suppose a permutation sigma witnesses sigma(T)=T^F. In every unordered-edge orbit the parity of flips equals its orientation twist. In particular, if v is fixed by sigma, every orbit of edges from v to a nontrivial vertex cycle is a positive-twist star. A matching intersects that star in at most one edge, so it cannot intersect it at all. Edges between fixed sites cannot flip either. Hence ALL 2k endpoints of F must lie in the support of sigma. Let s be its support size, c its number of nontrivial vertex cycles, d=s-c. Then s>=2k, d>=s/2>=k. Moreover sign(sigma)=(-1)^k by the twist parity, so d has the same parity as k.

If d=k, necessarily s=2k and all moved cycles are transpositions. Their k mandatory twisted singleton edge orbits are exactly F; this witness is uniquely sigma_F, the product of the k matched transpositions. Its consistency conditions: contacts to each outside vertex must agree within each pair, and each cross block between two pairs has form [[x,y],[y,x]]. Therefore exactly
P(sigma_F(T)=T^F)=2^{-k(n-2k)-2 binom(k,2)}=2^{-kn+k(k+1)}.
There are M_k=(n)_{2k}/(2^k k!) matching masks.

All other witnesses have d>=k+2 and s>=2k. For s<=2k+4 the external edge-orbit deficit alone is d(n-s)>= (k+2)(n-2k-4). The number of possible permutations and matching masks is O_k(n^{4k+4}), giving O_k(n^{4k+4}2^{-(k+2)n}). For s>=2k+5, the general deficit D>=s(n-s)/2+(binom(s,2)-s/2)/2=s(2n-s-2)/4, obtained from at most s/2 fixed internal edge pairs, bounds each mask's probability by 2^{-D}. There are at most n^{s+2k} such witness-mask pairs. Up to s=n/2 the bounds decrease geometrically for sufficiently large n (fixed k); the first is O_k(n^{4k+5}2^{-(k+2.5)n}), small enough to absorb. Beyond n/2 the quadratic deficit dominates n^{n+2k}. Thus
E N_k = M_k 2^{-kn+k(k+1)} + O_k(n^{4k+4}2^{-(k+2)n}).
The error is an upper bound on nonleading masks; the leading count is exact by linearity regardless of overlap. This agrees with the previous k=2 statement (O(n^12 2^{-4n})).

## Conditional component law
Condition on the unique prescribed product-of-transpositions witness. For each pair of ports i,j independently, its cross block has two free fair bits x_ij,y_ij. Mark edge ij of an auxiliary graph iff x_ij != y_ij. This is EXACTLY the uniform random graph G(k,1/2). For a subset U of the matched transpositions, the same-product subflip sigma_U(T)=T^{F_U} holds iff U is a union of connected components of this graph: a port swap at just one endpoint changes a checkerboard, and two swaps or no swaps preserve it. Outside contacts remain fixed. Thus the allowed subset register is the Boolean algebra of components, with exactly 2^{c(G)} members, not necessarily all 2^k. This statement is about the prescribed subgroup, not every possible unrelated permutation witness or Hamilton-neutral flip.

For k=3, 8 equally likely coupling graphs: one empty (8 admissible subsets), three with one edge (4), four connected (2). Expected number of admissible subsets is (8+12+8)/8=7/2. All three ports jointly irreducible within this subgroup with probability 1/2. In general the exact expectation equals sum_{j=0}^k binom(k,j)2^{-j(k-j)} by the cut test. This is a literal higher-order coupling of the same parent-plus-children register, not a universal combinator simulation.
