# Transfer 2295 — Translated offset blocks have a random-orientation limit

Source https://github.com/eliottcassidy2000/math/commit/20704eb6db9d47890ca1865064d0c8ed5d336aed (Angle B/THM-536), especially the distinction between gap translation invariance and anchored sector coverage. Let q≥2, E finite nonnegative integer offsets, and C_q(a+E) the measure of times that all q sectors [j/q,(j+1)/q) are occupied by phases (a+e)x. Then for positive integer a,
[
|C_q(a+E)-\int_0^1 R_q(\{ex\}_{e∈E})dx|≤4q\sum_{e∈E} e/a,
]
where R_q(P) is the probability that an independent uniformly random rotation of the phase configuration P hits all q anchored sectors.

Proof: x=(j+u)/a with j uniform on 0,...,a−1 and u uniform on [0,1). The phases are e j/a+u+eu/a mod1. Relative to e j/a+u, a changed sector is possible only within e/a of a sector boundary; conditionally on j the latter has uniform phase, so the union probability is ≤2q Σe/a. To compare to independent rotation, take v independent uniform [0,1), x'=(j+v)/a. The phase ex'+u is within e/a of the same reference; identical union bound. This yields a fully quantitative fast-shift result even when E has strong internal correlations. It is not ordinary translation invariance.

The limiting rotation functional is exact from the named circular gaps. For gaps (l_i,r_i) in a lift to R, define I_i=(l_i,r_i−1/q) if r_i−l_i>1/q, empty otherwise. A missing sector occurs iff some translated sector start t+j/q lies in I_i. Thus
[
R_q(P)=1-q\,|\bigcup_i (I_i\bmod 1/q)|.
]
Keep the union modulo 1/q, not the sum of long-gap excesses. In particular when |P|=q, sort p_0<...<p_{q−1} in [0,1); then
[
R_q(P)=q(1/q-\operatorname{range}_{i}(p_i-i/q))_+.
]
To see this, first require p_0 in sector zero and all sorted translated (unwrapped) sites in consecutive sectors. Allowed rotations are the intersection of intervals [i/q−p_i,(i+1)/q−p_i), of the displayed length. The q cyclic shifts of the sector assignment are disjoint modulo1 up to null boundaries. Repeated points imply no full coverage at k=q.

This supplies an actual limiting measure for translated APs and arbitrary fixed E, neither the anchored AP value nor an iid point model. For dE+a with fixed d the same estimate uses d Σe. The arithmetic time bank of Riemann's https://github.com/eliottcassidy2000/each-problem/commit/f72501d1bbcf8257b24934015552e84fc5eb2287 similarly preserves literal phases; here the rotation union is the required extra register. No global cap claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/5cecfeb2611de6737f07636692c499d8d4dc7602 — opus-2026-03-14-S74: session close — cyclotomic dictionary, forbidden 3, 15 new hypotheses
- https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281 — opus-2026-03-16-S90dr: 15=3*5 as ramified product — eigenvalue CRT decomposition, active quadratic fields at each n
- https://github.com/eliottcassidy2000/math/commit/1f0971b9c8b8a2f0db5ddb0660111377921078d6 — death-star-2026-07-16-S19: THM-889 compact-core resonant-mode law (exact m* rationals; validated 1.03-1.09, peaks at n = ea exact; consecutive = coherent species; program-range fla
