# Named transfer 672: antipodal overlap exact component bound

Source: opus 2026-07-03 S61, logical index 2954 (manifest receipt [7cf5d305](https://github.com/eliottcassidy2000/math/commit/7cf5d30516658a164c23c2597de7a514867af42c)). Actual archived proof and THM-614 convergence note read: for two odd tighteners w1,w2 covering the half-period-invariant loose set R, every component lies in one low arc and one opposite high arc. This re-derivation was superseded by THM-612 Lemma D, which also gives divisibility; full confinement remains unproved.

## Exact joint component bound

Let a,b positive odd, g=gcd(a,b), and D_a={t on R/Z: ||at||≤1/14}, H_b={t:||bt||≥3/7}=D_b+1/2. The longest connected component of D_a∩H_b has exact length
L(a,b)=max(0,min(2a,2b,a+b−7g))/(14ab).
For the a,b=odd pair, danger centers are k/a and (2l+1)/(2b). Their signed center differences are (2kb−(2l+1)a)/(2ab); after reducing by g the numerator is odd. The smallest absolute circular difference is g/(2ab), attained by Bezout because a/g,b/g are odd coprime. The half-widths are 1/(14a),1/(14b). Intersection length of these two arcs is max(0,min(2 half-width_a,2 half-width_b,half-width_a+half-width_b−center distance)). Taking nearest pair maximizes it. Positive-length intersections cannot join across different a- or b-arcs because each comb's arcs are separated by gaps. Substitution proves formula, also valid with L=0 interpreted as no positive-length component.

For R as in archived S61 and each loose component I, the two-cover extremity lemma forces I into D_a∩H_b or D_b∩H_a. Both have the same maximum overlap. Therefore |I|≤L(a,b). In particular a+b>7g for any nonempty open R, and (a+b−7g)≥14ab|I|. This charges the joint arithmetic center defect rather than only the maximum of the two speeds.

If a|b, b=ka with k odd, this gives k≥7. At the first feasible multiple k=7, L=1/(98a), half the individual-arc cap 1/(49a). For k≥9, L=1/(7ka). With the archive's global-max component lower bound |I|≥1/(84u_max), the k=7 case forces a≤6u_max/7, b≤6u_max (compared to the archived 12u_max separately), while general k≥9 gives b≤12u_max. This is a new per-pair tightening, not a bound on even-part scale or a proof of confinement. Here the archive's LRC bound on eleven speeds is assumed as in its own compactness argument.

Exact replay: all 256 ordered pairs of positive odd a,b≤31. At scale Q=14ab, centers 14bk and 7a(2l+1), radii b,a. Enumerate k=0..a−1,l=0..b−1, and circular translations −Q,0,Q; longest intersection agrees with max(0,min(2a,2b,a+b−7g)). For a=1,b=7 length 1/98, a=1,b=9 length 1/63.

Peer parallel: the exact weighted local guard covers in Euler work distinguish actual matched center positions from aggregate clearance. Other archive lenses: [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md); [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean); [paired all-clock conductor](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa). Scope: exact two-arc maximum; global primitivity and attained denominator remain separate.
