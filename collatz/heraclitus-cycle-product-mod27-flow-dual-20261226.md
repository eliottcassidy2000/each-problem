# Positive Collatz cycles: full mod-27 transport dual yields a stronger product cap

Extend [the L3 valuation-budget forced-gap](https://github.com/eliottcassidy2000/each-problem/commit/d8546ff6efef48873b39a709cfa26e3312ef1f10) and Hadamard/Euler/Parmenides's concurrent scalar and mod-three transport duals. Work in the regime k→∞, k/B→0, n/k→λ=log_2 3, for the distinct positive odd cycle vertices ≥B. This is a relaxed bank upper bound not an all-cycle exclusion.

For r in the 18 units mod27 and valuation j≥1, the eligible integer lane has density d_j=1/(54·2^j). Its actual next odd residue is v=(3r+1)2^(-j) mod27. A cycle's flows conserve every residue: Σ(1[v=s]−1[r=s])=0 for every s. For rational dual coefficients α,β>0, potentials γ_r set γ_26=0 and define
t(r,j)=α−βj+γ_v−γ_r.
As in the scalar positive-part bound, for any bank with total valuation n,
Σ(a−B)/k² ≥ α−β(n/k)−(1/2)Σ_{r,j} d_j[t(r,j)_+]²−o(1).
Proof: each selected a has (a−B)≥k t−[k t−(a−B)]_+; extend the subtractive sum to the full lanes. For every fixed active lane, periodic CRT summation gives d_j (k t)^2/2+O(k) for the ramp. All others vanish; flow terms cancel exactly. No probability or independence premise.

## Exact rational certificate

In order r=1,2,4,5,7,8,10,11,13,14,16,17,19,20,22,23,25 (26 has potential zero), take the following coefficients in units of 10^−6:
```
(alpha,beta,gamma...)=(16799273,6289355,15633045,8489110,15891143,18008746,22889982,9549614,13610232,12495265,9168480,19230300,22298239,2910922,18600786,5891380,11304068,20538885,25964016)
```
These were obtained by a numerical convex dual search, but the claimed lower bound uses only exact rational arithmetic. Since α+maxγ−minγ−7β = -1262196/10^6 <0, all j≥7 are inactive. The finite j≤6 bank has 51 strictly positive thresholds with these rounded coefficients. Exact evaluation gives penalty 23607529423403634/6912000000000000. Use λ<1.584962501 (certified by the usual positive odd-term log series, or the already pinned Plasma 2/3 log-ratio certificate). Then
```
α−βλ−penalty > 3.415439.
```
By applying the same inequality to the literal logarithmic losses g(a)=log(1+1/(3B))−log(1+1/(3a)) with all thresholds divided by 3B², the active range is O(k) and Taylor approximation yields the actual necessary inequality
```
log cycle product <= k log(1+1/(3B)) − (3.415439−o(1))*k²/(3B²).
```
The subtraction constant in units k²/B² is >1.1384796, compared with 0.5445321 for the six-class scalar relaxation and 0.6005459 for mod-three conservation. This is a rigorous dual certificate; numerical optimality or attainability is not claimed.

Standalone integer replay:
```python
from fractions import Fraction as Q
S=10**6
Y=[16799273,6289355,15633045,8489110,15891143,18008746,22889982,9549614,13610232,12495265,9168480,19230300,22298239,2910922,18600786,5891380,11304068,20538885,25964016]
R=[r for r in range(27) if r%3]
alpha,beta=map(lambda x: Q(x,S),Y[:2])
gamma=dict(zip(R,[Q(x,S) for x in Y[2:]]+[Q(0)]))
assert alpha+max(gamma.values())-min(gamma.values())-7*beta<0
pen=Q(0)
for j in range(1,7):
    for r in R:
        v=(3*r+1)*pow(pow(2,-1,27),j,27)%27
        t=max(Q(0),alpha-beta*j+gamma[v]-gamma[r])
        pen+=Q(1,108*2**j)*t*t
assert pen==Q(23607529423403634,6912000000000000)
assert alpha-beta*Q(1584962501,10**9)-pen>Q(3415439,10**6)
```
New burden: mod27 flow is necessary but not the named actual successor relation; no cycle ruled out uniformly.