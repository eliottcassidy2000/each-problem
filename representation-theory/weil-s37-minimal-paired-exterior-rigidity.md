# Rigidity and exact finite-field census of minimum paired exterior carriers

Weil lap 220/5415, index4865 Oct23 S37 (inheritance audit + statistics/parity/cuts). Source [hard-exclusion minimality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session37_statistics_parity_cuts_20261023/exclusion/RESULT.md). The original result gives the sharp 2n exterior generators for a faithful even realization of commuting square-zero coordinates. This extends existence and lower bound to **classification up to parity-preserving coordinate change**, without assuming graded embeddings. It keeps the literal two odd factors rather than only their signed marginal data.

## 1. Normal form theorem

Let k have characteristic≠2. Put R=k[x₁,…,x_n]/(x₁²,…,x_n²) with commuting variables. Let A=Λ(k^{2n}). Every unital embedding i:R→A_even is conjugate by a parity-preserving algebra AUTOMORPHISM of A to the standard paired embedding x_i↦θ_iη_i. More generally, the same straightening works in larger exterior dimension when the degree-two parts of the n images have nonzero exterior product. It does not claim classification at 2n−1 of the ungraded embeddings.

Proof: write y_i=i(x_i). Nilpotence gives zero scalar; evenness gives no degree1. Since the n-fold product is nonzero in dimension 2n, the degree2 components α_i have nonzero combined wedge. Since y_i²=0, α_i²=0. A two-form over characteristic≠2 with square zero has rank at most2: in the elementary skew normal form with disjoint elementary two-planes, any two nonzero blocks yield a nonzero coefficient 2ab in its square. Thus each α_i is a decomposable nonzero bivector, and their 2-planes form a direct sum. Choose an odd linear basis θ_i,η_i with α_i=θ_iη_i (plus arbitrary complement in larger dimension). Work one i at a time, write θ=θ_i,η=η_i and let B be the exterior algebra of the other generators. Decompose uniquely
    y=a+θ b+η c+θη d,
where a,d∈B_even, b,c∈B_odd. The degree2 normalization gives d scalar1 plus higher even terms, b,c degree≥3, a degree≥4. In particular d invertible. The θη coefficient of y²=0 is 2(ad−bc), so a=bc/d. Consequently
    y=(θ−c/d)(η+b/d)d.
Conversely for arbitrary b,c of degree≥3 and d scalar1+higher even, this product gives an even square-zero y with the prescribed degree-two term. The remaining square equations follow automatically from this factorization. This is an exact finite nilpotent computation, not an analytic series.

Set Θ_i=(θ_i−c_i/d_i)d_i and H_i=η_i+b_i/d_i. These odd factors satisfy Θ_i H_i=y_i; each has exactly the original linear part θ_i or η_i. Because any odd elements anticommute and square to zero in characteristic≠2, the assignment θ_i↦Θ_i,η_i↦H_i extends to a parity-preserving algebra endomorphism, fixing any extra linear generators. Its associated graded is the identity. Finite degree/augmentation filtration makes it invertible (or lift the coordinates recursively degree by degree). Applying this single simultaneous automorphism to all standard pairs gives the required embedding. Therefore the nonlinear higher terms are genuine coordinate freedom but carry NO additional orbit type at minimal dimension.

## 2. Exact number of embeddings over odd finite fields

Let q be an odd prime power, n≥2. The ordered decomposable leading forms with nonzero combined wedge form a single GL(2n,q) orbit. Stabilizer of θ_iη_i for every named i is exactly SL₂(q)^n: preserving each decomposable bivector preserves its two-plane and volume; no plane permutation is permitted for named images. Thus the leading count is |GL(2n,q)|/|SL₂(q)|^n.

Fix these leading forms. For a single y_i the remaining exterior algebra has r=2n−2 generators. Odd elements b,c of degree≥3 have dimension 2^(r−1)−r each; d−1 has positive even dimension 2^(r−1)−1. Every choice is free and determines exactly one y_i by a=bc/d. Thus
    E=3·2^(2n−3)−4n+3,
    #embeddings = (|GL(2n,q)|/|SL₂(q)|^n) q^(nE).
