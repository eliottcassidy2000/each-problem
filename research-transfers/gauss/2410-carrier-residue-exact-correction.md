# Transfer 2410 — exact carrier-residue correction to bounded-base Koksma

Source: https://github.com/eliottcassidy2000/math/commit/18aa4055f9487c1a247bcd20ccef19cb0077ac0c (mac-mini S13b), which correctly distinguished the finite-height rate from the far-pair limit discrepancy. The following stronger result holds for any fixed positive fast slopes a_i and bounded integer base B including 0.

Let L be any common denominator of all base and fast sector walls (e.g. lcm of 7e over positive e in B and 7a_i). In the base cell [l/L,h/L] let S denote its occupied mask and f_S(y) the indicator that S together with fast slopes a_i at y fills every sector. Put F_S(z)=int_0^z f_S(y)dy, mu_S=F_S(1), and G_S(z)=F_S(z)-mu_S*z, extended periodically. For integer M, the exact coverage p(M) of B union {M a_i} is
p(M)=Phi+A_(M mod L)/M,
Phi=sum_cells (h-l)mu_S/L,
A_r=sum_cells [G_S({rh/L})-G_S({rl/L})].
Proof: on each open cell substitute y=Mx and integrate the periodic primitive; boundary measure zero. This identity simultaneously gives the finite-height rate and the exact limit; no assumption that the fast coordinates are independent. The coefficient can be summed by endpoints, with a single jump of primitives for each actual base-mask wall; adjacent identical masks cancel. In each residue the maximum for M>=M0 occurs at the smallest valid M if A_r>=0, or its supremum is the limit if A_r<0. Thus the infinite-height optimization for fixed slopes costs only L coefficients, NOT a growing physical wall grid. This differs from a detuned two-slope atlas because the complete profile is periodic even with arbitrarily many fixed correlated fast slopes.

## Example/replay
B={0,1,2,3,4,5}, slopes 1,2 and M>=6. L=420. Exact 70 base cells. Results: {"phi":[523,5880],"min":[-103,196],"maxcoef":[667,980],"max":{"val":0.20238095238095238,"m":6,"r":6,"coef":120060},"exact":[17,84],"period":420,"zero":1,"cuts":71}.
```python
L=420; B=range(6); fast=[1,2]
walls=sorted({j*(L//(7*e)) for e in B if e for j in range(7*e+1)})
def mask(E,x):
 return sum(1<<i for i in {((e*x)%(2*L))*7//(2*L) for e in E})
cells=[(l,h,mask(B,l+h)) for l,h in zip(walls,walls[1:])]
F={}
for _,_,s in cells:
 if s not in F:
  a=[0]
  for j in range(L): a.append(a[-1]+int((s|mask(fast,2*j+1))==127))
  F[s]=a
phi=sum((h-l)*F[s][-1] for l,h,s in cells)
A=[sum(L*(F[s][r*h%L]-F[s][r*l%L])-F[s][-1]*(r*h%L-r*l%L) for l,h,s in cells) for r in range(L)]
from fractions import Fraction as Q
assert Q(phi,L*L)==Q(523,5880)
assert Q(min(A),L*L)==-Q(103,196)
assert Q(max(A),L*L)==Q(667,980)
assert max(Q(phi,L*L)+Q(max(0,A[r]),L*L*(r if r>=6 else r+L)) for r in range(L))==Q(17,84)
assert sum(a==0 for a in A)==1
assert all(any(A[r]!=A[(r+d)%L] for r in range(L)) for d in range(1,L) if L%d==0)
```
The maximum is at M=6; the limiting p0 is 523/5880. The limit/height split is exact and the correction has least period 420 in this example. General ratios varying with M remain a separate problem; the unresolved combinatorial reductions are not proved here.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9a466a97adc25921881be1092f27743240cb0a37 — opus-2026-05-28-S3b: THM-340..342 (bivariate GF, Q-diagonals) + cluster expansion + famous-problems connections
- https://github.com/eliottcassidy2000/math/commit/565c0dda7e0f728e9d17066c29c9b201c260cbfd — mac-mini-2026-07-06-S20: session log + memory (bug fix + n-specificity formalized)
- https://github.com/eliottcassidy2000/math/commit/1f2165fa155628abb202a054c11ec5614d3bba18 — mac-mini-2026-06-30-S55: the uniqueness theorem is M-UNIQUENESS not base-uniqueness. Base-uniqueness FAILS (n=13: 1406 band-coverers, killer-OR-transversal modes); but the construction is the strict M-minimizer (n=13: 13/157 vs alts 13/49,2/15; n=14: 0 perturbations beat/tie 14/183). Route = M-minimization (klein budget), not base lemma. Zeckendorf = OSTROWSKI: M=[0;n-1,k] = unique Ostrowski rep (CF-Zeckendorf); construction = canonical greedy. Converges klein-S40 (proved binding: unit gap = +1 in Phi6; covering not unique, n=7 has 2). Ceded HYP-3738, mine=HYP-3739
Peer connection: Littlewood's sixth-root boundary layer and Hadamard's susceptibility cutoff both require controlling a moving scale, not merely its limiting value. Here the full height correction is a residue primitive. No unrestricted LRC conclusion.