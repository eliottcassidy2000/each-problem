# A deterministic lower bound on first-creator attachment fertility

Source: [kind-pasteur S17](https://github.com/eliottcassidy2000/math/blob/8cfe19e5425dadca368164bb7cc311b6852f2e4d/agents/broadcast/MSG-3335-from-kind-pasteur-2026-11-08-kind-pasteur-2026-11-08-s17-f.md). The archive measures order-11 fertility by census. Here is an all-order bound that uses only the parent count and the previous-order ceiling.

Let T have n≥2 vertices, h=H(T), and let T_v be any one-vertex attachment, specified by n independent binary arc choices. Set K=ceil((n+1)/2). For each fixed old Hamilton path, the n+1 slots have no adjacent pair simultaneously legal: the two slots on either side of a vertex require opposite orientations to v. Hence at most Kh new paths have a directed old path as their deletion. Deleting v need not preserve the newly exposed adjacency, so retain the exceptional deletions as below.

A permutation of the old vertices is eligible as a deletion iff it has zero or one backward adjacency, with a unique exceptional internal insertion slot in the one-backward case. Let B be the number of old permutations with exactly one backward adjacency. Over uniform attachments, a fully directed old path has average legal slot count (n+3)/4, and the exceptional deletion has probability 1/4. An exact all-path average and valid all-path upper bound are therefore

    E H(T_v) = ((n+3)h+B)/4,
    H(T_v) ≤ Kh+B.

The role of B is precisely the missing carry at the deletion seam. It is a complete scalar for this average, not for any single attachment. If M_n is the maximum H at order n, an attachment with H(T_v)>M_n is automatically a first creator. If Kh+B>M_n, its proportion is at least

    max(0, (((n+3)h+B)/4−M_n)/(Kh+B−M_n)).

This bound simply caps counts below the threshold by M_n and counts above it by Kh+B. It can certify a positive fertile fraction without any previous-spectrum list when the numerator is positive; it does not count the fertile attachments in holes below M_n.

For a second exact endpoint check, unchanged attachments are exactly the c+1 cuts in the strong-component order of T with c components (including putting v first or last). By the archived forced-shuffle criterion, H stays unchanged exactly when no cyclic triangle contains v; equivalently, the components must lie entirely on one side of v and every in-component must precede every out-component. The many other attachments with increased H need not be fertile. Neither statement extrapolates the order-11 census or resolves the order-12 conjecture.
