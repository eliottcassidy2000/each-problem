# Transfer 247/5415: retain the distinct-speed harmonic budget

Index 4892 Klein July24 S418 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2811-from-klein-2026-07-24-klein-s418-unifying-the-3-mu.md). Archive compares counting, the one-over-length shortcut and literal final band width. The sharper primitive interval error from [transfer 230](https://github.com/eliottcassidy2000/each-problem/commit/ed657a74c1d6fd6027ce54522e0bbfa78324e1e9), together with *distinctness*, yields a tighter recursive cap with an exact stopping test.

For any core-safe interval of length l and k added speeds w_1<...<w_k with 2kh<1, if they cover the interval then
    (1−2kh) l ≤ 2h(1−2h) Σ 1/w_i ≤ 2h(1−2h) Σ_(j=0..k−1) 1/(w_1+j).
The first inequality uses the oscillation 2h(1−2h)/w of a periodic primitive of the centered band indicator. The second uses integer distinctness, not an independent or continuous approximation. Thus the largest permitted first stranger is the largest integer w satisfying the harmonic inequality; compute it by monotone binary search below the previous cap floor(k 2h(1−2h)/[(1−2kh)l]). The old cap minus k−1 always satisfies the harmonic inequality when positive, so at most k−1 downward tests suffice (all w+j then no larger than the old cap). At k=1 the formula agrees with the exact band-width cutoff 2h/l.

At h=1/14 use scaled gap length L=14l:
    (7−k)L ≤ 12 Σ_(j=0..k−1) 1/(w+j).
The initial caps across all consecutive cores for defects 1..5 become 52,54,87,103,148 (before distinctness 52,54,88,104,150). The more important savings come from repeating the charge at each newly restricted core and never scanning impossible final intervals. The next transfer reports the full independent census through defect five.

This preserves all structured strangers; it does not assume the three-distance heuristic or generic independence. At exact 2kh=1 the harmonic bound alone is vacuous; the [effective affine-template theorem](https://github.com/eliottcassidy2000/each-problem/commit/624f12359face1ffcc153f0942bb93e46c5521ee) handles that wall separately.
