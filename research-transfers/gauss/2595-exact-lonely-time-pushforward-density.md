# Transfer 2595 — The full lonely-time pushforward is an exact finite step density
Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69914 (S145 Borel/Baire/Haar carrier). Status: analytic elementary formula for any finite positive integer speed set.

Put f(t)=min_{v∈V}||vt||. It is continuous piecewise affine on the circle and never constant on a nontrivial interval (all tent slopes are nonzero). Split [0,1] into maximal linear segments J_i, slope ±w_i where w_i is one of the actual speeds, with endpoint values L_i<U_i. Then the Haar pushforward of uniform t by f has no atoms and has the explicit step density
ρ(y)=Σ_i (1/w_i)·1{L_i<y<U_i}.
Consequently for every h,
μ{t:f(t)>h}=Σ_i [U_i−max(h,L_i)]_+/w_i,
where [x]_+=max(x,0). In particular the ordinary strict Haar measure and closed-threshold measure are equal even at isolated equality points, because the level set is finite. Their topology differs: the closed set may have isolated points while the strict open set is empty. The formula separates this from a density computation.

Proof: change variable on each affine segment. Endpoints form a finite set of measure zero. A nonzero tent slope makes every level preimage within a segment at most one point, so there are no atoms; integrate the density for the tail formula. The resulting tail is continuous and piecewise affine with negative derivative −Σ_i1/w_i away from finite critical levels. The maximum M is a support endpoint, not a moment. For a peak at t_i, write positive left and right descent magnitudes L_i^*,R_i^*. With ε>0 smaller than the nearest lower critical level gap, the exact near-top mass is 
μ{f>M−ε}= ε Σ_(peaks i)(1/L_i^*+1/R_i^*).
This is a strict equality, not just the leading asymptotic. A single labeled peak with owners a,b contributes ε(1/a+1/b). This distinguishes a finite Baire boundary from a full density floor and supplies a direct local witness-width conversion to the Toeplitz bound in transfer 2586. It also explains why the current physical Collatz height cuts must retain the actual starting rail: a pushforward statistic counts values with multiplicity, not which named origin produced them.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6127017719cc22a32c4086f1647ef7d09b28f434 — Two-gap race flow: the piecewise linear slopes are the actual boundary speeds.
- https://github.com/eliottcassidy2000/math/commit/1439fdc4f0ed3c865f52a5ca0dcea95e8d315a8b — Sidon inequality and near-resonance count: a positive arc-count can certify a mass bound without cancellation.
- https://github.com/eliottcassidy2000/math/commit/743b19cd69246e10b0b07c42328d3c80ca37a532 — Holdback staircase: named wrap events are the breakpoints of the finite density.
