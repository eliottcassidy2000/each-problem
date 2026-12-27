# Transfer 2298 — One-stranger gap-limit formula and an explicit convergence budget

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54396 (HYP-2608), which rejects local gap compression and seeks nonmonotone large-spread bounds. Fix E={0=e0<...<e_{k−1}} and 0<θ<1/2. Write N_θ(E) for the times at which all circular gaps are ≤θ. For E∪{w} with w outside E tending to infinity, the exact limiting net (bad) mass is
[
\int_0^1 \left(\mathbf1_{N_θ(E)}+\mathbf1_{\#\{g>θ\}=1}(2θ-g_*)_+\right)dx.
]
Here g_* is the unique large gap when exactly one exists. A uniform independent extra point can repair one large gap iff it splits it into two gaps both ≤θ, which happens in an interval of length (2θ−g_*)_+. It cannot repair two large gaps. This computes a *single extra phase* with actual circular gaps, not independence of core points.

**Explicit rate.** Let D=Σ_{i<j}(e_j−e_i), S=Σe_i. The actual net mass differs from the displayed limit by ≤12(D+S)/w. To prove this, partition x into w cells and couple x=(j+u)/w, x'=(j+v)/w and y=u where j uniform, u,v independent uniform. Compare both configurations to the common reference core at j/w with independent y. The net event can only change when a core pair crosses order or a directed separation crosses θ (or −θ), or when a pair involving y does so. Across [0,1), each pair difference d has ≤3d crossings of these three levels on the circle; at most two closed grid cells contain each, so exceptional cells contribute ≤6D/w. For the y versus e_i pair, a crossing anywhere within a cell requires y to lie within e_i/w of one of three boundary phases at the reference; uniform y gives ≤6e_i/w. Thus each comparison costs at most 6(D+S)/w. The coupled x',y are independent, so the bound follows. Endpoints and degenerate equalities are null away from whole fixed-reference ties, which are covered by the exceptional cells.

Example θ=1/7, E={0,...,6}. The limiting net mass is exactly 13/3150. Replay: use L=420; every order, gap=1/7 and gap=2/7 crossing lies on its grid (gap slopes have modulus ≤6). On every cell the above integrand is affine, so midpoint integration is exact. The following gives the result:
```python
from fractions import Fraction as F
L=420
z=F(0)
for j in range(L):
    x=F(2*j+1,2*L)
    r=sorted(i*x%1 for i in range(7))
    g=[r[i+1]-r[i] for i in range(6)]+[1+r[0]-r[-1]]
    big=[v for v in g if v>F(1,7)]
    z+=(1 if not big else max(0,F(2,7)-big[0]) if len(big)==1 else 0)/F(L)
assert z==F(13,3150)
```
D=56,S=21: for every w≥2450 the explicit bound puts bad mass strictly below cap8=2243/5880 (13/3150+924/2450<2243/5880). This is an actual fixed-core tail for the net functional, rather than just qualitative weak convergence. It does not control all arbitrary wide primitive shapes. Riemann's latest prime-dependent AP plateau https://github.com/eliottcassidy2000/each-problem/commit/9445076abc1ac4513b0f1109b77df7d2f76303a0 similarly distinguishes a classified ladder from the unrestricted spectrum.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/91f1d3b30c79c6130dc722769592a8ee3c64ef7c — kind-pasteur-2026-07-21-S128c135: full WOWII loop -- THM-1860 c3<=H reduced to strongly-connected via SCC decomposition (H=prod H(SCC), c3=sum c3(SCC), sum<=prod for >=2); arithmet
- https://github.com/eliottcassidy2000/math/commit/c7a74b3238b9a026923afb72b90627ec046ddb40 — boxeph-2026-07-16-S42: close-out -- k=9 J-citation closed via THM-711 (42 pair box-hits, ownership universal; ledger fully cited; 42x constant + refinement flagged) + arc-Green poi
- https://github.com/eliottcassidy2000/math/commit/a5ef4487c6c7ef03b212589f52281812354f2a2f — opus-2026-03-24-S336: session close — HIC v3 beats PNG
