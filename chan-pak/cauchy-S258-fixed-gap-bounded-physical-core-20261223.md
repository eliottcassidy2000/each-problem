# S258: every fixed positive one-birth gap has a bounded physical core

Source: [S258 exact capacity cut and universal +2 obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md), strong-core seed classification and earlier S251 padding normalization. The archived result excludes +2 beyond H=5. We now prove a complete finite decision for **every fixed positive gap**, independently of parent order; in particular no fixed positive even gap can recur from arbitrarily large parent counts by one birth alone. This does not forbid changing the source graph, several births, edge edits, or an increasing gap.

## 1. Triangle tariff charged to actual crossing paths

For a tournament T with a cut X,Y, let r=q_T(X)>0 be the weighted cut sum from S258, whose terms are H(T-V(P)) for every even-vertex directed simple path P starting in X and ending in Y. Each term is a positive integer. The newborn beats X, so H(child)=H(T)+2r. Let E be the number of actual arcs directed X→Y. Then 1<=E<=r.

For each such crossing arc a→b, let k_ab count cyclic triangle witnesses z (b→z→a). Every cyclic triangle meeting both sides has exactly one X→Y arc, so the number of crossing triangles C_cross=sum k_ab.

For every unordered pair of distinct witnesses z,z', construct a four-vertex crossing path:
- both in X: orient the pair w→w' and use w→w'→a→b;
- both in Y: orient w→w' and use a→b→w→w';
- one in each: z_X→a→b→z_Y.

These paths are distinct for different witness pairs AND for different crossing arcs, because each has exactly one X→Y edge, and its other two vertices identify the pair. None is a direct two-vertex arc. Thus their total cost is at least sum binom(k_ab,2) and the distinct direct paths cost at least E. In particular

    sum binom(k_ab,2) <= r-E,
    C_cross <= E + sum binom(k_ab,2) <= r,

using k<=1+binom(k,2). This is an exact global crossing-triangle tariff, not a heuristic comparison of degree distributions.

## 2. Total cyclic triangles are at most 2r−1

Fix one actual crossing arc a→b and put H0=H(T-{a,b}). Its direct term has cost H0<=r. By the odd-cycle expansion, there are <=(H0-1)/2 cyclic triangles avoiding a,b. Every internal triangle that contains a or b has an injective distinct four-vertex charge: for a triangle inside X through a, take the unique path x→y→a→b; for one inside Y through b, take a→b→x→y. These two families are disjoint and avoid the direct term. Their combined count is <=r-H0. Every triangle is either crossing, avoiding a,b within one side, or among these internal triangles. Hence

    # cyclic triangles of T <= r + (H0-1)/2 + r-H0
                             = 2r-(H0+1)/2 <= 2r-1.

A vertex of a nontrivial strong tournament belongs to a cyclic triangle: otherwise its in-neighbors would dominate every out-neighbor, giving the order In→v→Out and contradicting strongness. All triangles lie inside SCCs. Consequently T has at most 3(2r-1)=6r-3 vertices in nontrivial SCCs. H(T) is the product of the SCC Hamilton counts, independent of singleton padding, so already H(T)<=(6r-3)! (a deliberately coarse bound).

## 3. Delete all neutral singleton padding without changing the gap

Keep every vertex in a nontrivial SCC and every vertex incident to an actual crossing arc X→Y. At most 6r-3+2E <=8r-3 vertices survive. Delete all other vertices z; each is a singleton SCC.

No crossing path counted by q_T(X) can contain such z. Indeed if z in X, the terminal vertex in Y occurs later along the directed path. The singleton SCC of z is strictly earlier in condensation order, so z beats that terminal, a forbidden incident crossing arc. If z in Y, the initial X vertex is strictly earlier, and it beats z, again forbidden. Endpoints are also impossible by the same argument. Thus deleting these z loses NO crossing path. In the complement of any counted path, the deleted vertices remain singleton ordinal factors: their deletion changes neither its Hamilton count nor the remaining arcs. H(T) itself is unchanged for the identical reason.

We have proved:

    If H(T+v)-H(T)=2r>0, there is an induced marked cut core on <=8r-3 old vertices,
    with the SAME parent H and SAME actual newborn gap, and the same cyclic triangles.

Conversely every such bounded witness supplies a legal one-birth pair. Therefore all pairs (h,h+2r) achievable by one birth for a FIXED r form a finite, completely decidable set: enumerate labelled tournaments of order<=8r-3 and their cuts, then compute exact cut capacities. Arbitrarily high old orders are covered by the reduction; this is not a bounded-order negative extrapolation. The r=1 special classification H=1 or3 is much sharper and remains the archived result. This theorem supplies an actual universal obstruction to any repeatable fixed-even-gap one-vertex strategy at unbounded parent H, and an explicit (not necessarily efficient) exact classifier for each larger gap.

It does not rule out a changing gap, several births, doubling vertices, or other source switches. In particular it says nothing about whether h and h+2r are independently realizable.

## 4. Finite verification and connections

62,091 positive cut cases over all labelled tournaments through order5 and 512 deterministic order6 tournament codes; direct weighted capacities via independent subset endpoint DP, exact triangle counts, actual induced-core sizes, plus 12,782 nontrivial trimming tests checking BOTH H and gap after deleting all inactive singleton vertices. All matched. The proof uses the positive path/cycle formulas, not finite census extrapolation.

Three archive roots: S258 unit-cut theorem, S251 monotone padding, S257 pair-adapted chart refinement, plus the older H173 fixed-core inverse as a concrete caution about separate source and count. Peer Hardy's [S276 SCC component multiplicity budget](https://github.com/eliottcassidy2000/each-problem/commit/afb950ef630d3b8b72f58e65a1e745bd9c7caf0e) likewise separates harmless padding from actual marked interaction. Our r-budget tracks named crossing paths and retains exactly the nontrivial SCC plus incident singleton sidecar. Chan–Pak and universal odd-slope seeds remain open; this is a stronger source-level obstruction.
