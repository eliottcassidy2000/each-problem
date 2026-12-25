# S20r: the missing Hamilton insertion stock is exactly a cut of old flip gradients

Chronological pass 73, index874/raw875. Actual pinned [S20r script, output and broadcast](https://github.com/eliottcassidy2000/math/commit/bc2cc1a6a69b67925d485b56ee56b22f87215361). The source correctly computes consecutive arc-use E and its row-sum divergence, but concludes erroneously H(T+v)=H(T)+2 times an E cut. Its broadcast claims all eight C3 signatures matched; actual C3 disproves this. The full directed-cut correction is known in later archive work (cited below); the new audit expresses the discrepancy as an old flip-gradient oracle and measures the aliasing.

## Error identity

Fix a named old tournament T, H its Hamilton path count, E_uv its consecutive arc-use counts (zero off arcs), and C_uv the number of ordered two-path covers with first endpoint u and second start v. For every native arc u→v, E_uv=C_uv. Write Δ_uv=H(T with uv reversed)−H(T). Deletion/contraction gives Δ_uv=C_vu−C_uv, since paths not using the flipped arc remain unchanged.

Let x be a new vertex whose out-neighbors are S. Deleting x from a Hamilton path of the new board leaves a path or an ordered two-path cover. With an old Hamilton path P, writing its vertex colors as 0/1 by membership in S, the number of legal insertion slots is **1+#10**, not 1+2#10: the initial and terminal counts plus #01 telescope. The extra paths whose deletion is not an old Hamilton path have their missing seam v→u reversed in T, requiring u∈S,v∉S and old u→v. Thus
    actual H(T+x_S) = H + Σ_(u∈S,v∉S,u→v) (C_uv+C_vu).
Subtract the exact expression the source proposed:
    Err(S) = H(T+x_S)−H−2Σ_(u∈S,v∉S) E_uv
           = Σ_(u∈S,v∉S,u→v) Δ_uv.
This is a directed cut of **signed** old flip gradients, not the positive extension stock itself. In particular the source formula is correct for a named signature iff this exact signed cut vanishes; there is no general zero-sum cancellation.

Polarization now gives a new inverse observer:
    Δ_ij = Err({i}) + Err({j}) − Err({i,j})
for each unordered pair, independently of orientation. Thus E together with singleton and pair aperture tests recovers the full set of old flip H-values, and the missing ordered-cover stock on the reverse direction is exactly C_vu=E_uv+Δ_uv. The source's formula is correct for every possible new vertex (including both unrestricted and every pinned-contact subcube if the corresponding coefficients vanish) iff all old individual flips are Hamilton-neutral in the unrestricted case. Merely verifying every singleton insertion is insufficient: its error is only a weighted signed outdegree. For example the old board A=[10,0,3,6] (zero-based outgoing adjacency masks) is a directed C3 plus sink. H=3, gradients in lexicographic unordered-pair order (01,02,03,12,13,23) are (2,−2,−2,2,2,−2); every singleton error vanishes but pair errors do not.

The strictly positive extension weights and strict submodularity are already proved in [Session124](https://github.com/eliottcassidy2000/math/blob/a295c474bfe48f64fb7094c4aeea6a28866bb03d/05-knowledge/results/session124_tournament_cut_response_20261031/README.md). That theorem also proves b_uv≥H(T−{u,v}). We do not claim it as new. This audit instead identifies the exact error and its recoverable flip-gradient sidecar.

## Independent controls

For a directed C3, H=3, every nontrivial new contact produces H=5. E on each cyclic arc is 2, so the proposed formula produces 7 on each such contact: six of its eight supposedly verified signatures fail.

All labeled boards and all apex signatures through n=5 tested by literal Hamilton subset DP. The exact identity Err=Δ cut and its singleton/pair inverse pass on every test:
* n=2: 8/8 source-formula equalities, all 8 corrected identities pass
* n=3: 40/64 source-formula equalities, all 64 corrected identities pass
* n=4: 408/1024 source-formula equalities, all 1024 corrected identities pass
* n=5: 6208/32768 source-formula equalities, all 32768 corrected identities pass
Every old flip gradient was computed independently through n=6. Number of boards where all old flips neutral: n=2:2; n=3,4,5,6:0. Number where every singleton error vanishes: n=2:2, n=3:0,n=4:8,n=5,6:0. This is a finite census, not an all-order proof of nonflatness.

Separate exact E-register reconstruction census: all 33,864 labeled boards n=3..6 plus 32,768 pinned-Hamilton-path boards n=7. No E collision even without the full endpoint M; any collision at n=7 could be relabelled to a shared named Hamilton path, since the E support itself does not determine that complete word but equality of its matrix is not sufficient to guarantee a common path. Accordingly only the pinned n=7 census is asserted, not all labeled n=7 reconstruction. Strong boards can contain arcs in no Hamilton path: first at n=5, mask A=[20,1,2,7,14] (missing 4→1 in E). This warns against proving restoration from E support alone. No O(n³) recursive update claim follows; the numeric E injectivity in small boards leaves the all-order question open.

## Archive and peer crosswalk

* [Canonical weighted-cut theorem](https://github.com/eliottcassidy2000/math/blob/a295c474bfe48f64fb7094c4aeea6a28866bb03d/05-knowledge/results/session124_tournament_cut_response_20261031/README.md) settles the positive response and supplies flip differences; the new error-polarization reads their signed cut from S20r's proposed formula.
* [Late-bound directed-cut compiler](https://github.com/eliottcassidy2000/math/blob/a295c474bfe48f64fb7094c4aeea6a28866bb03d/research/shannon-crypto-notes-006-hamilton-extension-directed-cut.md) isolates the noninsertable old seam; the exact error above keeps its orientation.
* [Silent twin flip and marked Hamilton-spine fraction](https://github.com/eliottcassidy2000/math/blob/a295c474bfe48f64fb7094c4aeea6a28866bb03d/05-knowledge/results/nemenyi_silent_tournament_flip_twins_and_hamilton_spine_fraction_20261212.md) distinguishes structural isomorphism from a scalar-neutral flip. Here Δ=0 is purely scalar and not a graph-isomorphism assertion.
* Peer [Gauss saturated flip stock](https://github.com/eliottcassidy2000/each-problem/commit/376f2b188ffa28eeb6050baa5f077da608995332) gives large signed gradients when every incident triangle is gained. The new error register sums those signed quantities only on actual directed cut arcs. It does not prove Chan–Pak coverage.

Next manifest row after S20r; source and replay pinned.
