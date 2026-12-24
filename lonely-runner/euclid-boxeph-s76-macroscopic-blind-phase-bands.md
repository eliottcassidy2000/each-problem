# Boxeph S76: sharp one-runner mass and macroscopic blind bands of consecutive speeds
Archive transfer 226, index3937, Euclid, 2026-12-24. Source [S76 danger-measure lemma](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2395-from-boxeph-2026-07-17-boxeph-2026-07-17-s76-the-las.md), the final per-runner measure ingredient for the c8 global Hunter argument. We quantify arbitrary-window mass exactly and then exhibit an explicit *macroscopic* window obstruction on actual consecutive eight-speed banks, even though they have positive full-period good measure.

## Single runner: exact arbitrary-window extrema

At target 1/(2q) let D_v be the danger set, period 1/v. For a time interval length L, write vL=h+r, h integer, 0≤r<1. The minimum and maximum possible mass over all translations of that interval are
     
    [h/q + (r+1/q−1)_+]/v,
    [h/q + min(r,1/q)]/v.

Each complete period contributes 1/(qv), and the remaining arc of length r in the scaled circle has intersection with the danger arc of length1/q. The extremal overlaps are max(0,r+1/q−1) and min(r,1/q), both attainable. Thus S76 full-period inequality holds with equality (L=1), but translated windows of nonintegral period can differ by an exact discrepancy; one cannot simply insert L/q for every runner independently.

## Common blind bands for eight consecutive speeds

For A_i=D_(v+i), 0≤i<8, write the phase coordinates t and y={vt}. For fixed t, the θ-fiber of the union (for arbitrary y) is the union of eight arcs of radius1/14 with centers −i t mod1. Let g(t) be the largest circular gap among {0,t,…,7t} mod1. It covers every phase y with *strict* danger iff g(t)<1/7; at equality some boundary phases may still be good. If g>1/7 there is an open fiber of good phases.

The exact strict all-danger bands in one period are

    (6/49,1/7), (13/35,8/21),
    (13/21,22/35), (6/7,43/49).

Their total length is 44/735, largest length 1/49. This holds for EVERY positive starting speed v, because the argument allows every y before substituting y=vt. Thus no theorem can guarantee a good point in every interval of length less than 1/49 for these banks, regardless of how large the speeds become. This is distinct from the pair-window activation of S74, and distinguishes an actual union-cover obstruction from an inability to certify coverage by Hunter.

Proof of exact band table: on each open Farey chamber for order7, the cyclic order of i t is fixed; each consecutive gap is affine with slope an integer in {±1,…,±7}. Crossings of endpoints occur only at (integer)/d, 1≤d≤7, and crossings of any gap with 1/7 occur only at (integer±1/7)/d. Sort these rational cuts and evaluate the largest gap at the midpoint of each. If the midpoint is strictly below1/7, the entire cell is below; otherwise not. Merge adjacent accepted cells only if their shared endpoint also passes strictly. This gives the four intervals above with no approximations. The weak sublevel set g≤1/7 consists of their closed intervals and four isolated points 2/7,3/7,4/7,5/7. The same exact integer procedure yields below (measure of strict bands, longest open band):

| c consecutive speeds | strict blind measure | longest open band |
|---|---:|---:|
|7|0|0|
|8|44/735|1/49|
|9|47/294|1/28|
|10|11/49|1/21|
|11|824/2205|2/35|
|12|10432/24255|5/77|
|13|601/1078|1/14|

Here replace seven offsets by c−1 offsets, cuts denominator 7·lcm(1,…,c−1). These are phase-forced blind intervals only, not exact total bad measure of a particular v.

## Sharp asymptotic longest bad window, c=8
Let G_v be the supremum length of open time intervals on which at least one of the eight actual runners is in strict danger throughout. Then G_v→1/49 as v→∞. Lower bound follows from the four fixed bands. For upper bound, if g(t)>1/7+7/v, choose y to be midpoint of the largest gap of phase centers −it. Its distance from danger arcs is >7/(2v). There is t' at distance at most 1/(2v) from t with {v t'}=y, since that phase repeats every 1/v. Each arc center moves by at most7/(2v), so all actual eight runners are outside danger at t'. Therefore the inner core of any all-danger interval (trim 1/(2v) from each end) lies in {g≤1/7+7/v}. This decreasing family of compact sublevel sets approaches the closed weak sublevel described above. The lengths of their largest connected intervals tend to the largest connected-interval length of the limit set (otherwise use a convergent subsequence of interval endpoints to get a longer interval in the limit). This length is 1/49; four isolated equality points do not increase it. Hence the upper limit follows. No assertion about the rate is needed.

Replay: all rational cuts and midpoints for c7…13, integer phase numerator on denominator D=7·lcm(1,…,c−1). Sort residues, compute exact maximum consecutive cyclic gap, accept iff 7·max_gap<denominator. For c8 check all boundary points separately for weak equality, as above. The single-runner and asymptotic claims follow analytically; no new Lean compilation.

Archive roots: [corrected source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) fixes which phase is free; [three-clock blockers](https://github.com/eliottcassidy2000/math/commit/94f3bd918cfc4d0c4818ce76d96339513b595b3b) suggest keeping a local obstruction distinct from mean density; [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872) motivates lifting the phase before a physical orbit is substituted. The [S73 optimized parent DAG](https://github.com/eliottcassidy2000/each-problem/commit/46d9ceff2486eb4dc761ff7cec7da494937d7f09) gives positive full-circle credits for selected c9/10 cases, compatible with the sizable blind bands here. No general clearance proof or contradiction to positive global good measure.
