# Transfer 2333 — correct shared-x product quadrature, extended block ranks and exact physical single-block maximum

## Source and correction

Read [codex June20 S61](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52914-L52997) and its [literal single-block script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_single_block_extremality_margin_codex_s61.py). The model keeps a fixed anchor0, partitions m positive speeds into consecutive offset blocks of lengths s_1,...,s_r, with a shared slow x and independent uniform carrier phases at fixed x. The script's conditional laws on each wall interval are piecewise **affine**, but their product is in general a polynomial of degree r, not affine. Multiplying midpoint values and then multiplying by interval length does not in general integrate that polynomial. Source claimed exactness. The top two happen to have at most one nonconstant factor, so their displayed values are correct. Their optimality requires comparison with the truly integrated competitors.

We repair the integration, audit the complete rankings, extend the decorrelated finite classification to m=16, and separately prove the exact maximum over **all integer carrier heights M≥1** for the five actual single-block families. Neither result establishes arbitrary cluster-shape compression or full LRC14.

## 1. Exact product integration

Let A⊆{1,...,6} be a marked missing-sector set. For block length s define
```
a_(s,A)(x)=P_y(no sector of A is hit by {y+i x}, i=0,...,s−1).
```
This is the complement measure of a union of intervals translated by offsets i x on the circle. Changes in endpoint order are confined to x=j/(7d), 1≤d≤s−1, including wrap events. Between them the endpoint cuts are affine, hence a_(s,A)(x) is affine. It extends continuously to the ends, since translating each of finitely many sector boundaries changes a set by vanishing measure.

For fixed x the independent carrier model gives exactly
```
P(all six sectors hit | x)=Σ_A (−1)^|A| ∏_i a_(s_i,A)(x).
```
Take a common slab [u,v] and set t=(x−u)/(v−u). Write b_i=a_(s_i,A)(u), c_i=a_(s_i,A)(v). Multiplying the affine factors in the Bernstein monomial basis yields coefficients h_j by
```
∏ (b_i(1−t)+c_i t)=Σ_(j=0)^r h_j t^j(1−t)^(r−j).
```
The exact integral on the slab is therefore (v−u)Σ_j h_j j!(r−j)!/(r+1)!. The coefficients are computed by convolution with the two endpoints, no quadrature approximation. Sum with the IE signs across all 64 masks and over all slow slabs. A common denominator D=7 lcm(1,...,m−1) makes endpoints and all conditional carrier measures integers divided by D. The whole integral for a partition of r parts has denominator dividing D^(r+1)(r+1)!; compare results by cross multiplication.

For the simple split (3,3) at m=6, the corrected mass is 1/49 whereas the source midpoint method gives 25/1372. Within its target range, (4,3) gives 103/1323 rather than 461/6174. For m=7, (2,2,2,1) has exact value573/16807 versus old midpoint1035/33614; (4,1,1,1) is unchanged at568/16807. **The order of these two partitions reverses**. The comparison is not just a precision rounding issue.

## 2. Actual rank census

For m=7..11, the counts of partitions whose values change are 8,14,21,32,45 (120 in total); strict pair-order inversions 3,0,5,10,9, plus one tie-status change for m7. These match independent exact calculations. Nevertheless the original unique maximum [m] and nearest split [m−1,1] are independently confirmed for all five sizes. Our exact scan and an independent second scan extend both rankings through m=16:

| m | partitions | one-block maximum | nearest split [m−1,1] | exact gap |
|---:|---:|---|---|---|
|7|15|283/1470|29/343|1111/10290|
|8|22|629/2058|799/3430|374/5145|
|9|30|16969/41160|4955/14406|6561/96040|
|10|42|30551/61740|128351/288120|42661/864360|
|11|56|71111/123480|226271/432180|9047/172872|
|12|77|11703/18865|57427/96040|23671/1056440|
|13|101|905911/1358280|101525/158466|249877/9507960|
|14|135|1532456/2207205|590831/864360|442901/41201160|
|15|176|12705353/17657640|2193539/3090087|132879/13733720|
|16|231|1309085/1765764|90688049/123603480|315967/41201160|

All **885** partitions for m=7..16 were integrated exactly. Earlier “exact” midpoint partition scores should not be used beyond cases having at most one nonconstant factor. Independent further rank audit m12..16 finds strict midpoint inversions18,16,37,48,95 respectively. Nothing here proves single-block extremality for every m; these are explicit finite ranges of the *decorrelated* model.

## 3. Actual shifted single-block family: exact global maximum, all M≥1

Now use actual speed row E_M={0,M,M+1,...,M+m−1}, not independent carriers. Define f_m(x,y) in {0,1} as the six-sector coverage by y+i x mod1, i=0,...,m−1. It is periodic in both variables. Actual coverage is ∫ f_m(x,{Mx}) dx, while the decorrelated limit D_m is the double integral. Fix y={Mx}; the actual integral equals
```
∫_0^1 [M^(-1) Σ_(j=0)^(M−1) f_m((j+y)/M,y)] dy.
```
For almost every y, its covered x-set is either empty/all or a union of c(y) circular intervals. A shifted grid of M equally spaced points differs from the length of each circular interval by at most 1/M (the count is floor/ceil of its scaled length, ignoring the finite boundary coincidences). Consequently the difference of this grid average from ∫ f_m(x,y) dx is at most c(y)/M. Write J_y=2c(y), the number of actual indicator jumps in x, with J_y=0 for constant cases. Integrating proves the sharper bound
```
|p0(E_M)−D_m| ≤ J_eff(m)/(2M),
J_eff(m)=∫_0^1 J_y dy.
```
No claim of pointwise independence or smoothness is needed.

