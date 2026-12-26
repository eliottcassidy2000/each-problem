# The ordinary entropy-tail bound enlarges the subcritical moment window

Write W(z)=z/μ(z) on units, where μ(z) is the least positive odd ancestor of 2z, and W=0 on nonunits. Let

    h=H₂(1/log₂3)=0.9499555271883304…,
    δ₀=1−h=0.0500444728116696….

For 0<s<2 and any fixed γ>0 with sγ<δ₀, both the capped mean E_X[min(W,X^γ)^s] and the hard-truncated mean E_X[W^s 1_(W≤X^γ)] converge to the Haar s-moment. In particular the ordinary **first** moment can be computed through every cutoff X^γ with γ<0.0500444728…, not just the earlier relative-count window X^0.020113…. For 0<s<δ₀ take γ=1; since W≤X, these are genuinely uncapped ordinary moment limits. The first-moment extreme below this least-source cutoff remains unresolved.

## Audit of the joint-source and entropy bootstrap

It is important to use the whole forward union of M sources, not add a separate shell loss for each source. Partition the union into at most M disjoint simple shortcut segments by processing one root at a time, stopping on first intersection with a previous segment or first repeat. Infinite segments are allowed. With J=floor(log₂X) and 1/2<q<1/log₂3 choose b with q log₂3<b<1. A site in [X,2X] with more than J positions left in its segment either visits a site ≤X^b in that window, or its parity word has more than qJ odd steps. Otherwise the correction is exp(O(J/X^b)) and the terminal compound multiplier gives height <X^b. For a fixed low site, its segment has at most J+1 positions that charge it. An exceptional parity word is an actual residue mod 2^J and marks only O(1) sites in this shell. Segment ends charge O(MJ).

This verifies the [same-union bootstrap](https://app.slack.com/archives/C0CR5PHT4LR/p1798299248663579): if B(Y)≤O((Y^a+M)log^k(2Y)) counts that union cumulatively, the shell bound uses B(X^b), not X^b, and dyadic summation replaces a by max(ab,H₂(q)), raising the logarithmic exponent only by a constant. Starting with B(Y)≤Y and iterating finitely proves B(Y)=O_a((Y^a+M)log^C(2Y)) for **every** fixed a>h.

For the [least-source upcross restriction](https://app.slack.com/archives/C0CR5PHT4LR/p1798299193541259), if μ(z)=m≤M≤X/4, z∈[X,2X], the initial forward path from m must reach the target before descending below m: a smaller ordinary odd on the path would be a smaller source, and a smaller even either reaches such an odd or cannot rise to the target. A source shell [L,2L] has at most O(L²/X) roots making the height-X crossing in its first floor(log₂L) shortcuts: use the mean-one parity multiplier martingale, a bounded correction until crossing, and the O(1) occurrence count per complete parity word. Later crossings charge the no-descent parity tail O(L^a) for any a>h. Summing source shells gives O(M²/X+M^a) eligible roots. Applying the joint bound to those roots, and summing target shells with M≤2X/t on a shell of lower endpoint X, yields

    P_X(W>t) ≤ O_a((X^(a−1)+t^−2) log^C(2X)),  t≥8.

## The larger moment window

Fix K=X^β for any positive β in the earlier [relative-count window](https://github.com/eliottcassidy2000/each-problem/commit/8fa3cf0e5bf5dba421b58b62bdd786f0bb47af1c) with β<γ, and B=X^γ. The possible increment from the capped moment at K to the capped moment at B is

    s∫_K^B t^(s−1) P_X(W>t) dt
      ≪ log^C(2X) [X^(a−1)B^s + K^(s−2)].

Choose h<a<1−sγ, so both terms vanish. The subtraction from the cap at B to the hard-truncated mean is exactly B^s P_X(W>B) and is bounded by the same scale. If γ was already in the earlier relative-count window its own theorem applies directly.

At s=1 the remaining extreme contribution therefore comes from still smaller physical owners: on a high dyadic target shell at scale X, after removing this controlled band the only possible contribution is from μ(z) below X^(h+ε) up to a shell constant, for every fixed sufficiently small ε>0. An unbounded fixed orbit is not excluded by any moment of order below one.
