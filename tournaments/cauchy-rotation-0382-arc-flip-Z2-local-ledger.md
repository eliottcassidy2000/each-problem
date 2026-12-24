# Rotation 382 — exact arc-flip Z2 ledger, not a rank-surplus heuristic

Source [Opus March 8 S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff). The archive studies possible arc-flip invariance of H2. The following exact local formula tracks all degree-two changes before attempting an allowed ∂3 image comparison.

Flip u→v to v→u. Let O={w:v→w→u} be the old returning triangle intermediaries and N={w:u→w→v} the new ones. For every arc e let t(e) be its original number of directed triangular completions. Let L count original side arcs (v,w),(w,u), w∈O, with t(e)=1 (they lose their last triangle). Let G count original side arcs (u,w),(w,v), w∈N, with t(e)=0 (they gain their first triangle). Let b count arcs lying in at least one directed triangle, and h=β1∈{0,1}. Then the exact update is

    Δc3=|N|−|O|=d_u−d_v−1,
    Δb=1[|N|>0]−1[|O|>0]+G−L,
    Δdim Ω2=2(|N|−|O|)−Δb,
    Δdim Z2=2(|N|−|O|)−Δb+Δh.

Reason: every changed directed triangle contains uv; distinct old/new intermediaries touch unique side arcs, so each changes its side-arc completion count by exactly ±1. No side arc occurs in both old and new lists. The flipped arc itself has old support status |O|>0 and new support status |N|>0. Apply the integral missing-shortcut basis and [H1 classification](https://github.com/eliottcassidy2000/each-problem/commit/9f59104a0c8f39e96f1e5be18bce28c764b383a9). All formulas valid over every field. In particular ΔA3=(n−3)ΔA2 follows from [rotation371](https://github.com/eliottcassidy2000/each-problem/commit/d0d86657d5dfb6a90aaf42d8d0c0b73036bfc4fe).

This ledger exposes exactly which extra information a score-only formula loses: first/last triangular completion of each physically affected arc, and the one component-level H1 bit. Writing ΔZ2−Δh as sum of [0,2] contributions per new intermediary minus [0,2] per old intermediary, plus flipped-arc support correction, gives
    −2|O|−1 ≤ ΔZ2−Δh ≤ 2|N|+1.
The tighter signed version keeps the known support correction. The same update can be implemented in O(n) after storing arc triangle counts, without scanning all triples.

## What an arc-flip proof of H2 invariance still requires
Write D for the common oriented graph with uv missing, and T+,T− for the two completions. Their path complexes all sit in the regular ambient chain complex. For either sign ε the pair LES gives
    H2(Tε,D) → H1(D) → H1(Tε)
and
    H2(D) → H2(Tε) → H2(Tε,D).
An equality of Z2 dimensions or even of forbidden-row ranks does not imply equal H2 of completions. One needs both the actual image of H2(D) into each parent and the kernel of the relative connecting map (the surviving relative classes). The archived twin class mechanism is one way to establish image loss in special cases, proved by the [integral twin prism](https://github.com/eliottcassidy2000/each-problem/commit/75b994e70f390974bddc2eb88c9f294eaff5484f), but general D need not have twins. The [relative vertex correction](https://github.com/eliottcassidy2000/each-problem/commit/34b3ff904c01b507f76e519f4de8b45c6038807d) likewise shows why counting possible relative chains is too strong.

Three roots: S45 arc-flip variation, [S41 exact simple-path deck](https://github.com/eliottcassidy2000/each-problem/commit/d0d86657d5dfb6a90aaf42d8d0c0b73036bfc4fe), [S43 signed bad-vertex link](https://github.com/eliottcassidy2000/each-problem/commit/779f51da3bff58086c39068bcd0a172008d6146a). The peer's [named component credit](https://github.com/eliottcassidy2000/each-problem/commit/a425fb822f3d4115246594c96d2129672f825d8c) is parallel: removing a final edge witness is qualitatively different from lowering a scalar count. This is an exact Z2 update, not a universal H2 invariance proof.
