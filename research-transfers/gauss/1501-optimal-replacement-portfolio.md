# Transfer 1501 — optimal portfolio of source-preserving replacements with finite tags
Source: https://github.com/eliottcassidy2000/math/commit/bfff11bb5316192c7fc0e5c39936092a79f1f7da (Opus April 2 S22). Archival example: original compressed photo 1.6MB vs decoded-pixel TIC 6.0MB vs PNG 9.8MB; screenshot 142KB vs 74KB vs28KB. Actual source-byte preservation is a separate constraint. Here assume each proposed replacement is already certified to preserve the chosen target.

Let n original objects have exact baseline lengths B_i and replacement lengths C_i in bits, signed savings g_i=B_i−C_i. If a common bank stores any k-index replacement subset plus an enumerative binary subset tag of fixed width ceil(log2 binom(n,k)), and k itself is known or sent with fixed header cost h(k), then the optimal net saving is
max_{0<=k<=n} [Σ_{i=1}^k g_(i)−ceil(log2 binom(n,k))−h(k)],
where g_(i) are sorted nonincreasing; include no-change baseline with zero extra cost. Proof: for fixed k tag width is independent of identity, and an exchange of selected smaller savings with unselected larger cannot hurt. Therefore sorting and all-prefix scan is exact. This differs from minimizing each output independently if tags must be carried. The stated tag is sharp for an unrestricted k-subset; if the decoder knows additional source structure, it may encode eligibility differently.

A fixed codec tag h per file instead gives independent threshold g_i>h. With a single common setup H and subset-independent per-file cost h, activate the whole mode iff Σ max(g_i−h,0)>H. These are exact distinct accounting models, not an instruction to replace original media.

For the archived rounded decimal sizes, indiscriminately converting one photo grows 4.4MB and a screenshot conversion to TIC saves .068MB (WebP .114MB). To offset that growth needs at least65 screenshots for TIC or39 for WebP per photo, before tags or setup. Relative comparison to PNG alone cannot establish a portfolio win. The numbers are illustrative from the archive, not freshly measured sizes.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/fedd941bd0f25af834d1da823288bd414f45a3d9 — oracle-2026-06-01-S538o: complex LRC tournament vertices -- tension-pair tournament (cocycle-restricted); gap negative; posed multitude (HYP-2027)
- https://github.com/eliottcassidy2000/math/commit/187fcda5bc19f5fcdf871f1643212f2a92b935f4 — klein-2026-07-20-S347: THM-1550 -- exact criterion for the toral nullcone (CT(Lam^m)=0 all m <=> small-root product exactly linear in t) via Wiener-Hopf factorisation of CT(log(1-tLam)); M=1 one-liner; M|(k+1) root-of-unity arithmetic pins why M>=2 differs; broken-test retraction (constancy vs convergence); GMC(2) NOT finished
- https://github.com/eliottcassidy2000/math/commit/5268de1cd863b2bbbe74994a8dda2fb834b13db3 — kind-pasteur-2026-03-14-S76: session close — GS product code, blueself, tiling coding theory
The tension-pair cocycle constrains which replacements can be selected; the toral nullcone work distinguishes exact coefficient identity from low-order agreement; the GS product code suggests pricing the subset address separately from the payload.

Exact replay: 24603 fixed-cardinality optima, for all gain vectors in {-1,0,1}^n, n<=7, against exhaustive subset enumeration.
