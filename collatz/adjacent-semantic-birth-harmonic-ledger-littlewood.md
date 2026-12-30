# The exact harmonic birth ledger for adjacent Collatz failures

This is a literal integer analogue of the induction-with-new-cases message from Principia, using its [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean). Our [7/4 no-return seed bank](https://github.com/eliottcassidy2000/each-problem/commit/648dfd46d39642a8b53d1113b7a3ffa9a7607520) is harmonically summable, but the incoming failure charge is open. A different semantic bank, with an exact contractive recursion, arises by refining literal adjacent reachability marks.

Let f(n)=1 if the positive integer n reaches 1, zero otherwise. Thus f(2m)=f(m), and f(2m+1)=f(3m+2), because one odd shortcut step reaches 3m+2. Write

    D(n)=1[f(n) != f(n+1)],
    E(m)=1[f(m)=f(m+1) != f(3m+2)].

The refinement of the old adjacent pair (m,m+1) is the actual three marked sites

    f(2m), f(2m+1), f(2m+2)
       = f(m), f(3m+2), f(m+1).

There is an exact binary conservation law

    D(2m)+D(2m+1) = D(m)+2E(m).

If the old endpoints differ, exactly one child retains the discrepancy. If they agree, either none is born or two new discrepancies appear. Define signed directional indicators D_+(n)=1[f(n)=0,f(n+1)=1] and D_-(n)=1[f(n)=1,f(n+1)=0]. The stronger two identities are

    D_±(2m)+D_±(2m+1)=D_±(m)+E(m).

These are semantic differences, not failures of a finite-time test.

## Exact reciprocal-price telescope

For each sign set
\[
H_\pm(M)=\sum_{n\le M}D_\pm(n)/n,\qquad
B(M)=\sum_{m\le M}E(m)/m.
\]
Since D_±(1)=0, grouping children by their actual adjacent addresses gives
\[
H_\pm(2M+1)=\frac12H_\pm(M)+\frac12B(M)-R_\pm(M),\quad
R_\pm(M)=\sum_{m\le M}\frac{D_\pm(2m+1)}{(2m)(2m+1)}.
\]
The correction is nonnegative and uniformly summable, bounded by sum 1/[2m(2m+1)] = 1−log2 (or simply <1). No assumption of independence or fair labels is made.

Consequently each *one-direction* full adjacent discrepancy bank is harmonically summable iff the birth bank E is harmonically summable. For the forward implication rearrange to bound B(M)≤2H_\pm(2M+1)+2R_\pm(M), uniformly when H_\pm is bounded. For the reverse if B(M)≤B_* then H_\pm(2M+1)≤(H_\pm(M)+B_*)/2; starting H_\pm(1)=0 and induction on dyadic full levels yields H_\pm(N)≤B_* for every N. In the finite-mass case H_\pm(∞)=B(∞)−2R_\pm(∞) exactly.

**Imported Principia equivalence.** Its pinned theorem says summability of failures in either fixed direction between A(u)=1+729u and B(u)=2+729u is equivalent to full Collatz. The fixed adjacent subbank is exactly a restriction of D_+ or D_-, with u^-1≤730/(1+729u) for u≥1. Thus each one-direction adjacent harmonic summability implies the corresponding pinned hypothesis. Conversely if Collatz holds, f is constant and all these charges are zero. We obtain a new equivalent target: the harmonic sum of the born-middle discrepancies E(m) is finite. This formulation removes inherited discrepancies with exact factor1/2 and separates truly new semantic cases.

It does not prove that births have finite charge. A born bad middle has both dyadic neighbors reaching 1, while a born good middle has both neighbors not reaching 1. Either type creates two directional failures. A short pair-prefix merger atlas only removes some such cases, and a no-return seed bound cannot be transferred here without an incoming-load argument. The needed new estimate is directly on these literal three-site births or a bounded harmonic map from them to the known summable no-return bank. This is an equivalent reduction and an exact price ledger, not a new unrestricted Collatz proof.
