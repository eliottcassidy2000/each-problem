# Transfer 2029 — exact signed three-term fold law beyond additive energy

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57101 (S583). The archived sample observes that the x,y,x+y fold suppresses good mass relative to independent phases. Here calculate its exact joint law.

Take x,y independent Haar on T, z=x+y mod1. Define bad B(t)=1_{||t||<δ}, 0<δ≤1/3, and D=B(x)+B(y)+B(z). Each pair is independent because the associated integral torus map to T² is unimodular. But triple bad has mass 3δ², not (2δ)³: in the square [-δ,δ]^2, the strip |x+y|<δ removes two triangles of area δ²/2. There is no positive wraparound gain in this range, since 2δ≤1−δ. Thus

    Pr(D=3)=3δ²,
    Pr(D=2)=3δ²,
    Pr(D=1)=6δ−15δ²,
    Pr(D=0)=(1−3δ)^2.

The signed left/right decomposition is also exact: condition on x,y both bad, each sign pair has probability 1/4. Opposite signs always give bad z; equal signs do so with probability 1/2. This is a genuine three-state boundary register; the pair marginals alone are indistinguishable from independent coordinates. In particular the good-mass deficit versus independent is

    (1−3δ)^2−(1−2δ)^3 = −3δ²+8δ³.

At N=14 it is −17/1372 (about −.01239). At N=6 it is −5/108 (about −.04630). These are the exact high-frequency independent-two-phase targets, not claims that arbitrary fixed integer runner triples have those probabilities. By the pair-phase Fourier argument of transfer 2024, along any sequence of positive u,v for which every nonzero ku+lv diverges in absolute value, the literal x=ut,y=vt,z=(u+v)t phases on a fixed open time interval converge to this model. Near small integer relations the conditional phase correction must be retained instead.

The entire D law is a concrete explanation of why translation-invariant four-term energy can forget three-site folds: pair moments agree perfectly, the third moment differs. This also connects to the seven-exterior overlap bank in transfer 2028, where higher depths allow overlap to hide unless one bounds binom(D,2) relative to D−1. No general circuit-freeness or LRC proof follows from the torus model.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86 — opus-2026-07-16-S328: close-out -- THM-897 (level-5 wall + triple beat lemma + the admissibility discovery) + HYP-7045 + session log
- https://github.com/eliottcassidy2000/math/commit/1efff7e7572b90573a3471f19840f9c61a608f5a — opus-2026-03-16-S90aq: tau_k^k = 1/(2-tau_k), trace triangle, universal zone
- https://github.com/eliottcassidy2000/math/commit/284ddeb4ecf786ecb23bbd51b9289f50924fc01b — mac-mini-2026-07-06-S16b: density-floor synthesis reflection + session log (finite skeleton of (G) complete; kps reply)
