# Position-site sheafification: exact locality radius and the first two repeat corrections

Transfer Opus S85, [THM-4892 and the proposed honest path site](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheafification_plus_construction_20261107/README.md#7-next-obligations). This realises its proposed position site and prices the first losses under sheafification. It is not a path-to-packing bijection.

## 1. Interval topology

Fix a tournament T on N vertices, a position line [L], and 2<=k<=L. Work on the poset of contiguous intervals (include the empty interval with its identity cover only). Define a covering sieve of I to contain every subinterval J of I with length <=k. Pullback and transitivity follow: restriction to a subinterval keeps those generators, and each small generator is covered only by its maximal sieve. Let F(I) consist of injective maps I->V(T) taking consecutive pairs to directed arcs. Restrict to subintervals honestly. F is separated since singleton restrictions determine each value.

The plus construction is the set of matching families on the minimal generating sieve. Compatibility determines one vertex at each position; every adjacent pair is a directed arc and all windows of length <=k have distinct vertices. Conversely every such locally injective walk gives a matching family. Call its count W_k(T,L). The same description proves the sheaf condition for F^+, in one step. At k=2 it is the full directed-walk sheaf (adjacency itself precludes immediate repeats); at k=L it is the original injective-path presheaf. For L=N the latter's global sections are literally the Hamilton paths.

## 2. Sharp locality radius for a fixed board

A noninjective walk has a pair of equal vertices at minimum gap r; the intervening segment is a simple directed cycle of length r. If every length-k window is injective, r>=k. Conversely a simple directed cycle of length k<=r<=L-1 gives a periodic walk of L positions whose every k-window is injective but not globally injective. Thus the precise condition W_k(T,L)=W_L(T,L) is that T have no directed cycle of length in [k,L-1]. Equivalently k_min=1+max{r<=L-1:T has a directed r-cycle}, or 2 when that set is empty. This criterion avoids assuming any pancyclicity theorem. On all N-site tournaments with L=N>=4, the bound k=N is sharp: take a cycle on N-1 sites (orient its missing arcs arbitrarily) and repeat its first vertex. For transitive boards k=2 suffices. This is the genuine locality budget, not a global sheaf claim on vertex-induced subtournaments.

## 3. First two exact corrections

Let c_r be the number of directed simple r-cycles modulo cyclic shifts, and zero for r<3. For 4<=L<=N+1,
    W_(L-1)-W_L = (L-1)c_(L-1).
Only the endpoints can repeat, and their repeat traverses an (L-1)-cycle with a named starting point.

For 5<=L<=N+1,
    W_(L-2)-W_L = (L-1)c_(L-1)+(L-2)(N-L+3)c_(L-2).
Proof: the only allowable repeat pairs are A=(1,L-1), B=(2,L), C=(1,L). Event C is disjoint from A and B (otherwise an immediate repeated edge). It contributes (L-1)c_(L-1). Put r=L-2. A traces an r-cycle with a named start a and then one extra outgoing edge; its last vertex can equal the second only, or be outside the cycle. Thus A contributes r c_r plus all outgoing arcs from each cycle's vertex set to its complement. B contributes r c_r plus all incoming arcs from the complement. A∩B contributes exactly r c_r (repeat the first edge). Since T is complete oriented, the two crossing counts sum to r(N-r)c_r. Inclusion-exclusion now gives r(N-r+1)c_r as claimed.

For Hamilton length N, these two losses are (N-1)c_(N-1) and (N-1)c_(N-1)+3(N-2)c_(N-2). The first relaxed sheaf is already sensitive to near-spanning cycles; it does not merely measure a short cyclic-triangle obstruction.

## 4. All remaining corrections

On the full walk sheaf use the partition lattice of positions. Imposing equalities within blocks of a partition pi turns the directed path into a quotient digraph P_L/pi. The number of compatible assignments is hom(P_L/pi,T), zero if a loop or opposite arc pair occurs. Möbius inversion gives
    W_L(T,L) = sum_pi [prod_{B in pi} (-1)^(|B|-1)(|B|-1)!] hom(P_L/pi,T).
This is the ordinary injective-homomorphism inversion, here between the sheafified global count and the original injective presheaf. On the k-window sheaf, one can likewise inclusion-exclude over only pairs at distance >=k. The two explicit formulas are the first bands of that correction; no bound on all other bands is claimed.

## Replay

For n=3,4,5 all labelled tournaments; for n=6,7 100 deterministic pseudorandom examples each. For each L=4,...,n+1 counted windows by recursive directed extension avoiding the last k-1 vertices; counted cycles with their starting vertex by recursively extending distinct directed paths and checking the closing arc. All 6,920 identities above checked. This is a check of the actual counts, not the formula against itself.

## Archive bridges
- [Fixed-path tiling Čech descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/sheafification_plus_construction_20261107/README.md#1-prior-work-merged), actual missing endpoint tile versus missing distant equality.
- [No-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), retaining literal repetition constraints.
- [Named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151), distinguishes physical support from trace abstraction.
- [Hardy's exact tanh bridge](https://github.com/eliottcassidy2000/each-problem/commit/bc3d3b1ed8963f8dbe3761881ac195ac8026d4a8) retains names in the squarefree ring; the window topology offers a different interpolation from paths to walks. Neither assigns a canonical bijection to odd-cycle packs.
