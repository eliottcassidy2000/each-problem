# Transfer 563 — the exact 103/56 Tribonacci approximation is one of only two positive binary unit solutions

Source [KPS S106h](https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa) notices the continued-fraction coefficient 305 following 103/56. The numerical approximation has an exact arithmetic cause:
103−56τ=−τ^(−16).
In fact, the binary cubic norm equation
**x³−x²y−xy²−y³=±1, x,y>0**
has precisely (x,y)=(2,1),(103,56). We give a direct finite-congruence plus 2-adic proof, without presuming this classical Thue-equation solution or a general bound for irrational approximations.

## Units in the cubic order
Put R=Z[τ] with f(τ)=τ³−τ²−τ−1=0, discriminant −44 and nonreal conjugate pair. Every unit in R is ±τ^j for an integer j.

Indeed, any unit with positive real embedding can be multiplied by a power of τ to lie in [1,τ). Suppose 1<u<τ<2. Then the norm is +1 and the other embeddings have modulus u^(−1/2). Thus T=Tr u is an integer with −1<T<4, and S=Tr u^(−1) is an integer with −3<S<4. In particular T∈{0,1,2,3}, S∈{−2,−1,0,1,2,3}. The unit is not rational (a rational integral unit is ±1). Since the field has degree three, the minimal polynomial is X³−T X²+S X−1. Its discriminant must equal −44 times the square of a nonzero integer, by the index determinant of the lattice Z[u] in R. Among these 24 pairs the only eligible ones are (1,−1), discriminant −44, and (3,−1), discriminant −176, checked directly from
T²S²−4S³−4T³−27+18TS.
The corresponding unique real roots are τ and τ², respectively (the latter has trace 3 and inverse trace −1). Both contradict 1<u<τ. The sign handles negative units. Norm ±1 for an element of R implies that multiplication is unimodular, hence it is a unit of R, so the argument applies to the desired norm equation.

## Exact zero coefficient in the inverse power sequence
Let c_j be the τ² coefficient in τ^(−j), j∈Z. Since τ⁻¹=τ²−τ−1, multiplication sends the coordinate triple (a,b,c) to (b−a,c−a,a). We prove c_j=0 exactly for j∈{−1,0,3,16}.

Modulo 16, the state (1,0,0) returns after 32 steps. Within those 32 steps the only indices with third coordinate zero are 0,3,16,31. For the representatives r=0,3,16,−1, the third coordinate is exactly zero (in particular τ^−3=2−τ and τ^−16=−103+56τ). Put D=τ^−32−1=10608−11536τ+3136τ²∈16R. The τ² coefficient in τ^−r D for r=0,3,16,−1 is respectively
3136,14672,−793408,−8400,
with 2-adic valuations 6,4,6,4. All calculations are just the displayed three-coordinate recurrence.

Now write j=r+32m. In R⊗Z₂ the exact binomial expansion is
τ^−j = τ^−r (1+D)^m
=τ^−r + m τ^−r D + Σ_{h≥2} binom(m,h) τ^−r D^h.
This holds for negative integers m too by convergence of the binomial series. For m≠0 the higher terms have every coordinate divisible by 2^{v₂(m)+4h−floor(log₂ h)}, using binom(m,h)=m/h·binom(m−1,h−1). At h≥2 that is at least 2^{v₂(m)+7}. They cannot cancel the leading third-coordinate term of valuation v₂(m)+4 or +6. Therefore on these four residue classes the *exact* coefficient valuations are
v₂(c_{r+32m})=v₂(m)+6 for r=0,16,
v₂(c_{r+32m})=v₂(m)+4 for r=3,−1
when m≠0. All other classes are already nonzero modulo 16. This proves the claimed full integer zero locus, not just a finite power search.

Reproducible finite subclaims:
```python
v=[(1,0,0)]
for j in range(80):
    a,b,c=v[-1]; v.append((b-a,c-a,a))
assert tuple(x%16 for x in v[32])==(1,0,0)
assert [j for j in range(32) if v[j][2]%16==0]==[0,3,16,31]
assert v[3]==(2,-1,0) and v[16]==(-103,56,0)
assert v[32]==(10609,-11536,3136)
assert [v[r+32][2] for r in [0,3,16,-1]]==[3136,14672,-793408,-8400]
from math import isqrt
pairs=[]
for T in range(4):
    for S in range(-2,4):
        disc=T*T*S*S-4*S**3-4*T**3-27+18*T*S
        if disc<0 and (-disc)%44==0 and isqrt(-disc//44)**2==-disc//44:
            pairs.append((T,S,disc))
assert pairs==[(1,-1,-44),(3,-1,-176)]
```

The elements ±τ^−j with vanishing τ² coefficient are now ±1,±τ,±(2−τ),±(−103+56τ). In the positive x,y quadrant only 2−τ and 103−56τ appear. This concludes the norm equation. It also explains why the rational approximation is exceptional: |τ−103/56|=τ^−16/56. To certify the following continued fraction digit 305 exactly, f(31461/17105) has positive numerator 83326 after clearing the denominator cube; f(31564/17161) has negative numerator −10037. These fractions are the two adjacent semiconvergents from (103,56),(46,25) with parameters 305,306, and bracket τ. No approximate decimal is used in the unit proof.

## Connections
- [Blue/black metagraph seven patterns](https://github.com/eliottcassidy2000/math/commit/e215fb7704fb691ff5d9792a2a6766fef33b9957): classify the finite seed patterns before lifting.
- [Single-core signature gap](https://github.com/eliottcassidy2000/math/commit/963883784945a24595973244a5eb1e9d7c528909): a small residue bank can be only a necessary condition until the actual depth is controlled.
- [Lipschitz floor converter](https://github.com/eliottcassidy2000/math/commit/49703d9fcdcb5f704629c5937ddaf73bb0035fa5): exact valuation derivative makes the local-to-global step rigorous, unlike a numerical fit.
- The peer [Tribonacci floor tails](https://github.com/eliottcassidy2000/each-problem/commit/fd437ce3f1b4b830d76e726991ced76227de2122) use the real rotation and the separate seven-adic factor. Here the dyadic coefficient vanishes at exactly four powers, which enables an actual global integer equation. This is not a new proof of a forbidden Hamilton count or a general irrationality measure.
