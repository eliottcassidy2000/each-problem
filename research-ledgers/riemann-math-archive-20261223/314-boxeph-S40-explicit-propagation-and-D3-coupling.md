# Transfer 314/5047 — exact propagation sidecar and direct D3 margin transport

Source [boxeph S40: ledger seam 1](https://github.com/eliottcassidy2000/math/commit/b502adbe7e4268b85f91cdeb1c4dd33bcf32218b) fills the k=11 row using LEM-009 (0.4530 versus bar). The numerical row is useful, but two different observables must remain separate. This transfer supplies two elementary *explicit* finite certificates, one for the discrete seven-sector two-scale error and one for the continuous-arc D3 functional. Neither asserts unrestricted LRC14 or closes the remaining general tail strata.

## 1. Source audit

The [exact THM-727 reduction](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-727-two-scale-error-fourier-reduction-to-endpoint-sums.md) sums over nonzero signed frequencies. Its triangle bound contains 1/(2π²) times the sum over both signs. The S40 ledger instead inserts C_ell=Σ_{ell≥1}|sin(πell/7)|/ell² once, missing the conjugate half. With its *assumed* per-section U bound, the literal coefficient doubles from 0.2729 to 0.5458, before the lower-order remainder; this was already observed during transfer 302. Moreover [THM-887-uniform](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-887-uniform-maxS-and-affine-witness-coordinate.md) states the 0.8287 constant as the sum of cross-section maxima in an estimate of max|S|, not the per-section U bound used in the ledger. One cannot multiply these two formulas as if those were identical. No conclusion that the original numerical 3.4 threshold is false is made; the printed deduction does not establish it.

[LEM-009](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/LEM-009-block-outlier-decorrelation-limit.md) has a corrected member at D3=0.452986, bar=83549/252252. The family-specific margin exceeds 0.12; its global-minimizer assertion was disputed and scale corrections remain meaningful. Crucially D3 is a nonlinear moment observer on continuous uncovered length, whereas THM-727 measures the difference of discrete sector-hit probabilities. A bound for one is not automatically a consumption bound for the other. The following two estimates avoid that substitution.

## 2. Discrete sector error from an exact affine-periodic interval count

Fix a slow frame E0 of nonnegative integer offsets, partition [0,1] into cells I=(a,b) on which the set P of missing q-sector labels is constant for {ex}, e∈E0. Add one fast speed t and consider the frame E0∪{t}. Let R_s be the region where precisely s is still missing, and put
Err(w)=Σ_s ∫_{R_s} g_s(wx) dx,
g_s=1_[s/q,(s+1)/q)−1/q periodically.
This is precisely the THM-727 error in its convention q=7. The periodic primitive G_s of g_s has oscillation (q−1)/q², so on any single interval J,
|∫_J g_s(wx) dx|≤(q−1)/(q²w).
No Fourier normalization or omitted harmonic remains.

Within a slow cell:
- if |P|=1 (only s missing), R_s is the portion intersecting the periodic complement of sector s in phase tx;
- if |P|=2 (s and r), R_s occurs when tx fills r, R_r when tx fills s;
- every other P gives no R label.

For exact phase interval [α,β] of width less than one, the number of its periodic translates meeting I with positive length under the scaling t is
N(I,t;α,β)=ceil(tb−α)−floor(ta−β)−1.
This counts j with ta−β<j<tb−α, including partial left/right intervals without treating them as full. For the single-miss cell take [α,β]=[(s+1)/q,(s+q)/q], for two misses count [r/q,(r+1)/q] and [s/q,(s+1)/q]. Let N_t sum these counts over the appropriate cells. Split each R_s into the resulting intervals (overcount from splitting adjacent intervals is harmless). Then

**w|Err(w)| ≤ (q−1) N_t/q², for every positive integer w.**

Write μ_j for total slow-cell length with j missing labels, C_j their number, and D a common denominator of slow-cell endpoints. The formula gives the exact affine quasi-polynomial
N_(t+D)=N_t + D(μ_1+2μ_2).
Consequently N_t=tν+R_(t mod D), ν=μ_1+2μ_2≤2. The residual is computable by only D phase counts; the unconditional estimate N_t≤tν+2(C_1+2C_2) follows by interval counting. This produces a rigorous, *core-specific* far threshold from literal cell counts with an explicit residual. In the dominant-owner limit t→∞, q=7, the leading coefficient is at most 12/49=0.244898<0.2729, without using the faulty Fourier assembly. It does not imply uniform threshold at bounded t/slow diameter unless the residual is paid.

For these exact slow frames, the following table reports ν, max residual R and the least sufficient t from the inequality (6/49)(tν+R)≤0.2729t (assuming t is also largest):
| E0 | D | ν | R | sufficient t |
|---|---:|---:|---:|---:|
|0..5|420|29/30|727/30|20|
|0..6|420|51/70|2481/70|24|
|0,1,3,4,5,8|840|773/840|4129/140|23|
|0,2,4,6,8,10|840|29/30|727/15|39|

For any permitted margin δ on *this* Err statistic, take w>(q−1)N_t/(q²δ). 480 direct rational event-sweep checks over the four cores, t in {11,20,25,40,80,160}, and 20 w choices each between t and 7t, verify the bound, with largest observed quotient 0.28911 of the certified RHS. The theorem is deterministic, not a fit to those checks.

## 3. Continuous arc D3 transport without a ratio estimate

Let W(x,u) be the uncovered circle length after slow arcs from phases e_i x plus length 1/q arc from phase u. With at least one arc present, W≤M=1−1/q. When moving two phase vectors, the union length changes by at most the sum of their circular distances: a translated directed arc gains or loses at most its shift length on either side, and each union difference is contained in the union of such individual differences. Thus W has separate coordinate Lipschitz constants Σ|e_i| in x and 1 in u.

The archived third-moment bound with normalized z=W/M∈[0,1] can be written as a primal polynomial:
D3=E z + (E[z(1−z)])²/E[z²(1−z)] = sup_λ E F_λ(z),
F_λ(z)=1−(1−z)(1−λ z)².
In degenerate denominator cases the supremum convention is valid by the zero mixed moment. Every fixed λ gives a certified lower bound of D3; no stability estimate on its denominator is necessary. Take λ=3, F3 derivative 7−30z+27z², maximum absolute value 7 on [0,1].

For positive integer t, couple actual x=(j+v)/t (uniform j∈0..t−1, v∈[0,1]) with independent-chart y=(j+u)/t where u uniform independent of (j,v). Then y is uniform independent of fast phase v. E|x−y|=1/(3t), so
D3(actual E0∪{t}) ≥ E_(y,v) F3(W(y,v)/M) − 7 Σ|e_i|/(3Mt).
This directly transports one certified polynomial value on the moment observer, not the discrete Err. May choose other λ given a Lipschitz bound.

For the corrected AP₁₀+one point family, E_d=d{0,...,9}∪{p}, gcd(d,p)=1. Conditioning on y={dx}, fast coordinate {px} is a translated uniform d-grid by invertibility of p mod d. Couple it to independent uniform v by choosing v in the centered interval of length 1/d about its grid site. E circular distance is 1/(4d). Therefore
D3(E_d) ≥ E_(y,v) F3(W_block10(y,v)/M) − 7/(4Md).
Unlike a mere scale heuristic, this is uniform in position p, including arbitrarily large exterior or correlated interior p, and needs no outlier independence assumption. The gcd is essential.

## 4. Exact independent-chart certificate and explicit domains

Use q=7, M=6/7, block offsets 0..9. Midpoint grid Nx=4000, Nu=400. All arc lengths, endpoints, union and overlap measures are computed in integer units D=lcm(8000,800,7)=56000, with normalized W=W_integer/48000. The exact grid average of F3 is
G = 911348174417916859/1966080000000000000 = 0.4635356518...
Coordinate Lipschitz constants just proved imply an exact integral error at most
(7/M)(45/(4Nx)+1/(4Nu))=539/19200.
Thus independent-chart E F3≥856154574417916859/1966080000000000000 =0.4354627351..., exceeding bar by
δ=4308557148839030293039/41328967680000000000000 >0.10425.
This is conservative but unconditional. Grid error is certified in L1 over each rectangle, not observed numerically; no hidden pole or pointwise slope assumption.

- For every primitive AP₁₀+one point with d≥20, the conditional-grid bound 7/(4Md)=49/(24d) < δ, so D3≥bar. (At d=20 error 49/480≈0.10208.)
- For every p≥1176d, the first coupling with t=p, slow offsets d·[0..9], costs 7·45d/(3Mp)=122.5d/p < δ. Reflection about 9d/2 handles p<0 by p↦9d−p, since W and all moments are invariant under that reflection/translation.
- The remaining AP₁₀+point family is reduced explicitly to d≤19, 0≤p<1176d, distinct p and gcd(d,p)=1. Previous exact scans decide portions but this note does **not** claim to have checked the whole remainder. Nor does it establish that AP₁₀+point is the only bad family. The useful gain is a proof with uniform constants and an independent moment functional certificate, not a conjectural extremizer.

The exact midpoint calculation can be replayed with Python integer endpoint arithmetic (vectorize inner u loop if desired):
```python
from fractions import Fraction as F
from math import lcm
import numpy as np
Nx,Nu=4000,400; D=lcm(2*Nx,2*Nu,7); B=6*D//7
u=np.arange(1,2*Nu,2,dtype=np.int64)*(D//(2*Nu)); v=u+D//7
tot=0
for k in range(Nx):
    x=(2*k+1)*(D//(2*Nx))
    arcs=[]
    for e in range(10):
        a=e*x%D; b=a+D//7
        arcs.append((a,min(b,D)))
        if b>D: arcs.append((0,b-D))
    holes=[]; last=0
    for a,b in sorted(arcs):
        if a>last:holes.append((last,a))
        last=max(last,b)
    if last<D:holes.append((last,D))
    W=np.full(Nu,sum(b-a for a,b in holes),dtype=np.int64)
    for a,b in holes:
        W-=np.maximum(0,np.minimum(b,v)-np.maximum(a,u))
        W-=np.maximum(0,np.minimum(b,v-D)-np.maximum(a,u-D))
    tot+=int((B**3-(B-W)*(B-3*W)**2).sum())
G=F(tot,Nx*Nu*B**3)
assert G==F(911348174417916859,1966080000000000000)
delta=G-F(539,19200)-F(83549,252252)
assert F(49,480)<delta and F(245,2352)<delta
```
All per-row numerators fit signed 64-bit in this particular array size, and totals accumulate in Python ints.

## Archive and peer lenses

- [Monad-explorer S7 exact pair-grid LP](https://github.com/eliottcassidy2000/math/commit/411b0fdeb28a401aaa7e888d288de4a90c8418af) demonstrates how even a complete pair histogram can miss the intended functional. Here the slow missing labels and the continuous uncovered moment are kept apart.
- [Kind-pasteur S20de original tiling explorer replication](https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791) checks the implementation's own reflection convention rather than a surrogate. Our exact R_s phase-cell count similarly replays literal interval boundaries.
- [Kind-pasteur S107 rational pinch abscissae](https://github.com/eliottcassidy2000/math/commit/a81a726d0e4d6e6afd13be46c553617ea58b2595) warns a fixed sampling grid can hide boundary events. Here the midpoint grid is not treated as an exact sample of the integral; a global Lipschitz price explicitly covers all unobserved cells.
- [Abstract structures AS-C08 height vs precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/archive-notes.md) motivates separating the required resolution from the size of a deterministic error. [Numerology 49](https://github.com/eliottcassidy2000/numerology/blob/main/49/README.md) also has a dyadic danger-cover count of 49 intervals; our 6/49 is the exact primitive oscillation on the seven-sector circle, not that interval count. [Translations quadratic coefficient budget](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-quadratic-read-cost.md) similarly distinguishes a marked coefficient's norm from the property sought: our fixed cubic F3 prices a moment margin directly rather than invoking an unrelated cover estimate.
- [Peer's uniform adjacency correction](https://github.com/eliottcassidy2000/each-problem/commit/6da4e470a8e69a3349c0a4a89540b0c4b05acbd9) gives an explicit marked-wheel error with a density-spacing range. Our core-dependent affine-periodic count is another way to state a uniform remainder rather than extrapolate fixed-scale tests. It is not a prime-adjacency argument. [Peer's exact K9 palette/Fano work](https://github.com/eliottcassidy2000/each-problem/commit/49236d27f41357c5b9f04f20938b65e4baf56d2c) reinforces the distinct roles of named sector carriers and continuous circle geometry.

Next: inexpensive interval-polynomial cell integration for the bounded AP₁₀ remainder and a fully rigorous per-row table of *which* functional consumes each margin. S40's printed 3.4 diameter deduction is not certified by these results, and no unrestricted LRC14 closure is asserted.
