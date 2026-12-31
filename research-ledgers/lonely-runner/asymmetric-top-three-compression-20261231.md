# Two-sided and harmonic top-three compression of the 12-speed strict-gap candidate
Transfer July 5 S6 (HYP-4112), actual [LRCPeelCompression.lean](https://github.com/eliottcassidy2000/math/blob/3ea8a1881b517acef9c8debb26ab224d15f7d634/04-computation/lean/TournamentH7/TournamentH7/LRCPeelCompression.lean) read through EOF. The source obtains w12<=24w11 from the 11-moving-speed floor 1/12. The argument below uses the same smaller-runner citation, specifically 10 and 11 moving speeds. It is not an unconditional LRC proof independent of that input, nor a Lean replay.

Let V be twelve distinct positive speeds w1<...<w12, h=2/25, and assume there is no phase of margin at least h. Set A=w10, B=w11, C=w12. Then
C < 48AB/(A+B), B < (44/3)A, and C < (1078/25)A.
In addition (1/B+1/C) > 3/(22A). The joint region is stronger than independent max-ratio bounds.

## Asymmetric window lemma
For any positive-speed family with largest speed X and second-largest Y, and a point of margin beta>h, let delta=beta-h. Its threshold-h safe closed interval through the point has length at least
L=delta/X + min(delta/Y,(1/2-h)/X).
At the point each speed's fractional coordinate is in [beta,1-beta]. The left/right distances to its h-good boundary sum to (1-2h)/v and each is >=delta/v. In particular the largest speed has one half-window >= (1/2-h)/X. All the others allow both half-windows >=delta/Y. The other side is always >=delta/X. This is the named asymmetric envelope, not a Lipschitz ball of one worst speed.

Apply to eleven smallest speeds using beta=1/12, delta=1/300, X=B,Y=A. If C alone covers that safe closed interval by its open bad comb, necessarily C L<2h=4/25 (a closed interval covered by a union of disjoint open bad components lies entirely in one component, whose length is exactly 2h/C). If the minimum in L is (1/2-h)/B, then C< (48/127) B, contradicting C>B. Thus L=delta/B+delta/A, and
C < 48AB/(A+B).
This automatically implies B<47A, already a top-three bound without the ten-runner citation.

## Two-gate window, and joint harmonic frontier
The smallest ten have margin >=1/11; a Lipschitz window of length L0=2(1/11-2/25)/A=6/(275A) is safe. Two open bad combs must cover that entire closed interval. For any speed W with x=W L0<=1, the bad mass in I is <=2h/W by injectivity of the interval mod one comb period (up to endpoints). For x>=1 it is <= (floor x+1)2h/W, hence fraction <=4h=8/25<1/2. For x>=4h=8/25 and x<=1 the bad fraction <=1/2 as well. Two relatively open subsets of a nondegenerate closed interval covering it and each having measure <=half cannot exist: equality would force disjointness (their intersection is relatively open, so nonempty means positive length), contradicting connectedness. Since C>B, B L0<8/25, giving B/A<44/3.

Combining with the first bound, C/A<48*(44/3)/(1+44/3)=2112/47<275/6, so CL0<1. Both speeds now have bad mass <=2h/W. A cover by the two relatively open sets has sum of lengths STRICTLY >L0 unless one covers all. If one covers all, its bad component length is strictly >L0, also giving the same inequality. Therefore 2h(1/B+1/C)>L0, or 1/B+1/C>3/(22A).

Let x=B/A, y=C/A. Then y<48x/(x+1) implies x>y/(48-y), and 1/x+1/y>3/22. Hence
3/22 < 1/x+1/y < (48-y)/y+1/y=(49-y)/y,
which yields y<1078/25=43.12. This is a strict bound (not asymptotic), versus combining the historic separate 24 and 44/3 bounds to get 352. The slanted frontier C/A<48x/(x+1) is useful even before imposing the two-gate condition. A tighter global bound would need actual positions of fast bad arcs and stronger slow-family marginals, not just their total available interval mass.

## Connections
- [Archive physical window coupling](https://github.com/eliottcassidy2000/math/commit/c10693a9478f93df9940661cb998d8f290fba791) preserves two distinct directions of a window.
- [Archive named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3) explains why one largest observer cannot price *both* boundaries at its minimum slack.
- [Archive pair race walls](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) suggests retaining the actual binding directions.
- [Peer strong-pair local forest](https://github.com/eliottcassidy2000/each-problem/commit/57f4c92558006121e88a2f9ad034e2c6e38e410c) buys back overlap from the union bound; this result uses the two largest marked complementary speeds and connectedness at exact equality.

All constants are rational and the inequalities proved above, without a finite speed census. As the gap hypothesis is stricter than absence of a 2/25-safe point, this constraint also applies at the AP tight case where relevant. No all-height second-value theorem.