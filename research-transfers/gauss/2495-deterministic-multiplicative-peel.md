# Transfer 2495 — a deterministic multiplicative peeling inequality

Source https://github.com/eliottcassidy2000/math/commit/d0a5264c09dfb5e1f95dcfa2a7e6784cc22e7f36 (mac-mini S47 checkpoint), substantive close https://github.com/eliottcassidy2000/math/commit/3cb3179e91dc20901e9b916b1ac2c402e9f6762b . The archive's peel-to-finite-core analogy needs a quantitative physical step, not an assumed reduction to AP/GW. Here is an unconditional bound for adding any one tail.

For nonempty B of positive integer speeds let M0=M(B), V=max B. For any positive w,
  M(B∪{w}) ≥ M0 · w/(w+V).
Proof: choose a maximizing base time t0. Its margin function is V-Lipschitz, so throughout |t−t0|≤r=M0/(w+V) the base margin is at least M0−Vr=wr. The new runner has some point in this very interval with ||wt||≥wr: in phase space the interval has length 2wr≤1, and no connected arc of this length can lie strictly inside the open bad arc ||x||<wr of the same length. Hence both margins reach at least wr simultaneously. No equidistribution, independence, or bounded base needed.

This lower bound is already sharp for B={a}, w=ka with positive even k. After normalizing a=1, outside |t−1/2|≤1/[2(k+1)] the original runner is below k/[2(k+1)]. Inside, k t is within k/[2(k+1)] of the integer k/2, so the new runner is at most the same value. Thus equality holds. This is sharp as a universal two-speed-based inequality, not necessarily sharp for a fixed larger base.

Iterate over sorted added w_j with V_(j−1)=max(B,w1,...,w_(j−1)). Then M(final)≥M0∏w_j/(w_j+V_(j−1)). In particular, if a b-speed base has known M0≥1/(b+1), and each w_j≥(b+j)V_(j−1), the product telescopes to ≥1/(b+r+1). For b=12, h=1/14 this requires only that the one extra speed satisfy w≥13V; conditional on the cited lower-size bound, that branch is done by elementary interval geometry. Its complement is still unbounded under joint dilations and may contain arbitrary nonseparated shapes.

A sharper per-instance gate exploits the actual base peak phases: for target h<M0, the exact safe component around t0 is [t0−L,t0+R] with L=min_v({vt0}−h)/v, R=min_v(1−h−{vt0})/v. If L+R≥2h/w some point survives the tail, since its single unsafe components have exactly that width. Selecting the longest *physical* base interval improves the universal ratio without assuming a sum-of-speeds bound. No classification of the residual core is claimed.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/12565e4a6f488183d101dd0c7ad0a937fa6d943c — recursive nesting: scalar updates must preserve the actual insertion context
- https://github.com/eliottcassidy2000/math/commit/26552329ecdb65b83b9be948a3f7bdf26d4ac951 — lower-size citation audit: the theorem remains conditional on that base if needed
- https://github.com/eliottcassidy2000/math/commit/a1ae156eb657e01dc22a32a1c636858a8ec3b2c5 — detuned dispatch: exploit a concrete interval before invoking an analytic surrogate
