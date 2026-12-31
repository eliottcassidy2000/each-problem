# KPS S2 transfer: two-band robust harmonic optimum in two candidates

Source [KPS S2](https://github.com/eliottcassidy2000/math/commit/15d1aac3ab33ec470edf14ef4f2deeaa93a4fee2), actual LRCHarmonicGate.lean and second_value_loose (range [a,24a] avoiding (11a,14a)). Instead of certifying just the first two harmonics this note optimizes over every possible time for a continuous speed band. It is intentionally a stronger safety requirement than checking a discrete subset, hence a lower-bound tool for a discrete bank rather than an upper bound on that bank.

## Theorem (two-band gate)

Normalize the first lower endpoint to 1. For real 2<=L<R<=B let
H = sup_{t>=0} min_{v in [1,L] union [R,B]} ||vt||.
For an integer m>=0 define
f(m)=min{1/(1+L), (m+1)/(1+B), (R-Lm)/(R+L), (R-(B-R)m)/(R+B)}.
Let
z=min{(BR-L)/(R+(B+2)L), (R-1)/(B+2-R)}.
Then H=max{f(floor z), f(ceil z)}. In particular an exact robust harmonic optimizer needs only two candidate integer labels, independent of the overall spread R. The formula permits a degenerate second band B=R.

Proof: since the entire first interval is safe at any positive tested margin h, its scaled image lies in one closed safe component [k+h,k+1-h]. Thus (L-1)t<=1-2h and t<1 as L>=2; its lower phase t therefore forces k=0. The other band likewise lies in a single component indexed by m>=0. For a fixed m, the feasible times are exactly
max(h,(m+h)/R) <= t <= min((1-h)/L,(m+1-h)/B).
All four pairwise lower/upper comparisons are necessary and sufficient. Rearranging them gives exactly h<=f(m). A positive h is always possible at m=0, t=1/(1+B); labels giving negative f can be ignored. The first term of f is constant, the second strictly increases, and the last two are nonincreasing. The second intersects the last two at the two respective displayed z values, so the lower envelope rises (possibly plateaus) until their earliest intersection and falls (possibly plateaus) afterwards. Its maximum over nonnegative integers is at one of the two adjacent labels. The positive optimum is attained by picking the displayed lower time bound. Rational band endpoints therefore give rational exact witnesses via integer arithmetic. For a general first endpoint a>0, divide all endpoints by a and scale the resulting time by 1/a.

Exact cross-multiplication check against all nonnegative labels m<=ceil(R/L)+1 for all integers L=2..15, R=L+1..100, B=R..R+20: 26,901 parameter triples agree.

## Consequences

1. For L=11,R=14,B=24 the crossing location z is less than 1, so checking m=0,1 suffices. The robust value is 2/25 at m=1 with t=2/25. This proves optimality of the archival two-harmonic gate on its entire continuum, not merely sufficiency. A strict subset can do better.
2. Fix L>=2 and width w>=0, let R tend to infinity and B=R+w. Then z=R/max(L+1,w+2)+O_{L,w}(1), so
H=1/max(L+1,w+2)+O_{L,w}(1/R).
The first-contact regime and far-band width regime exchange at w=L-1, not at a fixed denominator. Both upper bounds are direct: a safe time t has t>=h and (L-1)t,wt<=1-2h. The exact label formula proves the asymptotically matching lower bound.
3. For integer L,R,w, the first-band maximum 1/(L+1) occurs exactly if R mod (L+1) lies in {1,..,L-w}: the optimal time is forced to t=1/(L+1), and the second band must fit inside the same closed safe component. When w=L-1 only the single lane R=1 mod L+1 attains the limiting value exactly. If w>L-1 no such lane exists.
4. At any target h<=H, the displayed time interval is the literal robust window for that label. Keeping all such windows rather than only the peak yields data for subsequent spectator lifting; the formula does not presume a uniform distribution inside those windows.

## General finite band reduction

For finitely many bands [a_i,b_i], positive a_i, any margin h>0 forces each band's scaled image into one safe component m_i. If some width is positive, t <= 1/max_i(b_i-a_i) and there are finitely many label choices. For each choice the exact maximal candidate is min_{i,j}(a_i(m_j+1)-b_j m_i)/(a_i+b_j), restricted to positive values; the common time interval is determined by the largest lower and smallest upper endpoint. The two-band theorem removes the potentially large label bank by monotonicity.

## Connections

- [Opposed contacts](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37): every gate constraint is an opposed pair of literal band endpoints.
- [Gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md): switching the crossing changes the controlling label.
- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): the equality lane is a single exact residue fiber when widths tie.

[Ramanujan's adjacent-frequency beat obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798713253780179) establishes that an unconditioned covariance tariff cannot be used as a conditioned estimate on these windows. The preceding S18 transfer's Cantelli criterion was explicitly a GLOBAL-measure comparison (not such a conditional substitution); this theorem gives exact window lengths for comparison or for a future genuinely conditional beat calculation. The recent [Euclid continuous fixed-core extension](https://github.com/eliottcassidy2000/each-problem/commit/af8c47cecbb7bb2020bcda89cdf9fa9166cd1401) similarly exploits exact width rather than relying on arbitrary grids.

Status: proved continuous-band optimum, exact replay, not a fresh Lean compile, integer-bank tight classification or general LRC result.
