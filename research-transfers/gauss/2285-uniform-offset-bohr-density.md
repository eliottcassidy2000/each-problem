# Transfer 2285 — Uniform offset largest-gap density without bounded spread

Source: https://github.com/eliottcassidy2000/math/commit/5910550b8ee302b963e8882415980c520d2e1714 (THM-527, HYP-2586). The archive isolates universal positivity of inf μ(E) for the maximum circular gap >2/7, but treats the bottleneck as bounded spread. A Bohr collision directly gives an unconditional (very small) floor for every integer offset shape.

## Theorem
Let E be any k distinct integer offsets (k≥1), with arbitrary magnitude. Then
 μ(E)=measure{x: max circular gap of {e x mod1:e∈E}>2/7} ≥ 3^(−(k−1)).
No bound on maxE, no primitivity, and no equidistribution are needed.

Proof: translate E by subtracting its minimum; all circular gaps are unchanged. Assume 0∈E. Push forward uniform x to the (k−1)-torus of other offsets. Partition that torus into 3^(k−1) half-open boxes of side1/3. Two independent times in the same box have every coordinate difference strictly less than 1/3 in circular norm. Probability of this event ≥3^−(k−1) by Cauchy–Schwarz, and their difference is uniform on the circle. Thus on a set of at least this measure, every offset point lies within circular distance <1/3 of zero. They all fit in an open arc of length2/3, leaving a complementary gap ≥1/3>2/7. This proves the result. A product tent yields the same lower bound with a positive resonance sum, as in transfer 2276. More generally for a required gap >g, choose N with 2/N≤1−g and a strict coordinate ball; if equality, all points strictly inside the arc still leave gap >g. For k=13 the stated lower bound is 3^−12, not the archive's conjectured sharp minimum. The shape-only infimum positivity is closed, but the more difficult coupled intersection ρ*(P,E) may in principle vanish if G_P excludes that particular Bohr bank. One cannot replace it by μ(E)L(P) without quantitative coupling.

This provides a globally uniform floor on μ which does not prove a sharp spread-discrepancy bound, AP extremality, or LRC(14). It is a genuine separation of shape-only positivity from alignment.

## Three archive lenses
- https://github.com/eliottcassidy2000/math/commit/3d31c65952e5e8b474c90aafcd64b626757551f5 — death-star-2026-07-07-S3: reflection + session log (goodSet bridge -> witnessG2 chain, hlarge pure-cluster floor)
- https://github.com/eliottcassidy2000/math/commit/a0d70d97e916968dcf54939828d01c80566108f6 — death-star-2026-07-16-S34: THM-938 + THM-939 close-out (session log, INDEX confirm, backlog)
- https://github.com/eliottcassidy2000/math/commit/395f246e397971b0c310dfa75b069ce6da447ef7 — opus-2026-03-07-S33: session close — THM-063 trivariate GF, reduced polynomial, null space
The pure-cluster witness bridge and entry fee both separate a local condition from the final reduction; the trivariate generating function separates number of coordinates from named support. The Bohr collision treats the occupied box bank rather than the magnitude of a slope.