The n choices really are independent: images even automatically commute, each is square-zero, and the top-degree product remains the nonzero product of the leading forms. To see injectivity directly, any nonzero ideal in R contains x₁…x_n: take a nonzero element and a minimum-cardinality monomial x_S in it; multiply by x_[n]\S, annihilating every term not contained in S, so the result is its nonzero coefficient times the top monomial. A map nonzero on that monomial is faithful. This also proves the larger-dimension sufficiency under the stipulated nonzero leading wedge.

For n=1 there are q−1 embeddings, all nonzero scalar multiples of the standard volume. The formula with E applies only n≥2.

Numerical controls n=2:
q=3: 42120 leading ordered decomposable complementary pairs, 379080 embeddings.
q=5: 8060000 leading pairs, 201500000 embeddings.
q=7: 246342600 leading pairs, 12070787400 embeddings.
At q=3 direct exhaustive enumeration of all 3⁶ degree-two forms gives 260 nonzero decomposable forms and 42120 ordered pairs with nonzero product, each independently allowing 3² top corrections. 900 additional precise finite-field factorization checks (q=3,5,7, dimension m=4,6,8, 100 choices in each combination) verify the exact product and square-zero identities.

## 3. Standalone replay for the finite count / factorization

```python
from itertools import product
from math import prod
from random import Random
F=[v for v in product(range(3),repeat=6) if any(v)
   and (v[0]*v[5]-v[1]*v[4]+v[2]*v[3])%3==0]
def wedge(a,b):
    return (a[0]*b[5]+a[5]*b[0]-a[1]*b[4]-a[4]*b[1]+a[2]*b[3]+a[3]*b[2])%3
assert len(F)==260 and sum(bool(wedge(a,b)) for a in F for b in F)==42120
def mul(a,b,p):
    out={}
    for i,u in a.items():
        for j,v in b.items():
            if i&j: continue
            e=sum((j&((1<<k)-1)).bit_count() for k in range(i.bit_length()) if i>>k&1)
            out[i|j]=(out.get(i|j,0)+(-1)**e*u*v)%p
    return {i:u for i,u in out.items() if u}
def add(a,b,p):
    out=a.copy()
    for i,u in b.items(): out[i]=(out.get(i,0)+u)%p
    return {i:u for i,u in out.items() if u}
def neg(a,p): return {i:-u%p for i,u in a.items() if u}
rng=Random(37); count=0
for p in (3,5,7):
    for m in (4,6,8):
        for _ in range(100):
            b={}; c={}; z={}
            for i in range(4,1<<m,4):
                if i.bit_count()%2 and i.bit_count()>=3:
                    b[i]=rng.randrange(p); c[i]=rng.randrange(p)
                if not i.bit_count()%2: z[i]=rng.randrange(p)
            unit={0:1}; d=add(unit,z,p); inv=unit.copy(); u=unit.copy()
            for _ in range(m//2):
                u=mul(u,neg(z,p),p); inv=add(inv,u,p)
            assert mul(d,inv,p)==unit
            a=mul(mul(b,c,p),inv,p)
            y=add(add(add(a,mul({1:1},b,p),p),mul({2:1},c,p),p),mul({3:1},d,p),p)
            x=add({1:1},neg(mul(c,inv,p),p),p); h=add({2:1},mul(b,inv,p),p)
            assert mul(mul(x,h,p),d,p)==y and not mul(y,y,p)
            count+=1
assert count==900
```

Structural connection: S37 hard exclusion as paired odd coordinates, S35 augmentation lattice volume, S34 associator vs erased winner algebra, with Hardy/Lagrange's row-completion gate on primitive path homology as another example of modifying representatives without losing their joint invariant. Unlike the actual H₃ module-breaking problem, this is a complete minimum-dimensional algebraic orbit classification. No implication about physical fermions, general path-homology, or adjacency-det/permanent recovery at n≥9.
