# Transfer 604 — exact two-killer beat discrepancy, not measure collapse

Source: [KPS S128c54](https://github.com/eliottcassidy2000/math/commit/bbea064b8e582783723e995b27c6069c4f964142) correctly distinguishes discrepancy from total measure for near-equal killers, but its assertion that the overlap always equals 1/49 in the reported grid and its fitted coefficient q≈.016/d need exact refinement. We prove the beat constant with a finite-speed error rather than extrapolating that fitted law.

Let v<w be positive integers, d=w−v, g=gcd(v,w), a=v/g, c=w/g. Put b=1/7 (bad interval length at target 1/14), f(x)=1_{||x||<b/2}. Denote overlap I=∫_0^1 f(vt)f(wt)dt and safe indicator S(t)=(1−f(vt))(1−f(wt)). For a periodic integrable function U define q(U) as the maximum minus minimum of the primitive of U−mean(U), over one full period. It is also the maximum absolute centered integral over circular intervals. The pair safe-density discrepancy is q(S).

## 1. Exact measure (the generic value is not always exact)

With periodic Bernoulli polynomial B2(x)={x}²−{x}+1/6,
I=b²+[B2((a−c)/14)−B2((a+c)/14)]/(ac).

Proof: f has Fourier coefficients f̂(0)=b and f̂(k)=sin(πkb)/(πk). The overlap integral keeps only resonant frequencies ck and −ak, so the two cosine sums obtained from the product of sines are the B2 difference above. The series converges absolutely after the product (Cauchy or direct k^−2 bound). The correction has absolute value ≤1/(4ac); it is **exactly zero iff 7 divides a or c**, since B2 values agree only for equal or opposite fractional arguments. Thus safe measure 1−2/7+I is asymptotically generic for v→∞ with fixed d, but not identically 36/49. Example v=100,w=101 has overlap 361/17675. The literal small pair v=1,w=2 has overlap 1/14. This pins down the error in the archived exact-equality assertion while preserving its no-collapse insight.

## 2. Exact envelope: the slow beat

Define T(x)=(b−||x||)_+. This is the length of intersection of two bad arcs of length b whose centers differ by x. The slow averaged overlap is T(dt), not an independent Bernoulli approximation. Its mean equals b² by triangular area. The positive part of T−b² has support ||x||<b(1−b) and triangular height b(1−b). Its integral is b²(1−b)². There is one positive interval modulo each beat period; therefore the oscillation of the centered primitive is exactly

q(T(dt))=b²(1−b)²/d = 36/(2401d).

## 3. Endpoint Bernoulli control, sharp uniform asymptotic

Set m=(v+w)/2. The physical overlap is zero unless |dt−k|<b for a unique integer k. On that beat strip put ℓ=b−|dt−k| and x±=mt−k/2±ℓ/2. Away from endpoints the overlap indicator equals floor(x+)−floor(x−), and thus its difference from T(dt)=ℓ is {x−}−{x+}. On either affine half of the strip, x− and x+ have slopes v,w in some order. Let J be the periodic primitive of {x}−1/2, chosen centered with |J|≤1/16; specifically J=B2/2−1/48. Then the primitive on a half-strip of overlap minus T is J(x−)/s−−J(x+)/s+, where s± are the two slopes.

At a strip entrance or exit, ℓ=0 so x+=x−. The jump of that primitive against the zero primitive off-strip has magnitude ≤d/(16vw). At the central kink slopes exchange, so the jump is ≤d/(8vw). In any interval of length at most 1/g there are at most d/g occurrences of each of these three boundary types (use a half-open convention at interval endpoints). Two external endpoint terms cost at most (1/8)(1/v+1/w) in total. Summing the jumps therefore bounds every uncentered overlap error integral on such an interval by

|∫(f(vt)f(wt)−T(dt)) dt|≤(1/8)(1/v+1/w)+d²/(4gvw).

To center by its mean add at most (1/g)|I−b²|≤g/(4vw) by §1. The two individual bad indicators each have exact discrepancy b(1−b)/speed, by integrating their rectangular mean-zero waveform. Both the actual pair and T(dt) are periodic of period 1/g (not necessarily minimal for T). Taking the difference of their centered integral maxima gives the final rigorous bound:

**|q(S)−36/(2401d)| ≤ (6/49+1/8)(1/v+1/w)+(d²/g+g)/(4vw).**

In particular d·q(S)→36/2401 as v→∞ with fixed d; more generally the conclusion holds if d=o(v^(2/3)) (a sufficient condition, not claimed necessary). This explains the archive's ~0.016 fit and supplies an explicit error; it does not assert every block with nearest difference>5 satisfies the BG-K criterion. For a known core good-set measure d_P and component count K_P, the actual BG-K sufficient inequality is
K_P*[36/(2401d)+the displayed error] < d_P*(1−2b+I).
All terms now exact or bounded for *two* killers, without assuming generic overlap.

## Replay

4,000 exact (v,d) pairs v=1..100, d=1..40, use literal half-open integer event intervals over the primitive period; every mean equals §1 and every discrepancy satisfies §3. Maximum observed ratio of error to the certified bound is 37944/97111. Large tests at v up to 10000 show d*q tending to .0149937526. The proof of the infinite limit is the endpoint estimate, not the samples.

## Cross-session lenses

- [opus S90bi prime torus helix / binary quasicrystal](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b): the fast common helix carries a separate beat phase; the exact slow triangular autocorrelation replaces a loose resonance metaphor.
- [codex S609 fixed Res27 bridge](https://github.com/eliottcassidy2000/math/commit/2898fd35689124e156ad8795512310d1f248ed31): retain the fixed resonance register (the reduced pair a,c) before deciding when the mean equals generic.
- [mac-mini S6 session start](https://github.com/eliottcassidy2000/math/commit/2c2c66f7f9bbf087990479cb2e0bd2748b916fe5) is the archive restart marker for rerunning an exact computation rather than carrying a prior fitted number forward.
- [Gauss's Fourier surplus](https://github.com/eliottcassidy2000/each-problem/commit/fa435f6fb2cf2073591dca9ded0d68a893e4ebdd) retains actual nonzero Fourier information, as this mean computation does at each pair relation. The named beat primitive and total measure remain distinct.

Next: for three or more clustered killers, average along the midpoint fast phase conditional on the offset vector. The average is the uncovered circular union of actual named offset arcs, piecewise affine; its centered primitive is the next object whose slope-switch endpoint charge should be quantified. This is not yet a uniform all-block or unrestricted Lonely Runner theorem.
