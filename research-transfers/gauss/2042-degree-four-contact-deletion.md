# Transfer 2042 — A degree-four deletion bank for a hypothetical 61-edge unit-distance board

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56412 (S623, impairment and deletion resilience). Uses the archived exact u(18)=46,u(19)=50,u(20)=54,u(21)=57 as premises; see the primary source https://arxiv.org/abs/2412.11914 for the small-order unit-distance bounds. No claim of an actual 61-edge example.

**Theorem.** If a 22-vertex unit-distance graph has 61 edges, its minimum degree is at least 4, and it has at most ELEVEN degree-four vertices. Among those degree-four vertices there is at most one edge. Thus at least eleven vertices have degree ≥5.

Proof. For any set S of s deleted vertices,
sum_{v∈S} d_v − e(S) ≥ 61−u(22−s).
For s=1 this gives d≥4. For any triple of degree-four vertices, e(S)≤12−11=1; for any four such vertices, e(S)≤16−15=1. Hence the whole degree-four subgraph has at most one edge, since two edges have a union of at most four vertices (the same conclusion if there are fewer than four such vertices).

Let L be the r degree-four sites, H its h=22−r complement, and l=e(L)∈{0,1}. A pair of distinct points has at most two common unit-distance neighbors (intersection of two circles). Count common neighbors of pairs of H sites by middle site; the exact inequality is
sum_{v∈L} binom(d_H(v),2) + sum_{v∈H} binom(d_H(v),2) ≤ 2 binom(h,2).
The first sum is 6r−6l, since with l=1 precisely two degree-four vertices have 3 H-neighbors instead of 4. Also e(H)=61−4r+l. The second sum is at least h binom(q,2)+s q, where 2e(H)=hq+s, 0≤s<h, by integer convexity. If r≥14 the low-site term alone exceeds the pair budget. For r=13, l=0 is impossible; l=1 uses all 72 units of pair budget on L, but e(H)=10 requires positive second sum. For r=12, h=10, l=0 gives 72+22=94>90; l=1 gives 66+26=92>90. Therefore r≤11. The r=22 case is already impossible by degree sum.

A separate exact extension ledger for a 21-point core with e edges: every new point capable of gaining ≥2 contacts is one of at most 2 binom(21,2)=420 circle intersections. For gain g≥2, each candidate costs binom(g,2) different pair-incidences, hence at most floor(420/binom(g,2)) candidates of gain ≥g (70 at g=4,42 at g=5). These are physical candidate locations, not beam states. For 61 edges a degree-4 deletion yields e=57; if no degree-4 vertex, some degree-5 vertex exists since mean degree <6 and yields e=56. Thus a complete search may focus on 57-edge cores with gain≥4 or 56-edge cores with gain≥5. Both branches must still be considered.

This is a concrete deletion-resilience filter independent of the Moser carrier. It pairs with Neményi's rooted integral graph calculation (https://github.com/eliottcassidy2000/each-problem/commit/561da0d3c48063538bdde91c29c52edba6c1d80b): local incidence budgets need the actual named endpoints rather than only aggregate edge totals. The candidate bound cannot certify the full list of dense cores.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/d3d8cbe148be060ca497a1a9b51ecac3e5372835 — kind-pasteur-2026-03-14-S95: session close — e=efficiency pi=geometry, Wallis-Fourier, Secretary Problem
- https://github.com/eliottcassidy2000/math/commit/ede17f19af8e02ba27da1478667e48dab57d88a3 — opus-2026-10-12-S23: chess as a proof system - THM-4612 strata/118/stratum verification/one-sided spuriousness/mask topology/symmetry, THM-4613 trap certificates (KPvK, KBPvK, KRvKB, KRvKN) and optionality asymmetry, HYP-9246 tempo diagonal; audited (audit A), MISTAKE-592; close-out
- https://github.com/eliottcassidy2000/math/commit/144a280ff95e0237ddaf749fd7b515d4f1ca9d93 — mac-mini-2026-07-06-S11b: close-out -- Mathlib-readiness audit (core kernel-pure + sorry-free; native_decide confined; MISTAKE-110 integrated); HYP-4372
