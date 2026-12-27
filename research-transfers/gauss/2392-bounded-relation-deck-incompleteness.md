# Transfer 2392 — actual physical rows with identical arbitrary bounded relation deck and unequal cover

Source: https://github.com/eliottcassidy2000/math/commit/1b700113cad81fde04704b9dd87f099d1425266d (Codex S71 generated-word compatibility vs low-support relation code). We strengthen the warning: no fixed bound on integer relation coefficients suffices to identify the physical full-cover mass even with the same number of speeds and same entire relation-vector set in that box (not merely its A3 statistic).

**Theorem.** Given any positive integer H choose distinct d<e, both 1 mod7 and greater than H. Put E_d(N)={0,1,d,N,N^2,N^3,N^4}, E_e(N) analogously. For all sufficiently large integer N, every relation of the nonzero entries with coefficients in [-H,H] is trivial in both rows, yet p0 of the second is strictly greater than the first. Concrete H=2 witness: d=8,e=15,N=1,300,000. This is a proof by exact separation bounds; no enumeration of the enormous physical phase grid is necessary.

Proof. For the relation claim, the pair 1,d has no bounded relation because d>H. If a highest N^j occurs with nonzero coefficient, its magnitude >=N^j while the smaller terms have total <=H(1+d+N+...+N^(j-1))<N^j for N>2H(e+2)+2. Zero inclusion only adds the same irrelevant zero coordinate in both decks. 

For the mass, consider the base phases (x,dx), anchored zero, and four independent uniform shifts. Since 1,d are coprime and congruent mod7, Transfer 2387 gives diagonal mass D=1/7+6/(7d), P00=D/7. The probability of hitting two distinct nonzero labels (miss depth4) is 1-2/7-D+2P00=30/49(1-1/d). Four further labels can hit all six inner sectors only if exactly four were missing; conditional success is 4!/7^4. Thus
P_inf(d)=720/117649*(1-1/d).
This formula already shows the identical short-relation code does not identify the generated product word.

The arithmetic physical row converges to exactly this mixed model: write uniform x in base N, with independent uniform digits. Each of x,{Nx},...,{N^4x} is approximated by its first digit divided by N with error <1/N. Replace each digit grid cell by an independent uniform variable within that same cell, obtaining five independent uniform phases coupled within 1/N of their physical counterparts. The base d*x differs from d times the coupled x by <=d/N on the circle. A label discrepancy requires the coupled phase to be within d/N (or 1/N) of a 1/7 wall; each coupled phase including d*x is marginally uniform. Union bound yields a full named-label TV error <=14(d+5)/N. Hence physical cover difference is positive when N > 14(d+e+10)/(P_inf(e)-P_inf(d)), and the relation condition also holds. For d=8,e=15, P_inf(e)-P_inf(d)=42/117649, so the first threshold is 1,294,139. The stated N meets both inequalities. 
```python
from fractions import Fraction as F
d,e,H,N=8,15,2,1300000
P=lambda d:F(720,117649)*(1-F(1,d))
assert P(e)-P(d)==F(42,117649)
assert P(e)-P(d)>F(14*(d+e+10),N)
assert N>2*H*(e+2)+2
```
This proves a physical finite-observer obstruction, not that these small cover masses threaten the LRC cap. The short relation bank can still be useful for bounding a tail; it cannot be a lossless compatibility classifier.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/866fe560d1a9af167247c48891a5badc47684ffb — opus-2026-03-25-S354: session close — unified HTML paper
- https://github.com/eliottcassidy2000/math/commit/91ba8fcc5ac6609c0af42f92eb82c890cbf38a50 — kind-pasteur-2026-03-16-S116n32: session close — VS fixed point, Bernoulli chain, sigma-phi uniqueness
- https://github.com/eliottcassidy2000/math/commit/c10ce99ee6ecd953ed1507f2c5f3979c72222cd4 — klein-2026-06-29-S7: reference reflection -- polysemous constants (2,n,7,14,28,6,3): arithmetic vs dimensional roles, BRIDGE/TRAP/HOMONYM taxonomy + the persistence test; pointer f
The unified paper, fixed-point Bernoulli chain and polysemous-constant audit all warn against substituting a numerical proxy for the literal generated occupancy word. Peer: the fixed score fiber contains all endpoint register values, so an analogous finite observer can miss full directed path data (https://app.slack.com/archives/C0CR5PHT4LR/p1798414986286469).