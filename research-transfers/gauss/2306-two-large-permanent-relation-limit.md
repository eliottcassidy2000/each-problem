# Transfer 2306 — The two-large opposing lift has a common positive infinite-parameter limit

Source https://github.com/eliottcassidy2000/math/commit/d75d603b73a681f2e5ba7021d1a8c4058e067d28 (HYP-2634). Write S_a=(1,a,8,a+7,15,22), and let K(a) be the complete signed support-six correction in ambient nonzero-offset dimension d=9. For integer a→∞, independent of residue class mod7,
[
K(a)\longrightarrow\frac{1066733623}{478313774400}=0.0022301963273755\ldots .
]
So the class-specific opposite sign at low height is not permanent along the lifted family.

Proof: the relation is a(n_2+n_4)+n_1+8n_3+7n_4+15n_5+22n_6=0. If max|n|≤H and a>53H, this forces n_2+n_4=0, and the remaining constraint is independent of a. The anchored uniform Fourier tail (transfer 2297, https://github.com/eliottcassidy2000/each-problem/commit/85e3909c6b1ac6b6a33e66af5332fb549560a824) yields an explicit O(log^5 a/a) convergence bound by taking H=floor((a−1)/53); the same shell bound holds for the limiting sublattice, a subset of each relation lattice. Thus only the permanent two-dimensional relation contributes to the limit.

Exact evaluation: for each T⊆{1,...,6}, let b_j=1[j∉T] (j mod7), μ=(7−|T|)/7, and f=b−μ as a sector function. The contribution after integrating the fast independent phase y is
[
(-1)^{|T|}μ^3\int_0^1 f(x) f(8x) f(15x) f(22x) C_T(7x) dx ,
]
where C_T(z)=∫ f(y)f(y+z)dy. Fourier expansion selects exactly the permanent relation. If 7z=l+w, integer l and w∈[0,1), then C_T(z)=[(1−w)Σ_j b_j b_{j+l}+wΣ_j b_j b_{j+l+1}]/7−μ². Core factors are constant and this covariance affine between the common breakpoints, so midpoint integration is exact.

```python
from fractions import Fraction as F
from itertools import pairwise
E=(1,8,15,22)
B=sorted({F(0),F(1)}|{F(j,d) for d in (7,56,105,154,49) for j in range(1,d)})
assert len(B)-1==336
z=F(0)
for mask in range(64):
    b=[1]+[1-((mask>>i)&1) for i in range(6)]
    mu=F(sum(b),7)
    C=[sum(b[j]*b[(j+l)%7] for j in range(7)) for l in range(7)]
    for lo,hi in pairwise(B):
        x=(lo+hi)/2
        v=49*x
        l=int(v)%7; w=v-int(v)
        cov=((1-w)*C[l]+w*C[(l+1)%7])/7-mu**2
        p=mu**3*cov*(-1)**mask.bit_count()
        for e in E:p*=b[int(7*e*x)%7]-mu
        z+=p*(hi-lo)
assert z==F(1066733623,478313774400)
```
This is an exact full support-six limit, not a finite shell sign prediction. It makes precise why one cannot extrapolate the finite QR/NQR weights to all lift magnitudes. The uniform tail constant is loose and no small numerical cutoff for positive K(a) is asserted. No unrestricted LRC14 proof.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9a7e4e701edeacf437de073c0ad14426b536527e — klein-2026-07-09-S212: THM-675 signed-box run (HYP-5766 partially-true) -- closed form PROVED (K-hat = symmetric Dirichlet kernel, unit costs: Schur -0.00129, midpoint -0.00116, ra
- https://github.com/eliottcassidy2000/math/commit/73d9bfc63ffd9d5514d5f3542fae4d0c4b876994 — klein-2026-07-11-S261: session log (unified formula + shrink)
- https://github.com/eliottcassidy2000/math/commit/1c4c6bbe0f9ebb3b9daede6ee929a7a3efd515b5 — kind-pasteur-2026-07-18-S128c63: THM-1093 r=5 closed + R-crossing + HYP-7525 + session log
