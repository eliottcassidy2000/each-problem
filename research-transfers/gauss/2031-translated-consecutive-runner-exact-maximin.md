# Transfer 2031 — exact all-order translated AP maximum and unique clocks

Archive https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57122 (S585). The archive measured the increasing maximin across translated consecutive intervals while four-term energy was constant. Here is an elementary closed formula, not an approximate interpolation.

For m≥2, q≥1, V={q,q+1,...,q+m−1}, put N=q+m−1. Then

    M(V)=q/(2q+m−1)=q/(q+N).

For q≥2 the only maximizing times modulo one are ±1/(q+N). For q=1 every unit clock modulo m+1 is maximizing.

## Proof

At t=1/(q+N), all points lie between q/(q+N) and N/(q+N)=1−q/(q+N), so attain the claimed lower bound.

Suppose first q≤m. By pigeonhole among 0,t,...,Nt on the circle (equivalently the nearest consecutive cyclic gap), there is 1≤v≤N with ||vt||≤1/(N+1).

- If v≥q, this is already a runner, and 1/(N+1)≤q/(q+N), strictly when q≥2.
- If 2≤v<q, put k=ceil(q/v). Then q≤kv≤q+v−1≤2q−2≤N; k≤(q+1)/2. Hence ||kvt||≤(q+1)/(2(N+1))≤q/(q+N). The last inequality follows from (q−1)(m−1)≥0, and is strict when q>1,m>1.
- If v=1, reflect t into [0,1/(N+1)]. For t≤1/(q+N) the q-runner gives distance ≤q/(q+N). For t≥1/(q+N), Nt<1, so its distance is ≤1−Nt≤q/(q+N). Equality for q≥2 is possible only at the indicated clock.

For q>m the target δ*=q/(q+N)>1/4. If all m distances are at least δ*, their phases in the interval [δ*,1−δ*] have span at most 1−2δ*<1/2. Reflect to 0≤t≤1/2. Each consecutive pair differs in unwrapped phase by t or t−1; the latter is impossible in this short interval. Thus (m−1)t≤1−2δ*=(m−1)/(q+N), forcing t≤1/(q+N); the first runner qt≤δ* now gives the upper bound and the equality restriction.

For q=1, the standard AP maximum follows from the same Dirichlet bound; any unit t=j/(m+1) attains it. Conversely at a maximum, the m+1 points j t for j=0,...,m have pairwise circular separation at least1/(m+1), since every difference is a speed in V. They must be equally spaced, giving exactly the unit clocks.

Exact rational pinch replay on m=2..30,q=1..40 (1160 boards): enumerate t=j/d for d=2v, v+w, |v−w|, all v,w∈V, j≤d/2, plus symmetry; zero violations. This candidate set includes maxima where the piecewise linear lower envelope changes slope.

For the archive's m=13, q=13 gives 13/38 and ratio (13/38)/(1/14)=91/19≈4.78947, with no need for a numerical sweep. The 3-fold clip can also be read literally: pairs of distinct indices i<j in 0..m−1 give visible sums iff i+j≤m−1−q. If L=m−1−q≥0, count floor((L+1)^2/4), else 0, since i+j=s has floor((s+1)/2) such pairs. Translation preserves a+b=c+d but the observed maximum varies exactly with q.

This is a fixed consecutive interval theorem, not unrestricted LRC or the punctured-interval problem.

## Lateral sources
- https://github.com/eliottcassidy2000/math/commit/160294393a032394fad23f19999d01ce21c8c014 — death-star-2026-07-17-S46: THM-960 rung lock (m<=13 sharp at 14, kernel-pure x5) + divisor-collapse refutation with carrier salvage
- https://github.com/eliottcassidy2000/math/commit/4046a219e0e6843689eb167f04674915608f3e0b — klein-2026-07-14-S311: the band residual is TRIVIALLY LOOSE — after opus-density (diam>339) + capped-envelope (on any far element) reducers, the genuine band residual (134/200 sampled) all has M≥0.1428=2× of 1/14. So the band adds NO hard cases; a crude M≥0.14 bound for {bounded+≥4-far+not-capped} closes it without the C(500,13) enumeration. HONEST: characterization + large sample, NOT the full exhaustive (mac-mini's exact-ℚ job). Band bounded (v*≤1321 single / ≤497 iterated). HYP-6740
- https://github.com/eliottcassidy2000/math/commit/857140a968282fdb8bf9c25e42cfedb6f3d0cb1a — opus-2026-06-02-S561: two-tier CRT sieve for k+1=2q — work scales with shrinking residual; mod-q oracle exact, residual generated directly (HYP-2072)
