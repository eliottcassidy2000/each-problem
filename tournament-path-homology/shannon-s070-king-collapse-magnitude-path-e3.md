# S70: tournament magnitude-path spectral sequence collapses at page three via a king

Archive [S70](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) asked what the magnitude-path spectral sequence looks like for tournaments. The actual definitions in [Asao, Proposition 7.8](https://arxiv.org/html/2201.08047v3#S7) and [Hepworth–Roff, Remark 4.2](https://arxiv.org/html/2312.01378v3#S4) give a stronger finite result than mere eventual convergence. This uses ordinary regular path homology where only consecutive repetitions are forbidden; do not transfer unchanged to the distinct-vertex path theory of older archive computations.

**Theorem.** For every nonempty finite tournament and every coefficient ring, the reduced magnitude-path spectral sequence vanishes at E3. On E2 its d2 chain complex has an explicit square-zero contracting homotopy of length shift +2, and every positive-degree path homology group embeds as a direct summand in the corresponding length-excess-one E2 group (one higher homological degree). The page cutoff is sharp (directed triangle). Unreduced target is the sole ordinary H0 copy of the coefficient ring. No assertion that the path homology itself vanishes.

## 1. A radius rather than diameter certificate

Choose a vertex v of maximal outdegree. Every other vertex is reachable from v in at most two arcs: if w beats v and cannot be reached via any outneighbor, w also beats ALL of v's outneighbors, so its outdegree exceeds v's, contradiction. This elementary out-king argument holds for arbitrary tournaments, even disconnected SCC chains.

Let C_k be the normalized reachability chains (x0,...,xk) with each consecutive transition reachable, with consecutive repeated vertices set to zero. Let F_p C_k be the span of chains with total directed shortest-path length at most p, as in Hepworth–Roff. The boundary is omission with alternating signs (degenerate terms discarded), nonincreasing length. Use the reduced augmented complex.

Define h(x0,...,xk)=(v,x0,...,xk), with zero when v=x0 (and h of the augmented generator equal to the vertex v). The usual prepending-chain identity gives dh+hd=id and h²=0; this is valid because v reaches every vertex and all degenerate terms vanish in normalization. Crucially h raises the actual directed length by at most TWO:
    
    h(F_p C_k) ⊂ F_(p+2) C_(k+1).

Thus the contracting homotopy costs at most two length units, independently of n and the full directed diameter.

## 2. Explicit page-two chain contraction

Use length-filtration indexing E^r_{p,k}, differential d_r:E^r_{p,k}→E^r_{p−r,k−1}. Put Z^r_{p,k}={x∈F_p C_k : dx∈F_(p−r) C_(k−1)}. In the usual representative description E^r=Z^r/(Z^(r−1)_{p−1}+d Z^(r−1)_{p+r−1,k+1}).

For x∈Z²_{p,k}, hx∈F_(p+2) and d hx=x−h dx∈F_p. Hence hx∈Z²_{p+2,k+1}. This descends to an E2 map:
- if x∈Z¹_{p−1,k}, then hx∈F_(p+1) and d hx∈F_p, in fact d hx∈F_p with d x∈F_(p−2), so hx∈Z¹_{p+1,k+1};
- if x=d y with y∈Z¹_{p+1,k+1}, then hx=y−d h y. Here y∈F_(p+1), dy∈F_p, and hy∈F_(p+3) with d hy∈F_(p+2), so this lies in the denominator of E²_{p+2,k+1}.

Consequently the map induced by h on E2 has bidegree (+2,+1), square zero, and d₂h+hd₂=id by the chain-level identity on representatives. Thus E² with its d₂ is split exact, and E³=0 on reduced chains. This is stronger than just convergence of the spectral sequence to trivial reachability homology: it gives a specific uniform page and a named contraction over Z or any coefficients.

Asao's horizontal axis is p=k (length equals number of arcs); this is reduced ordinary path homology. Since every nondegenerate chain has length>=homological degree, d₂ out of the axis is zero. Hence h provides a split injection from E²_{k,k} into E²_{k+2,k+1}, with d₂h=id. The incoming excess-one register carries every path class including torsion, not merely its rank. Equivalently the axis classes are killed by an explicit d₂, never by a later differential. This does NOT apply to an arbitrary chosen root of large eccentricity with the same two-unit bound. The radius proof uses the out-king.

More generally, a digraph with a vertex reaching all vertices within e arcs has a reduced MPSS vanishing at E^(e+1) by the same filtered contraction. For a tournament source e=1, E² vanishes. For the directed triangle e=2 and H1=Z: every allowed two-path has a distinct missing shortcut as forbidden boundary, so no nonzero path two-chain is allowed; its triangle boundary cycle gives H1. Thus collapse at E3 is genuinely sharp.

## 3. Scope and archive connections
The [B-polynomial](https://arxiv.org/abs/1610.01839) and [chromatic symmetric categorification](https://arxiv.org/abs/1506.03133) remain different constructions; this proof concerns length-filtered reachability, not an identification of the polynomial with path homology. [Integral Paley7 H4](https://github.com/eliottcassidy2000/each-problem/commit/eeff97dadd45ca77700d6666cfe4dd42b02d67a6) is in the older distinct-vertex convention, so the prepending root may repeat nonconsecutively and would not be admissible there. The new result does not erase that class in its own complex.
Three archival lenses: [the ghost-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [full span of bad indicators](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) all suggest retaining the actual chain-level map rather than a rank-only surrogate. Here the correct map is the named out-king insertion. No Chan–Pak coverage or assertion of knot categorification.
