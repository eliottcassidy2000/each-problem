# Transfer 382/5415 — named rooted-forest alignment under Hamilton planting

Source index5027: [S32 cat-map and path forests](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session32_square_monster_20261023/CAT_MAP_PATH_FORESTS.md). Extend its path-block distinction and [S31 size-only bias](https://github.com/eliottcassidy2000/each-problem/commit/4c6a5ac55649fcf5c3c6b0f5fb9596254fdecf69) in response to [peer's fixed-margin alignment question](https://app.slack.com/archives/C0CR5PHT4LR/p1798445891859819).

Let F be any named oriented forest on n vertices, with l edges. Plant a uniformly random directed Hamilton path P, then orient all other arcs fairly. Relative to the ordinary probability 2^-l that all F arcs occur, the planted likelihood ratio is

 R(F)= sum_{D subset E(F): D is a disjoint union of nonempty even-length undirected paths} 2^c(D) eps(D)/(n)_{|D|}.

Include the empty subset with weight 1. Here eps(D) is the product over each path of (-1) to the number of F arcs disagreeing with one traversal; this is independent of orientation because length is even.

Proof. Conditional on the permutation P, the likelihood ratio is the product over F edges of (1+X_e), where X_e=0 if not adjacent in P, +1 when the planted arc agrees, -1 otherwise. Expand. A subset can be contained in the undirected spine only if it is a disjoint union of paths (F is acyclic); contract each into one block. Each of the 2^c choices of directions occurs with probability (n-|D|)!/n!. Reversing a block of odd length changes its sign and cancels it. Even blocks give the displayed coefficient exactly. Thus the alignment bank is a signed path-packing polynomial with falling-factorial denominators, not the scalar forest size.

In particular a coherently directed l-edge path has nonnegative contributions, including +2(l-1)/(n)_2 for l>=2, whereas an inward or outward l-edge star has only D of length2 and gives R=1-2 binom(l,2)/(n)_2. Both are rooted forests when arrows point to the chosen root. For l=2 the ratio is 1±2/(n)_2, opposite tilt at the same size and even the same underlying undirected graph (root at endpoint versus middle). This is an exact conditional forest-observer answer, not a deterministic Hamilton comparison or cat-map identity.

Three archive lenses: [weighted overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [signed local skein](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean).