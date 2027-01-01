# Quantitative marked root isolation for covering-depth polynomials

**Proved (moment class); exact finite physical replay.** This extends [Cauchy's tight AP Galois counterexample](https://github.com/eliottcassidy2000/each-problem/commit/717b987a241cf79e066159e37cbe624c7f73b124) and disentangles arithmetic conjugacy from the geometrically selected small root.

Let n≥3 and P(z)=Σ p_j z^j be any finite probability generating polynomial of mean 2−2/n (in particular the depth PGF of n−1 nonzero integer speeds at danger threshold 1/n). Write a=p₀. From normalization and the mean, p₁=2/n−2a+Σ_{j≥3}(j−2)p_j. For 0<r≤1, the exact Rouché margin for the marked linear term is

r p₁−a−Σ_{j≥2}p_j r^j
= (1+r)² [2y/n−y²−a] + Σ_{j≥3}p_j [(j−2)r+(j−1)r²−r^j],   y=r/(1+r).

Every coefficient in the last sum is strictly positive. Consequently if a<1/n², P has exactly one root, counted with multiplicity, in |z|<1/(n−1). It is simple, real and negative for a>0, zero for a=0 (real coefficients and nonnegative coefficients). This applies globally across the real near-floor coefficient domain without assumptions on the splitting field. More precisely put y±=1/n±√(1/n²−a). For n≥4, every r with y−<r/(1+r)<y+ satisfies Rouché, so
|z_mark|≤y−/(1−y−), and every other root has modulus ≥y+/(1−y+).
At a=0 use the same conclusion by continuity or directly. For n=3 the radius 1/2 theorem still holds; for degree≤2 the two exact formulas follow from the quadratic.

Both sharp bounds in the moment class are attained by P₂(z)=a+(2/n−2a)z+(1−2/n+a)z². Its discriminant is 4(1/n²−a); at a=1/n² it is the square of (1+(n−1)z)/n. Thus the threshold cannot be increased on first-moment information alone. For a physical n>3 speed bank p_(n−1)≥2/(n max |v|)>0, so even equality a=1/n² yields strict positivity of the margin. At r=1/(n−1) the exact extra allowance is the final sum divided by (1+r)²; one may retain just the highest-depth contribution, or price every named depth layer. This is strictly sharper than the mean-only certificate, not a claim all physical banks lie in the region.

The marked root is continuous and locally analytic on the strict-margin domain (the implicit function theorem and uniqueness glue local charts). A continuous real loop there cannot permute that root. Arithmetic conjugacy is different even INSIDE the small-mass region: n=3, speeds {1,5} have P=(1+8z+6z²)/15, exact via the 15-cell grid, with a=1/15<1/9. The isolated root (-4+√10)/6 is exchanged with (-4−√10)/6 by the nonidentity rational Galois automorphism. Another physical example n=4, speeds {1,2,6}, P=(1+5z+5z²+z³)/12=(1+z)(1+4z+z²)/12, has a=1/12>1/16 but passes the stronger Rouché test at r=1/3; the marked root is −2+√3, again conjugated to a distant root. Neither geometric root selection nor a local coefficient loop certifies rationality.

## Exact bounded replay

For primitive positive distinct speed banks within [1,16], take D=n*lcm(V). The danger intervals for v have exits h(nj+1), entries h(nj+n−1), h=D/(nv), 0≤j<v, on the integer grid of length D. Start depth n−1 and sweep signed events; the length at depth j is b_j=Dp_j. Every comparison uses integers. For r=1/(n−1) multiply the Rouché margin by D(n−1)^(n−1). Counts:

| n | all banks | a=0 | 0<a<1/n² | a≥1/n² with strict full margin |
|--:|--:|--:|--:|--:|
|3|79|1|18|0|
|4|493|1|22|62|
|5|1745|2|19|242|
|6|4311|2|12|438|
|7|7980|1|15|600|
|8|11432|3|21|734|

26,040 primitive banks, 107 strictly positive small-mass examples and 2,076 additional banks certified beyond the universal moment-only threshold. No asymptotic extrapolation. Reproduce in Python 3:
```python
from itertools import combinations
from math import gcd,lcm
from collections import defaultdict
for n in range(3,9):
    counts=[0]*4
    for V in combinations(range(1,17),n-1):
        if gcd(*V)!=1: continue
        D=n*lcm(*V); ev=defaultdict(int)
        for v in V:
            h=D//(n*v)
            for j in range(v):
                ev[h*(n*j+1)]-=1
                ev[h*(n*j+n-1)]+=1
        b=[0]*n; last=0; d=n-1
        for t in sorted(set(ev)|{D}):
            b[d]+=t-last; d+=ev[t];last=t
        assert sum(b)==D and n*sum(j*x for j,x in enumerate(b))==(2*n-2)*D
        counts[0]+=1
        k=n-1
        margin=b[1]*k**(n-2)-b[0]*k**(n-1)-sum(b[j]*k**(n-1-j) for j in range(2,n))
        if not b[0]: counts[1]+=1
        elif n*n*b[0]<D: counts[2]+=1; assert margin>0
        elif margin>0: counts[3]+=1
    print(n,counts)
```

Archive lenses: [S603 Vitali wall](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/lrc-depth-polynomial-vitali-s603.md) explicitly identifies depth moments with derivatives at 1, but a bounded set of moments does not automatically decide p₀. The new quantitative fence concerns root isolation conditional on a mass bound rather than deciding p₀. [Complete trinomial-row root geometry](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/overnight3_20260906_moments_root_geometry.md) uses full row support for stronger root information; here additional depth layers have explicit positive tariffs. [Selected-root osculating replay](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/selected_root_osculating_separation_prime_carry_thm3221.py) distinguishes selected local root from global holonomy. Littlewood's [signed support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889) and Nemenyi/Ramanujan's two-cell transfers preserve literal named support. Can interval moment bounds from such transfers certify the positive Rouché margin without reading every named depth? No unrestricted Lonely Runner proof or claim about arithmetic Galois grading follows.