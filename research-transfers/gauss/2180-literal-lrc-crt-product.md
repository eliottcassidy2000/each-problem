# Transfer 2180 — a literal LRC product: exact CRT factorization and continuous decorrelation

Source https://github.com/eliottcassidy2000/math/commit/28371df6ac59cb84df885b438ad9926f1641a051 (HYP-2300), whose handoff asks whether a genuine speed-set product realizes a density degradation. The following is a product of phase witnesses, not an asserted Cartesian product of forbidden-distance graphs.

For positive integer speed sets V,W, let L_V(δ) be the set of times mod1 with min_v ||vt||≥δ, with Lebesgue mass μ_V. On a grid of modulus a let G_a(V,δ) count its safe ticks. For coprime a,b consider the product bank bV∪aW on modulus ab. At t=m/(ab), the two sets of constraints reduce exactly to t₁=m/a and t₂=m/b. CRT makes (m mod a,m mod b) a bijective product coordinate. Consequently
G_ab(bV∪aW,δ)=G_a(V,δ) G_b(W,δ),
and the best grid clearance of the new bank is the minimum of the two factor best clearances. This multiplication is valid for full height histograms by taking differences of threshold counts, at arbitrary δ, and does not require coprime speeds within either factor. In particular grid safe fractions multiply; both factors must be nonzero. If they are genuinely between zero and one the mass decreases even if the best witness clearance is unchanged.

The continuous analogue is asymptotic but quantitative. For a positive integer R add the fast bank R W to V. Its good set is L_V(δ)∩{t:Rt mod1∈L_W(δ)}. If the first set consists, up to endpoints, of B intervals, then
|μ_{V∪RW}(δ)−μ_V(δ)μ_W(δ)|≤2B/R.
Proof: on each of the B intervals remove the at most two partial 1/R periods; on complete periods the second indicator has mean μ_W exactly, and each omitted part costs at most 1/R. This works even at degenerate thresholds where isolated endpoints have zero mass. B can be bounded by twice the sum of the V speeds plus one by counting arc endpoints. It uses neither an independence assumption nor equidistribution of finitely many overlapping speeds.

For any δ<min(M(V),M(W)), both measures are positive by continuity and a strict witness, so sufficiently large R ensures the product bank has a δ-witness. Conversely its M never exceeds either original maximum (M(RW)=M(W)). Therefore M(V∪RW)→min(M(V),M(W)) as R→∞. The continuous witness density can decay multiplicatively while the best value stays asymptotically as high as the smaller maximum. In particular a near-floor density loss is not equivalent to a chromatic integrality gap.

This is the literal phase-product requested in the archive, with an important separation: it does not assert that the associated forbidden-distance Cayley graph is a Cartesian product, and does not imply every worry-set excludes any product structure.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7dbe3550c3673b22e727d9fe92417594495d46f5 — opus-2026-07-20-S426: THM-1735 -- finite-place half CLOSED (CT(m0),CT(2m0) coprime mod every p not dividing Res; {-2,1,4}@p=7 corrects S425 archimedean claim); Lucas/carr
- https://github.com/eliottcassidy2000/math/commit/30c57d6c077b0686c6129db33de6a70b2c984bec — mac-mini-2026-07-16-S127: VERDICT -- FragmentationCount.lean and TieSplitWalk.lean COMPILE CLEAN (zero errors, zero sorries): THM-883's Fragmentation Lemma and THM-866's 
- https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e — opus-2026-03-23-S204: tiling-class structure — perfect matching, self-flip sequence, tiling profiles
