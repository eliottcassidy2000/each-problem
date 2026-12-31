# Named transfer 676 (logical index 2958): exact consecutive-base extension, not just far peel

Session kind-pasteur:2026-07-04:s1. Frozen [broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1661-from-kind-pasteur-2026-07-04-kps-2026-07-04-s1-far-peel-re.md), source receipt 052c336b4722f6fa84ec5e1f045c11fc9098da19. Actual [LRCFarPeelDeepWell.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCFarPeelDeepWell.lean) read in full. The archive certifies the fixed base {1,...,12} and w≥182, with p=12 good components and length 6617/194040 at margin 1/14. It reports the exact covering example 14/183. We recover the entire consecutive-base formula directly without any peel threshold; no novelty claim against classical lonely runner literature.

## Exact value, all orders

For integer q≥2 and integer w≥q,
    M({1,...,q−1,w}) =
        1/q                    if q∤w,
        w/[q(w+1)]             if q|w.

Indeed the base {1,...,q−1} has M=1/q by the q-point circle pigeonhole principle applied to 0,t,...,(q−1)t; equality at 1/q. If q∤w, the same time works. If q|w, put t=w/[q(w+1)]. Every u=1,...,q−1 has t≤ut≤1−t, and wt=(w/q)−t, so this realizes the claimed value.

For the matching upper bound, cover [0,1] by successive Farey neighbors p/a < r/b of order q−1. They have ra−pb=1 and a+b≥q. In such a gap,
    g(t)=min_(1≤u<q)||ut|| ≤ min(a(t−p/a), b(r/b−t)) ≤ 1/(a+b).
If a+b≥q+1, this is ≤1/(q+1)≤w/[q(w+1)]. Otherwise a+b=q and the roof apex is the mediant j/q. On each side g(t)≤1/q−|t−j/q|, because the two roof slopes are the positive integers a,b. Since q|w, the extra speed has ||wt||≤w|t−j/q|. Maximizing the minimum of the decreasing roof and increasing line gives exactly w/[q(w+1)]. This includes q=2 (Farey order 1, sole gap). All denominator conditions are sharp; no independence or numerical threshold extrapolation is involved.

Consequences: the unique non-strict w≥13 for q=13 at margin 1/14 is w=13. At 182 the exact value is indeed 14/183. All nonmultiples of 13 have clearance 1/13, and all multiples above 13 strictly increase to it. The previously archived threshold is merely sufficient. More generally exactly the consecutive completion w=q gives the minimum 1/(q+1) within this full family. The same proof identifies the near-maximizer components at any margin strictly above 1/(q+1): every such component is contained in one named Farey gap whose endpoint denominators sum to q. At q=13, exact interval intersection reproduces all twelve components and total length 6617/194040; largest component length 1/168, giving the alternative sufficient single-component threshold w>24 at margin 1/14. Neither estimate is needed for the exact formula.

## Replay

For q=13, strict good intervals (endpoints excluded) on [0,1]:
(1/14,13/168), (15/98,13/84), (29/126,13/56), (43/140,13/42), (43/112,27/70), (71/154,13/28), and their reflections. Direct rational intersection with the w-strips at 1/14 for 13≤w<100 confirms exactly w=13 has no strict interval.

Archive analogies [folded phase register](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) retains actual phase, [gap-race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) prices the competing arms, and [radius vs all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) motivates distinguishing an exact local roof from a total mass. The prior [folded mass transfer](https://github.com/eliottcassidy2000/each-problem/commit/24405bd287df1f8e390bc23237f81136fe058162) treats general odd-speed pair overlap; this consecutive-base proof gets an exact extremum rather than just a sufficient mass certificate. No unrestricted Lonely Runner proof.
