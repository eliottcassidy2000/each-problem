# Transfer 1751 — all-height n18 two-outsider theorem

Source https://github.com/eliottcassidy2000/math/commit/52bf02c00c636ae1907be2bf00390be91e65fd99 (S520b/HYP-1992 cleanup); extends transfer 1750 to joint cutter cover. Status: exact all-height proof for the literal two-replacement AP family, not unrestricted LRC.

For any distinct i,j in {1,...,17}, let core V={1,...,17}\{i,j}. Add any two distinct integer outsiders 18≤v<w. The resulting 17 moving speeds have an open source interval at threshold1/18, with strictly greater clearance somewhere. Thus every two-replacement system in this family is strictly loose, including mixed scaled and unscaled outsiders at arbitrary heights. This settles the proposed second-cut test for this literal family.

Proof and finite reduction. At generic threshold λ=1/n write α=2/n. The bad-time indicator of a speed u has period 1/u and integral α/u per period. The centered primitive on the unit phase has maximum λ(1−2λ) at λ and minimum its negative at 1−λ. Its range therefore is α(1−α). On ANY interval of length L, bad measure ≤αL+α(1−α)/u. Let L be the maximal positive safe-component width of the core. If the two outsiders cover that interval except possibly finite equality points, their summed bad measure is ≥L. Using w≥v gives the necessary bound
 v≤floor(2α(1−α)/[(1−2α)L])=floor(4(n−2)/[n(n−4)L]).
For n18 this is finite for all 136 cores (each has a positive interval). This is a joint measure bound rather than the false assumption that each cutter must alone cover one body interval.

For each v in [18,cap], intersect the complete positive-interval core with the closed safe windows of v. If any residual positive interval survives, let W be its largest width. The remaining outsider must have w≤floor(2/(nW)) to destroy all strict witnesses, because one open bad component has width 2/(nw), and the closure of distinct bad components is separated by positive safe gaps. A width larger than that guarantees positive strict safety. Thus only finitely many w>v require testing. The executed exact enumeration reports:
136 cores;
1,721 first outsiders;
0 first outsiders erase all positive intervals;
1,002 residual ordered second-outsider tests;
0 fail;
largest first cap 64, largest second cap 58.
Every all-height family outside the finite bank is covered by the two analytic width bounds.

Exact replay pseudocode:
- core interval endpoints: reduced fractions (nk+1)/(nu),(nk+n−1)/(nu), k=0..u−1, u∈V, plus 0,1. Sort by cross products; on each open cell check safety at the mediant using modular integer arithmetic; merge adjacent accepted cells. Compute exact max width.
- for each first cutter cap, clip every [l,r] against its closed safe windows [(nk+1)/(nv),(nk+n−1)/(nv)], k=floor(vl)..floor(vr), retaining positive intersections.
- for w from v+1 through residual cap, for each surviving [l,r] compute k=floor(wl+1/n). It is entirely inside one closed bad component iff wl≥k−1/n and wr≤k+1/n. If any interval fails this containment test, there exists an open strict source subinterval after both cuts. In integer rational arithmetic evaluate all floors and comparisons by cross-products (bounded here far below 2^53).
All finite branches completed. Equality walls are not confused with strict windows: every interval of positive length contains points not at any threshold equality. This proof does not extend without further work to three arbitrary replacements or arbitrary n18 speeds.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e3b90977a081c764f7e7d8d264ecccd50a7b1a75 — codex-2026-05-31-S366: formalize product-sum defect
- https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a — opus-2026-03-21-S125: session close — SRCP conjecture verified
- https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6 — kind-pasteur-2026-03-20-S4: Perspective-Class investigation — P(n)=T(n+1) coincidence
