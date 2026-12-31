# Exact directional local repair and first-window counterexample (S556o)

Source [oracle:2026-06-01:S556o](https://github.com/eliottcassidy2000/math/commit/ddb2b7415bd351facb3f7c9933efddd6c9df09d8), HYP-2062. The actual source's symmetric margin condition is sufficient for a small one-near repair, but its claimed iff and first-window conjecture are false. Here is the exact marked replacement.

Fix h in (0,1/2), positive integral speeds, and t0 with a nonempty set F of speeds already far. Write x_v={v t0}. The maximal connected component containing t0 in the intersection of the far constraints has left and right radii

    L=min_{v in F} (x_v-h)/v,
    R=min_{v in F} (1-h-x_v)/v.

Indeed each far runner's current safe interval has exactly those two first-boundary distances; intersect the intervals. If both endpoints are already at different walls, the component can be a singleton.

For a near speed w with x={w t0}, define first clearing distances in the positive/negative directions:

    x<h:       D_+=(h-x)/w,       D_-=(x+h)/w;
    x>1-h:     D_+=(1+h-x)/w,     D_-=(x-1+h)/w.

Both formulas include x=0 in the first branch, where D_+=D_-=h/w. The first safe interval of nonnegative distances in each direction is [D_±, D_±+(1-2h)/w], and subsequent intervals repeat by 1/w.

Consequently for exactly one near runner there is a full closed witness in the far component iff R>=D_+ or L>=D_-. The source's bound min(m_v/v) uses min(L,R), thereby losing the entire long direction. For multiple near runners, on each direction intersect the corresponding finite periodic interval unions with [0,R] or [0,L]. If the respective radius is <=1/max_{w near} w, every speed contributes at most its first interval; then the full test is simply max D_± <= min(radius, min(D_±+(1-2h)/w)). This is the exact one-dimensional LP regime (Helly number two for intervals), not a global LP once multiple periods can fit.

## Explicit failure of the symmetric iff

For n=4, h=1/4, speeds (1,2,4), t0=3/7, the sole near speed is 2 with x=6/7. Its outward distance is 3/56; the two far speeds give L=13/112 and R=1/112. The symmetric rule fails because 3/56>1/112. But the literal left repair t0-3/56=3/8 is closed-safe, and t=1/3 is strictly safe inside that same far component. Thus even an off-wall input can fail the symmetric test while succeeding directionally. The AP (1,2,3) at t0=1/3 is another counterexample to necessity, with the left perturbation to 1/4.

## First spreading window

For a speed bank with min speed a, no t in (0,h/a) is safe because its slowest speed is near. In particular any speed-1 bank has no safe t in (0,1/n), even when its actual maximum greatly exceeds 1/n. The source random-bank experiment sampled only from 2,...,54, omitting this obstruction by design. The non-AP example (1,2,4) has maximum 1/3, but no safe point in (0,1/4). In fact it is a special case of the exact geometric maximum.

The true universal *first-before-wrap* window at threshold h is exactly

    [h/a, (1-h)/V],  where V=max speed,

because each v t must lie in [h,1-h] without wrapping. It is nonempty iff V/a <= (1-h)/h, i.e. <=n-1 at the usual threshold. It has positive width iff strict inequality holds. This is a ratio criterion, not a general existence theorem, and after a wrap an entirely new cell must be checked. Closed endpoints and strict margin are distinct.

Three archive lenses: [opposed-contact slot transfer](https://github.com/eliottcassidy2000/math/commit/e2b43b0c1661fb85a810ab569c5878e86430be37), [gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [physical boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Compare the peer's [multi-apex exact candidate compiler](https://github.com/eliottcassidy2000/each-problem/commit/45ce529d0259f658bff20562dae75fc6083c937d) which retains opposing-contact signs; likewise the [fixed-core large spectator theorem](https://github.com/eliottcassidy2000/each-problem/commit/3653798d48f3109d25e986e2d9ad003c92bdb2e1) distinguishes the opposed slope registers. The directional repair is exact locally but does not guarantee that a favorable component exists for an arbitrary speed bank.
