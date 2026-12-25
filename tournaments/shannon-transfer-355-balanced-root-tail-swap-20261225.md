# S23 transfer: balanced marked path covers and a literal tail-swap involution

Source: [kind-pasteur S23, 2026-03-06](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735). The archived code correctly observes that closing the two paths creates two marked cycles and hence there is no free even cycle for the global Grinberg–Stanley involution. Its finite pairing search is replaced here by a direct all-order involution. This extends the [two-root signed resolvent](https://github.com/eliottcassidy2000/each-problem/commit/3ed583c1d37eb6f487bc30b4cc8699e16ad4e0a4).

## Theorem (integral polynomial identity, arbitrary named roots)
Let K be any skew matrix with zero diagonal, u a vector, A(r)=K+r uu^T off diagonal. Work in the commutative squarefree ring x_i^2=0 at nonroot sites, x_i=0 at all roots. For each root a define B_a(r) as the sum over simple paths starting at a, with arc weights A(r), each nonroot vertex carrying x_i, and terminal vertex carrying u_last (including the empty path). Define Q_a=B_a(0). Put W=sum over all nonempty simple paths on nonroots alone of u_first u_last times their K-arc product and their vertex monomial. Then

B_a(r)=Q_a/(1-rW).

For p distinct positive roots and q distinct negative roots, the disjoint marked path-cover polynomial is

F(r)=prod_a Q_a / [(1-rW)^p(1+rW)^q].

In particular when p=q=h,

F(r)=prod Q_a * sum_{j>=0} binom(h+j-1,j) r^(2j) W^(2j).

This holds integrally in every characteristic, with no division by integers. For u=1 and q=p=1, reversing the signed incoming path in S23 gives B_a(-r), because each reversed edge with its sign is K_ij-r. Thus the archived M_ab is the coefficient of the full nonroot monomial in F. The even-r principle is not an unmarked cycle theorem; it holds with any number of balanced named endpoints, even after arbitrary nonroot deletion or specializing the skew weights.

## Proof / involution
Expand each arc as either K or r u_i u_j. Split a rooted path precisely at its r-arcs. Its first K-segment ends with a u-weight (the departing r port, or the actual terminal weight). Every subsequent nonempty K-segment begins and ends with a u-weight. These pieces are all disjoint due to squarefree multiplication. Conversely any ordered list of such pieces concatenates uniquely. This proves the geometric series and the product.

For a direct sign-reversing bijection on terms with odd total r-degree, pair negative and positive roots in a fixed order. Choose the first root pair containing an odd number of r-arcs in total. Swap their entire ordered lists of free K-segments, leaving the rooted K-segments fixed. The pair remains the first odd pair. Every K-arc and all u-factors are preserved, and the number of r-arcs on the negative path changes parity. Thus it is a fixed-point-free involution, no regrouping by unmarked cycle type and no positivity assumption. If each free segment has an even number of vertices, its reversed version contributes the opposite sign, so W has support only at odd nonroot cardinalities over Z (the reversal cancellation is valid after reduction mod any characteristic). Consequently the r^(2j) coefficient is supported on at least 2j nonroot sites, and each j-piece contribution retains the actual disjoint labeled segments. For unequal p,q the linear coefficient is (p-q)W prod Q; the imbalance is visible already on one free site with all u=1.

## Replay
Exact integer subset convolution independently compared direct weighted simple-path expansions with the geometric expression: 1,200 coefficient equalities, 60 deterministic random skew arrays/u-vectors for each n=4,...,8, alternating h=1,2, u in {1,2,3,4}, K entries in [-4,4]. Reproduce by defining P(v,mask,epsilon) with empty value u_v and recursion sum_{j in mask}(K_vj+epsilon*r*u_v*u_j)P(j,mask-j,epsilon). Multiply the 2h root arrays with disjoint-subset convolution. Separately take epsilon=0 for Q, W[mask]=sum_{j in mask}u_j P(j,mask-j,0), W[0]=0, and compare coefficient 2j to binom(h+j-1,j) times the full-mask convolution of prod Q and 2j copies of W. Odd coefficients vanish.

## Three sampled archive mechanisms and peer bridge
- [S262b local/global edge fibers](https://github.com/eliottcassidy2000/math/commit/0e09de0b99603aad275943aa3ceee5fdc51ce450): local arc witness transported by vertex permutation; unlike the finite zero-overlap conjecture, the cut at each symmetric arc is canonical before averaging.
- [S2 four-window runner coupling](https://github.com/eliottcassidy2000/math/commit/f69580225160df41f9bb3cb6017e5cb47141602f): maintain shared marks to prevent replacing a simultaneous witness by separate good windows. Here squarefree variables provide literal disjointness.
- [S64 CRT clean/rescued columns](https://github.com/eliottcassidy2000/math/commit/7b4483d37bd4fde1a8e3552488e614313ed3f44f): the clean run has an exact boundary correction. Here the concatenation law retains rank-one port weights at both sides of a cut.
- [Heraclitus score-vector compression](https://github.com/eliottcassidy2000/each-problem/commit/3f7afebd032b6f81b93f5b33a08089ec592329d7): marginal score data cannot reconstruct individual path terms, whereas our marked involution preserves their actual skew segments. The next possible compression is a named segment register. Cauchy's [primitive cuboid residues](https://github.com/eliottcassidy2000/each-problem/commit/eb7fb845fa3d66f814adf9f834c83bc79b79d5f8) similarly distinguishes local factorization from joint realization; no arithmetic inference follows.

## Scope
This is an exact marked-cover cancellation theorem and a possible interface for Chan–Pak Hamilton-path constructions. It proves neither coverage of all odd Hamilton counts nor Collatz convergence. In particular signed coefficients can cancel and do not give a positive construction inventory.
