# Transfer 1896 — the parity fold is a two-color conflict problem, with exact pair mass

Source: [Oracle S514](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58844). The archived split of LRC(14) into odd and even rails is conditional; each half visiting a safe time does not imply their joint time exists. This describes precisely what coupling is missing.

**Theorem.** At 0<α≤1/4 write t=(x+b)/2, x∈[0,1), b∈{0,1}. Even speeds 2w require ||wx||≥α, independently of b. For each odd speed v, declare it active at x if ||vx||<2α. Its mark r_v is the parity of the nearest integer to vx (unique while active). The lift b is bad for v iff it is active and b=r_v. Consequently on a time x passing all even conditions, the number of safe lifts is 2 if no odds are active, 1 if active marks are monochromatic, and 0 if there is a bicolored pair. The total safe time measure is half the integral of that number over the even-safe set.

Proof: vx=r+e with |e|≤1/2, and v(x+b)/2=(r+vb+e)/2. If r+vb is even then distance to an integer is |e|/2; if odd it is (1−|e|)/2≥1/4. Strict badness occurs exactly as stated since v is odd. Ties at |e|=1/2 cause no problem at α≤1/4. The map t→x=2t mod1 has two equally weighted lifts, giving the measure identity. If there is exactly one odd speed, every x in the even-safe set has at least one safe lift.

For two odd speeds a,b, divide by their odd gcd to get coprime odd A,B. Their opposite-color conflict probability over uniform x is exactly
```
P_conf = 8α² + (2/(AB))[
 B₂({1/2+α(B−A)})−B₂({1/2+α(B+A)})],
B₂(z)=z²−z+1/6.
```
Indeed put g(t)=1[||t||<α]. The two opposite-bad patterns are disjoint because α≤1/4. They have equal mass by exchanging t and t+1/2, so P_conf=2∫g(A t)g(B t+1/2)dt, with the gcd removed by periodicity. The Fourier coefficients of g are 2α at zero, sin(2παk)/(πk) otherwise. Matched frequencies are Bk and −Ak, and the half-turn factor is (−1)^k since A is odd. Multiply coefficients, combine positive and negative k, and use the elementary Bernoulli Fourier identity Σ_{k≥1} cos(2πkz)/k²=π²B₂({z}). Products are absolutely summable after matching; this calculation can also be justified by Fejér approximation in L². This yields exactly the stated expression and error ≤1/(2AB) from the range of B₂.

Replay: clipped 714 pair-phase charts for thresholds 1/n, 4≤n≤20 and odd a≤13,a<b≤19, matching the formula within 1e−9. An immediate sufficient condition is that the union of opposite-color pair events occupy less mass than the even-safe set. Conditional pair intersections on that actual set can be evaluated with the physical coupling of [Parmenides](https://github.com/eliottcassidy2000/each-problem/commit/fc51d2044842a7d7a17dd02104c0f330d887504e). The unconditional pair masses cannot be assumed to factor against that set. In particular no unrestricted n=14 proof follows; the marked two-color condition is exact and the remaining obstruction is a genuine joint cover.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8417cc32d712d457f9ab345d7780d0c20791e7c3 — opus-2026-03-16-S73c: Base-42 synthesis — HYP-1615-1621, Erdős-Straus corrections, T249-T251
- https://github.com/eliottcassidy2000/math/commit/6b8dcc03a789ad44d3a268d70829347ff956ed87 — codex-2026-05-31-S386: bridge lrc cycles to tournaments
- https://github.com/eliottcassidy2000/math/commit/bba3b4e582717d6d76768376fcddd87bcb56ddbb — opus-2026-04-02-S23: screenshot benchmark — 21 images, TIC beats PNG but loses to WebP/JXL
