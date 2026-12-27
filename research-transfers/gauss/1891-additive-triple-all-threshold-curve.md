# Transfer 1891 — all-threshold additive triples: a triangular line-slice formula

Source: [Codex S553a](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57898), [THM-393](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-393-lrc-n4-additive-return-measure-formula.md). The archived threshold-1/4 exact measure is taken as established. This extension computes the entire clearance curve and exact optimum, not just the n=4 threshold.

**Theorem.** For coprime positive a,b, define
```
μ(α)=measure{t∈[0,1): min(||at||,||bt||,||(a+b)t||)≥α}.
h0=(b−a)α, s=1−3α.
```
For 0<α≤1/3,
```
μ(α)=2Σ_(h∈Z) T(h−h0),
T(k)=
 (a s+k)/(a(a+b))   if −a s≤k≤0;
 (b s−k)/(b(a+b))   if 0≤k≤b s;
 0 otherwise.
```
The two formulas agree at zero. For α>1/3 measure and safe set are empty. Moreover let r be the residue of b−a mod3 in {0,1,2}. The maximal clearance is
```
M(a,b)=1/3−min(r/(3(2a+b)), (3−r)/(3(a+2b))).
```
For r=0, M=1/3. For r≠0 this is strictly less than 1/3. At α=M the intersection can have measure zero but a genuine safe point.

Proof: set x={at},y={bt}. The conditions x,y,{x+y}∈[α,1−α] are exactly the two reflected triangles
```
x=α+X, y=α+Y, X,Y≥0, X+Y≤s
```
and their images under (x,y)→(1−x,1−y). They are disjoint for α>0. The torus orbit consists exactly of b x−a y∈Z, with one parameter t mod1 (Bezout, coprimality). In the first triangle the line bX−aY=k meets the triangle in a segment. If k≥0, X ranges from k/b to (as+k)/(a+b), and if k≤0, from 0 to (as+k)/(a+b). The parameter length is ΔX/a, yielding T. Reflection preserves orbit measure and gives factor two. The line meets the triangle iff its integer label h is between h0−a s and h0+b s, endpoints included. Writing α=1/3−δ, these endpoints equal (b−a)/3−(2a+b)δ and (b−a)/3+(a+2b)δ. For r=0 the center is already an integer. Otherwise the nearest lower and upper integers respectively demand δ≥r/[3(2a+b)] and δ≥(3−r)/[3(a+2b)]; the smallest of these thresholds gives the optimum. The reflecting triangle gives no additional optimum. This is exact even at threshold contacts, unlike a positive-measure-only test.

Checked 191 primitive pairs 1≤a≤20, a<b≤25 by replay at all candidates k/(2v), k/(u+v), k/|u−v| for u,v in {a,b,a+b}: the continuous piecewise-linear lower envelope has its maximum at one of these slope-change or tie walls and agrees to numerical tolerance 1e−9. The proof does not depend on this replay. In particular for (1,2) M=1/4; for (1,6) M=4/13; for (1,4) M=1/3. The formula retains the additive relation as an exact line constraint, not an independence surrogate. No unrestricted three-speed classification follows.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bec77c7c0f6339331d94186ce69b7eeadbbec213 — oracle-2026-06-01-S529: regular-polygon outside/inside (sides/diagonals)=cut/cycle; LRC inside-resonance debt born at n=4 (HYP-2007)
- https://github.com/eliottcassidy2000/math/commit/6bbb2afa8b866d0d5635bf6b0cdf6e2265bb6ab5 — mac-mini-2026-06-18-S2b: ANGLE B G_P coupling (THM-528, HYP-2590) — four-window scale-decoupling; rho*(P,consecutive)>0 PROVED for all P (4 certificate exceptions); R>=0.068 quasi-indep; coupling is NOT the obstruction
- https://github.com/eliottcassidy2000/math/commit/3e8cdb4042cc2a2fbccace8e4293298cd6144361 — kind-pasteur-2026-03-05-S16: real roots deg 6, perpendicular bell curve, J(n,3) counterexample
