# Transfer 2299 — Close the cited k=5 resonance over every dilation

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54543 (Angle E, THM-527). That session identified a worst finite coupling of P={1,2,3,4,7,9,12,13} with E=2{0,..,4}, value 95/2548, threshold gap>2/7. We close the whole all-dilation family for this particular core:
[
\min_{g≥1}|G_P∩\{x:\maxgap(\{0,gx,2gx,3gx,4gx\})>2/7\}|=95/2548,
]
uniquely g=2. Here G_P is the 1/14-safe core.

Exact rational ledger. G_P is 18 intervals with endpoints divided by 45864:
(4095,4732),(5460,6084),(7308,7371),(7917,9828),(12285,12636),(13572,13860),(16380,17388),(17892,18837),(20748,20916),(24948,25116),(27027,27972),(28476,29484),(32004,32292),(33228,33579),(36036,37947),(38493,38556),(39780,40404),(41132,41769).
The AP5 gap-good set B is the five intervals (0,15),(24,30),(36,48),(54,60),(69,84), endpoints divided by 84; μ=9/14. Both are found by exact breakpoint integration: for G_P use (14j+1)/(14p),(14j+13)/(14p); for B use every j/84, which includes all order and threshold crossing fractions.

For g≥1 let F(t)=∫_0^t 1_B(s mod1)ds. Then ρ_g=(1/g)Σ(F(gb)−F(ga)) over the 18 core windows. Primitive F(t)−μt is periodic; its oscillation ≤μ(1−μ), since over any arc of length ℓ the surplus above μℓ is at most min((1−μ)ℓ, μ(1−ℓ)). Thus ρ_g≥μ|G_P|−18μ(1−μ)/g. The latter exceeds 95/2548 for g≥33. Finite exact replay for g=1..32 gives unique minimum at g=2:
```python
from fractions import Fraction as F
from math import floor
A=[(4095,4732),(5460,6084),(7308,7371),(7917,9828),(12285,12636),(13572,13860),(16380,17388),(17892,18837),(20748,20916),(24948,25116),(27027,27972),(28476,29484),(32004,32292),(33228,33579),(36036,37947),(38493,38556),(39780,40404),(41132,41769)]
A=[(F(a,45864),F(b,45864)) for a,b in A]
B=[(F(a,84),F(b,84)) for a,b in [(0,15),(24,30),(36,48),(54,60),(69,84)]]
mu=F(9,14)
def primitive(t):
    k=floor(t); u=t-k
    return k*mu+sum(max(0,min(u,b)-a) for a,b in B)
def rho(g):return sum(primitive(g*b)-primitive(g*a) for a,b in A)/g
vals=[rho(g) for g in range(1,33)]
assert min(vals)==F(95,2548) and vals.count(min(vals))==1 and vals[1]==min(vals)
assert mu*sum(b-a for a,b in A)-18*mu*(1-mu)/33>min(vals)
```
This removes the unbounded scaling variable from the actual historical worst row, not all possible cores or shapes. It uses the same periodic-primitive technique as the prior aligned fast block result, specialized to the archived witness rather than asserting uniform factorization.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ad8f3f9a54c9df3897f68e9ad29570ed70ad8e41 — klein-2026-07-07-S174: THM-653 (HYP-4981) -- tent-window composition: k=9 PROVED diam<=16 exhaustive (12869 shapes), k=10 diam<=10; diam floor -> k=11/12/13 diam 12/20/73; composit
- https://github.com/eliottcassidy2000/math/commit/eca69d305859831803f2d4f2dcb5e28674658281 — opus-2026-03-16-S90dr: 15=3*5 as ramified product — eigenvalue CRT decomposition, active quadratic fields at each n
- https://github.com/eliottcassidy2000/math/commit/a50693d7f34122ddf30fb113ebfb9729315d538a — klein-2026-07-06-S152: HYP-4711 escape families collapse to the MOAT -- AP conjugate witness M>=1/14 (verified 200/200); LRC(14) residual = one open object (single-scale moat); del
