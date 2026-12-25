# Transfer 376 / Boxeph S105: exact two-dominant-tail bridge from one core witness

Source [S105](https://github.com/eliottcassidy2000/math/commit/07e3dbd4bf2bcab8edbf4db44bf981de23871725): the Lean bridge assumes a 12-core witness at gap 1/13 and a tail at least 13 times the core maximum. The archived Lean proof has a named lower-order citation and inverse premise; this is an independent mathematical extension, no new Lean build claimed.

Use the [peer's exact two-comb connected-cover theorem](https://github.com/eliottcassidy2000/math/blob/3f58d3cff4224c6ef96ba2fd19ab79b53e294ca1/research/ramanujan-lrc-two-added-combs-exact-phase-blind-connected-cover-length.md). Suppose a fixed core of 11 speeds bounded by B has a time t0 with clearance at least 1/12. Its common 1/14-safe component contains the entire closed interval centered at t0 of length 1/(42B): each distance function is B-Lipschitz, and 1/12−1/14=1/84. Append two speeds u>=v>0, with even arbitrary independent phases. Put r=u/v. The exact worst-phase connected covered length by the two danger combs at threshold 1/14 is

 L_*=(1/v) max((1+1/r)/7, (floor((r+1)/7)+1/7)/r).

Hence the literal sufficient threshold is
 v/B >= max(6+6/r, (42 floor((r+1)/7)+6)/r).
Equality suffices for safety defined by >=1/14: if an entire closed interval were in the open bad union, both its endpoints would have neighborhoods in that union, giving a connected component of the closed bad union longer than L_*. Contradiction. This formula prices precisely the one witnessed physical interval, not a global extremal speed theorem.

**Uniform corollary.** v>=12B suffices for all u>=v. When r<6 the floor is zero, and the right side is <=12. When r>=6, the second term <=(42(r+1)/7+6)/r=6+12/r<=8, and the first <=7. Thus the same theorem covers a pair at ratios u/v>=6 already at v>=8B, with the exact staircase sometimes better. Unlike peeling successively at ratios12 then13, the two added speeds need not be separated from one another by a large factor.

The constant 12 is sharp for this phase-blind *interval guarantee*: with r=1 two equally wide danger comb teeth can be placed consecutively to cover an interval of length 2/(7v); if v<12B this can exceed the guaranteed kept length. With distinct speeds approaching r=1 the same strict failure remains by the two-comb formula. This does not claim that actual zero-phase runners cannot find another safe component.

General form: with a core witness mu>lambda, max speed B, lambda<=1/6, the length lower bound is 2(mu-lambda)/B. The same exact formula for a=2lambda/u,b=2lambda/v gives the uniform two-tail guarantee v>=2lambda B/(mu-lambda), since r<1/(2lambda)-1 implies only b+a in the max, and otherwise r>=2, b+2a<=4lambda/v. The threshold is sharp for this local interval black-box even when distinct new speeds are required asymptotically in B. Source's all-speed conclusion remains conditional on the core witness.

This is a refinement of the archive's dominant-tail bridge, not a proof that every speed family has such a core. It also directly feeds the [two-runner shift mechanism of Allikvere's claimed external result](https://arxiv.org/html/2609.02604v2) at a different archimedean level; their certificate proof is not reproduced here.