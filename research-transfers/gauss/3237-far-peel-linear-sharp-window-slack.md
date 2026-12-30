# Transfer 3237 — linear simultaneous far peel and explicit slack root

Source [S30](https://github.com/eliottcassidy2000/math/commit/7eb3c5794c782e7b13b8bec460401ed29b8dec5b), named positive good-region peel and archive's V² scale. The following single-window proof avoids charging all components. For base speeds ≤V with known clearance h0 at t0, any desired h<h0 defines safe interval of length L=2(h0−h)/V by Lipschitz. On interval of length L, a speed w has danger mass ≤2hL+2h(1−2h)/w: exactly floor(wL) periods plus at most min({wL},2h) per remaining period, maximize the excess at {wL}=2h. For r far speeds w_i, safe mass in window ≥ (1−2rh)L−2h(1−2h)Σ1/w_i. Thus sufficient strict condition
(h0−h)(1−2rh)>h(1−2h) S, S=VΣ1/w_i.
The smaller root of
(2r+2S)h²−(1+2rh0+S)h+h0=0
is the guaranteed clearance (take strict h below it and continuity/compactness on period). For S>0 and h0<1/2, this root lies at or below min(h0,1/(2r)). This gives a reciprocal-weight slack-preserving tower instead of mandatory halving. Actual interval may retain more safe mass; this is a sufficient ledger, not universal optimality.

For 13 active speeds split r≤6 far and 13−r base, invoke the archived LRCUpTo13 citation h0=1/(14−r). At h=1/14, L=r/[7(14−r)V]. If all w_i≥W, sufficient W/V>6(14−r)/(7−r). Exact thresholds r1..6: 13, 72/5, 33/2, 20, 27,48. In particular six arbitrary fast runners clear above 48V, far below the crude threshold obtained by using the worst margin 1/182 at every base size. No full LRC14 claim: a mixed family may have no qualifying ratio cut. This is on-paper theorem from the cited smaller-arity result, not a compiled Lean patch.

Length-extensionality used here is ordinary Lebesgue measure. The archive's rational Region API still needs its separately verified proof that the represented length agrees with that measure.