For y not on the finite wall set j/(7d) with d≤m−1, all x-wall intersections move continuously with y and their cyclic ordering stays fixed. Indeed the lines y+i x=l/7 intersect at x=(l−l')/(7(i−i')), y=(i l'−i' l)/(7(i−i')); seam events have y multiple of1/7. Thus J_y is constant on each open y-slab and is exactly computable by enumerating the x-walls at its rational midpoint, marking coverage in consecutive x-atoms, and counting changes including the circular seam. This measures actual jump geometry rather than the crude count of all candidate walls 7 binom(m,2).

Direct integer wall counts give:

| m | effective J | cutoff for strict cap | cutoff for beating candidate at M=1 | exact global max p0 |
|---:|---|---:|---:|---|
|7|716/35|55|76|481/1470|
|8|652/21|83|141|2447/5880|
|9|26954/735|96|199|8899/17640|
|10|19781/490|88|234|3419/5880|
|11|11315/294|69|400|121103/194040|

The cutoffs are floor(J_eff/[2(target−D_m)])+1. Beyond the last column's candidate threshold every M is strictly lower than M=1. All M below each candidate cutoff have been enumerated with exact rational wall lengths; **each displayed global maximum is uniquely attained at M=1**. There are 1,045 checked actual rows across the five sizes. The cap cutoffs already improved the archived crude 779,1040,1312,1367,1369 to55,83,96,88,69, and the stronger all-height maxima now certify every positive integer M, with no large-M gap or finite prefix left. All five maxima are strictly below the source caps. This proves the actual single contiguous block track, not separated multi-carrier boards with arbitrary shapes. Independent replay confirms the J counts and all-height maxima.

## 4. Literal exact replay

The following computes the product integral with rational endpoints. The fast census uses integer denominator D and the subset-zeta transform for carrier avoidance; this smaller version recovers each exact value without needing the fast enumeration.

```python
from fractions import Fraction as F
from math import factorial
def walls(m):
    return sorted({F(0),F(1)}|{F(j,7*d) for d in range(1,m) for j in range(7*d+1)})
def avoid(s,A,x):
    w=sorted({F(0),F(1)}|{(F(j,7)-i*x)%1 for j in range(7) for i in range(s)})
    return sum((b-a for a,b in zip(w,w[1:])
       if not A & {int(7*((i*x+(a+b)/2)%1)) for i in range(s)}),F(0))
def exact_partition(p):
    r=len(p); w=walls(max(p)); ans=F(0)
    for u,v in zip(w,w[1:]):
       for mask in range(64):
          A={i+1 for i in range(6) if mask>>i&1}
          h=[F(1)]
          for s in p:
             a,b=avoid(s,A,u),avoid(s,A,v)
             q=[F(0)]*(len(h)+1)
             for j,c in enumerate(h):
                 q[j]+=a*c; q[j+1]+=b*c
             h=q
          ans+=(v-u)*(-1)**len(A)*sum(c*F(factorial(j)*factorial(r-j),factorial(r+1)) for j,c in enumerate(h))
    return ans
def cover(x,y,m):
    return {1,2,3,4,5,6}<={int(7*((y+i*x)%1)) for i in range(m)}
def actual(M,m):
    E=range(M,M+m)
    w=sorted({F(j,7*e) for e in E for j in range(7*e+1)})
    return sum((b-a for a,b in zip(w,w[1:]) if
                {1,2,3,4,5,6}<={int(7*((a+b)/2*e%1)) for e in E}),F(0))
def jump_integral(m):
    total=F(0); w=walls(m)
    for a,b in zip(w,w[1:]):
        y=(a+b)/2
        v=sorted({F(0),F(1)}|{((F(j,7)-y)/c)%1 for c in range(1,m) for j in range(7*c)})
        word=[cover((u+z)/2,y,m) for u,z in zip(v,v[1:])]
        total+=(b-a)*sum(x!=word[i-1] for i,x in enumerate(word))
    return total
for m in range(7,12):
    limit=exact_partition([m]); J=jump_integral(m); candidate=actual(1,m)
    end=int(J/(2*(candidate-limit)))+1
    assert all(actual(M,m)<candidate for M in range(2,end))
    print(m,limit,J,end,candidate)
```

## 5. Transfer lenses and remaining issue

[Projective beta endpoint mixtures](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/projective-beta-half-edge-near-quadratic-budget.md) use exact Beta-factorial evaluation instead of replacing a product distribution by its mean. [Critical cyclic-lattice complement phase](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/cyclic-lattice-critical-marked-complement-phase-height-law.md) distinguishes a shifted uniform grid from a deterministically optimized phase. [Depth-three parity alias correction](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-2254-depth-three-odd-step-parity-alias-correction.md) is another example where a lossy observer produces superficially stable numerical results but fails on a marked comparison. Our actual fixes are polynomial quadrature and a physically counted shifted-grid discrepancy; no theorem on those other carriers is imported.

Next: can the same J_eff device handle arbitrary pairs of distinct carriers with controlled signed errors, or can any offset set be compressed to the coherent consecutive-block model? The single-block result does not answer those questions.
