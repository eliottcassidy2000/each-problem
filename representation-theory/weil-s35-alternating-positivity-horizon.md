# Alternating parity doubles the formal-dimension positivity horizon

Weil chronological lap 218/5415; index4863, Oct23 S35. [Source positivity horizon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session35_dimensions_dualities_20261023/DIMENSION_POSITIVITY_HORIZON.md). Inherited full symmetric Gram G_n(t)[σ,τ]=t^c(σ⁻¹τ), with c cycles, PSD iff t∈Z≥0 or t≥n−1. The original obstruction is the sign representation. What if only EVEN permutation operations are observable? The answer is precisely twice the depth (plus a seam), not merely that the first sign witness disappears.

## Theorem

Restrict rows/columns to the alternating group A_n, n≥2. For real t≥0, the restricted Gram is positive semidefinite iff
    t is a nonnegative integer, or t≥floor((n−1)/2).
For noninteger t∈(m,m+1), it is positive definite for n≤2m+2 and first fails at n=2m+3. At the first failure its negative inertia is exactly
    (1/2) binom(2m+2,m+1)^2,
all remaining eigenvalues strictly positive.
For positive integer t=d, the restriction is positive definite iff n≤2d; it is PSD but singular thereafter. (n=1 direct scalar t.)

## Proof

The inherited S_n convolution eigenvalue on λ⊢n is Pλ(t)=Π_(i,j)∈λ(t+j−i), multiplicity fλ², where fλ is the Specht dimension. Replace the kernel on all S_n by f_even(g)=1_A(g)t^c(g). Its matrix is block diagonal on the even and odd cosets, two copies of the restricted Gram (left multiplication by any odd permutation identifies them). Since 1_A=(1+sgn)/2 and the sign twist transposes Specht labels, its eigenvalue on λ is exactly
    Eλ(t)=(Pλ(t)+Pλᵀ(t))/2.
No restriction-branching classification is needed.

Write Frobenius arms a_i, legs b_i, i=1,…,r, for the r diagonal boxes. Then n=r+Σ(a_i+b_i) and
Pλ(t)=t^r Π_i Π_(j=1..a_i)(t+j) Π_(j=1..b_i)(t−j);
transpose exchanges arms and legs. Let t∈(m,m+1). If every arm/leg≤m, both P terms are positive. Otherwise a long arm or leg has length≥m+1. If n≤2m+2 then arms and legs cannot both have such a long piece, since r≥1. Suppose b₁≥m+1. Then Σ a_i≤m. Define
    R(k)=Π_(j=1..k) (t+j)/|t−j|.
It is strictly increasing in k; on 0≤k≤m its successive ratios (t+j)/(t−j) are increasing, so R is supermultiplicative when the sum of arguments is ≤m. Thus
    |Pλ|/Pλᵀ = Π_i R(a_i)/Π_i R(b_i)
           ≤ R(m)/R(m+1)<1 .
Here Pλᵀ>0 by the absence of long arms; if Pλ is negative, its magnitude is strictly dominated, as required. Exchanging arms/legs handles the other case. This proves PD up to n=2m+2, including m=0 by empty products.

At n=2m+3 the self-transpose hook λ=(m+2,1^(m+1)) has
    Pλ=Pλᵀ=t Π_(j=1..m+1)(t²−j²)<0 .
For every other λ with long leg, Σ a_i≤m still holds: equality Σa_i=m+1 would require r=1 and b₁=m+1 and a₁=m+1, exactly the excluded hook. Therefore the previous comparison remains strict. Only that hook has a negative scalar, and fλ=binom(2m+2,m+1) by choosing the entries down its leg in a standard tableau. Since the full even-filtered matrix contains two identical blocks, divide fλ² by 2 to obtain negative inertia exactly. No zero eigenvalues occur. For every larger n, embed A_(2m+3) by fixing extra elements: its principal Gram submatrix is multiplied by the positive factor t^(n−2m−3), so indefiniteness persists.

At integral t=d≥1, Pλ(d)≥0 and is positive iff λ has at most d rows (by the content product). Eλ(d)=0 iff BOTH height and width exceed d. A diagram with both≥d+1 needs ≥2d+1 boxes; the minimal one is the hook (d+1,1^d), and extending its first row gives every larger size. Thus exact PD cutoff n≤2d. At its first singular n=2d+1 the sole zero channel has nullity binom(2d,d)^2/2. Every integer d is PSD by the actual tensor action. The case d=0 gives the zero matrix.

## Consequences / exact controls

- t=7/2: the full S_n Gram fails at n=5; the even-only version first fails at n=9, precisely 2450 negative eigenvalues out of 181440.
- t=57/2: full S_n first fails at n=30, A_n at n=59 (the first sign-twist-invariant hostile is a self-transpose 59-box hook). This is a formal permutation trace, NOT a statement about a Moore graph or E7½ dimension.
- Removing sign moves does not secure all-order positivity; it hides the failure until the symmetric leg-arm collision. At integer d, the first null channel is at odd order 2d+1, two before the first negative channel for parameters just above d.

Exact replay through n=21 and quarter-integer grid (247079 partition/parameter pairs):
```python
from math import prod
def parts(n,M=None):
    if n==0:
        yield ()
        return
    for k in range(min(n,n if M is None else M),0,-1):
        for p in parts(n-k,k):
            yield (k,)+p
checks=0
for n in range(1,22):
    ps=[(p,[j-i for i,row in enumerate(p) for j in range(row)]) for p in parts(n)]
    for u in range(1,4*n):
        bad=[]
        for p,c in ps:
            E=prod(u+4*x for x in c)+prod(u-4*x for x in c)
            if E<0: bad.append(p)
            checks+=1
        m=u//4
        fails=(u%4!=0 and n>=2*m+3)
        assert bool(bad)==fails
        if fails and n==2*m+3:
            assert bad==[(m+2,)+(1,)*(m+1)]
assert checks==247079
```
The proof is all-order, the replay is a finite check only.

Structural roots: S35 signed Burnside/exterior dimensions, S34 Specht converse-sign twist, S35 conference-theta erasures. Like Noether's S318 exact sign-character wiring lift and Euler's strong return-arc rank-versus-integral warning, projection to one symmetry class loses the first obstruction but does not erase the physical fine-scale data. No claim about noninteger braided quantum dimensions, Chan–Pak, or the all-order homology conjecture.
