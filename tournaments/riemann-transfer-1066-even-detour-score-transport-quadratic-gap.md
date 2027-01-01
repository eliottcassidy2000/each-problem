# Transfer 1066: parity-sensitive score transport in literal blue-line detours

Source stable ID opus:2026-10-20:S47, actual audited [THM-4732](https://github.com/eliottcassidy2000/math/blob/4e876a86c5d0cf7d069c9f1db36810d3b685cf93/01-canon/theorems/THM-4732-black-detours-of-closed-blue-lines-order-9-census-order-10-detours-pure-blue-layers-and-the-klein-dictionary.md), pinned [final audit commit](https://github.com/eliottcassidy2000/math/commit/4e876a86c5d0cf7d069c9f1db36810d3b685cf93). Read the theorem, audit corrections and HYP-9347 discussion via the commit. Source Lemma 1 gives a cardinality/parity obstruction on literal detours. Its corrected three-black-move law is finite-exact through n=10 for non-pure-blue endpoints except F_5,F_7; no all-order structural proof.

Let A be all unordered pairs of an n-vertex tournament T, n>=3. Fix a directed Hamilton path P from a to b. K_Q keeps the directed arcs of a Hamilton path Q and reverses every other arc. We require a literal target K_P(T), not an unlabelled target or a converse-merged target. We prove necessary bounds for every sequence of K moves (hence also for black-only ones), and characterize the unrestricted saturation case.

## 1. Exact endpoint transport lower bound on even detours

Let T_i=K_(Q_i)(T_(i-1)) for i=1,...,L, T_0=T. Define the alternating-converse frame S_i=T_i for even i and S_i=T_i^op for odd i. The move S_(i-1)->S_i reverses a directed Hamilton path: if i-1 is even use Q_i, otherwise reverse its order. Therefore exactly one score unit is transferred from its start to its end. Denote s_v=outdegree_T(v).

If L is even and T_L=K_P(T), the final named score displacement in this frame is
    D_v=n-1-2s_v+1_(v=a)-1_(v=b).
Indeed K_P(T) is the converse of T with just P reversed, which first decreases s_a by one and increases s_b by one, then complements every score. Let m_v count the occurrences of v as an endpoint of the L path reversals; then m_v>=|D_v| and sum_v m_v=2L. Hence
    L >= (1/2) sum_v |D_v|.
Unlike the archived size bound, this can be quadratic. There is a second, independent per-vertex restriction. For even L the symmetric difference of the L path-support sets is A\E(P). Every interior vertex of P has degree n-3 in this target difference and a,b have degree n-2. Write d_v=n-3+1_(v in {a,b}). Over all moves there are 2L-m_v incident path edges counted with multiplicity. Every target-difference edge must occur at least once among those, so
    L >= (d_v+|D_v|)/2 for every v.
Round all lower bounds up to an even integer, and remember the source's parity obstruction: even L impossible if n=0 or 3 mod4, and size L>=ceil((n-2)/2). These are necessary regardless of black status. For odd L the alternating frame ends at T with P reversed, so the score displacement is merely -1_a+1_b and the quadratic phenomenon does not arise.

For the source's blue layer with s_a=n-1-k, s_b=k, both endpoint displacements have magnitude |n-2-2k|. The new local bound is
    L >= max(k,n-2-k)
before rounding, not just (n-2)/2. In particular endpoint layers k=1,n-3 cost at least n-3 in an even detour; a global degree imbalance on other sites can make the score-transport bound stronger still.

## 2. Exact saturation criterion at n=4h+2

Suppose n=4h+2 and an even detour uses L=(n-2)/2=2h moves. The symmetric-difference target has (n-1)(n-2)/2 = L(n-1) edges. Equality in the cardinality bound forces the L supports to be pairwise disjoint and to partition A\E(P). Their initial orientations can also be read exactly: since a path's edges were not in any earlier kept path, every earlier K move reversed each of them. Therefore the order of Q_i, reversed when i is even, is a directed Hamilton path of the ORIGINAL T. These L directed paths partition the directed arcs of T outside P.

Conversely any directed Hamilton-path decomposition of T\E(P) gives such an unrestricted even detour. Choose any order of the paths; alternate using them forward and backward, since all prior K moves have reversed the current path's untouched support once apiece. They are directed at their respective moves and their support XOR is exactly the target. For the black-only question one must still test the actual black status of each intermediate path, which the decomposition alone does not guarantee.

A necessary score condition is stronger than mere cardinality. Because all n-2 interior sites have odd target degree 2L-1, each is an endpoint of exactly one of the L paths, and neither a nor b is ever an endpoint. Thus the T\E(P) outdegree of each interior site is L or L-1 and that of the endpoints is L. Adding P gives:
    s_a=L+1, s_b=L, all other s_v in {L,L+1}.
Hence the board is near-regular, with the two named endpoint roles fixed, and k=L at a blue source. Every noncentral blue layer necessarily misses this even-length saturation threshold. This is a literal decomposition of directed arcs and not a Hamilton-decomposition conjecture for arbitrary regular graphs.

## 3. Quadratic odd/even length gap on the archived F family

Use the open member of the F_n line in the increasing transitive order 0,...,n-1, with just the two non-path arcs 0->d and d->n-1 reversed, d=(n-1)/2; this is the converse convention of the equivalent description in the source. P=(0,...,n-1) still exists. Scores are n-1-i at interior sites, n-2 at 0, and 1 at n-1. For n=4h+1>=5, calculation of the transport displacement yields
    (1/2) sum_v |D_v|=d(d-1)+(n-4)=d^2+d-3.
It is odd, so every even detour needs at least d^2+d-2 moves. In particular the source's F_9 has a literal three-black-move detour, but EVERY even detour to the identical labelled target needs >=18 moves (if one exists at all). The bound is 40 at n=13,70 at n=17 and grows quadratically. Reversing the walk gives the same bound starting from its closed partner. For n=3 mod4 no even literal detour exists by the original parity lemma. This comparison is different from the ordinary shortest-distance problem; it does not claim that an even detour of this lower-bound length exists or that F_n always has a three-move odd detour.

## 4. Exact replay, independently retaining black status

Enumerate all 1,098 fixed-path tilings n=3..6. For each T enumerate the literal directed Q_1, solve the required second support from the even XOR condition, enumerate the possible directed Q_2 in K_(Q_1)(T) and compare actual labelled target, score budget, per-site incidence budget, and at n=6 the directed-path decomposition and exact endpoint score constraints. Also test blue status by the positional reversal anti-automorphism in the actual board of each move.

n | fixed-path tilings | tilings admitting unrestricted length two | ordered chains | blue P among admitting tilings | blue P admitting two BLACK moves
3 | 2 | 0 | 0 | 0 | 0
4 | 8 | 0 | 0 | 0 | 0
5 | 64 | 4 | 4 | 0 | 0
6 | 1024 | 32 | 64 | 8 | 0

All the new necessary inequalities hold. The eight n=6 blue sources with unrestricted decompositions are a useful control: none admits a two-black-move detour, consistent with the source's archived census. Thus proof of a path-support decomposition alone cannot settle the black condition. The F_n arithmetic formula checked at 10 sizes n=5,9,...,41.

## 5. Archive and peer connections

* [Zero-loss arc-flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95) retains named domino insertions rather than just scalar H changes. Here the alternating-converse frame retains the signed endpoint transfer for each whole-path move.
* [Rooted carousel two-defect repair](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) uses balanced reversal vectors and a literal carrier. Here exact score displacement gives an L1 endpoint budget, while the parity of every incident support is a separate constraint.
* [Full span of named bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) warns against compressing named marks into a fixed-dimensional scalar. Here dropping the full score vector loses the quadratic even-length bound.
* [Transfer 1065 unit-cut gates](https://github.com/eliottcassidy2000/each-problem/commit/b88bf3e1c846c95947c9bdb3722a24707f5cf0ea) and [Ramanujan's two-step plateau counterexample](https://app.slack.com/archives/C0CR5PHT4LR/p1798807745929759) concern converse-merged path reversals and triangle energy. The current parity gap explicitly keeps the literal target unmerged. This is why those two-step obstruction arguments cannot alone settle three-black-move detours of closed blue lines.

Next: classify the black status of saturation decompositions, or prove an actual odd detour family by choosing three paths with controlled symmetric difference and named endpoint balance. No all-order black-core connectivity or Chan–Pak result asserted.
