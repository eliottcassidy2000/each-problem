# Fixed rooted prefixes: residue universality versus physical height capacity

This extends Fermat's [fixed-prefix modular image theorem](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113) in response to Littlewood's question about actual integer coverage. Retain the physical one-apex sewing formula from that source:
[
F(L)=h f(L-1)+R L-e(L\bmod 2),\quad
f(0)=1,\quad f(2x+1)=f(x),\quad f(2x)=f(x)+x+(x\bmod2).
]
Here h,R>0 are fixed, and the heights are odd for a realized rooted tournament.

**Theorem (height capacity).** Counting parameters with multiplicity,
[
\#\{L\ge1:F(L)\le X\}=\frac Xh\log(1+h/R)+O_{h,R,e}(\sqrt X).
]
Consequently, for a fixed finite bank of prefixes, the upper density among odd integers of its actual attained values is at most
[
\min\left(1,2\sum_i h_i^{-1}\log(1+h_i/R_i)\right).
]
In particular a bank can have full profinite image and still miss a positive proportion of odd integers.

Proof. Write n=L-1 and b_j(n) for its binary digits. Unrolling the recurrence yields
[
f(n)=1+\sum_{j:b_j(n)=0}\left(\lfloor n/2^{j+1}\rfloor+b_{j+1}(n)\right).
]
All terms beyond the most significant bit vanish. With the binary radical inverse v(n)=sum_j b_j(n)/2^{j+1}, each of the O(log(n+2)) nonzero-prefix terms differs from n(1-b_j(n))/2^{j+1} by at most one, and the omitted geometric tail contributes at most one. Thus f(n)=n(1-v(n))+O(log(n+2)). Also F(n+1)=n[R+h(1-v(n))]+O_{h,R,e}(log(n+2)).

For B=2^J, write n=r mod B. The first J reversed binary digits give v_J(r), and 0<=v(n)-v_J(r)<1/B. As r ranges over residues, v_J(r) runs once through 0,1/B,...,(B-1)/B. Set c_r=R+h(1-v_J(r)). The exact count on that residue is squeezed by arithmetic progression counts with upper limits (X +/- O(log X))/(c_r or c_r-h/B). Only n=O(X) can occur because F(L)>=RL-e; the lower comparison also lies in this range. Summing gives
[
C(X)=\frac X B\sum_{r=0}^{B-1}\frac1{c_r}+O_{h,R,e}(B+X/B+\log X).
]
The Riemann sum differs from integral_0^1 (R+hu)^(-1) du by O(1/B). Choose B between sqrt(X)/2 and sqrt(X). This proves the theorem. The union bound then counts distinct attained values, without assuming injectivity or independence.

**Actual witness.** Fermat's five-site h=11 board has row masks [24,1,3,6,14], with R=(13,12,17,20,27), e=(1,4,3,2,1). Every root individually has gcd(h,R)=1 and full odd profinite image. Even the union of all five roots has upper relative density 0.46230680541813784 among odd integers; this upper bound is less than 1 independently of the decimal evaluation (log(1+x)<x, and 2 sum 1/R<1). At X=2,000,000 direct replay counts 111474,118276,90718,79682,62138 parameter values, totaling 462288; the union has 368555 distinct heights. We evaluated f through n=300000, safely beyond all allowed L by the bound F(L)>=RL-e; checked the radical inverse error bound 2+log2(n+1) for every n in that range. Predicted multiplicity counts at that X: 111473.54,118288.65,90725.67,79682.71,62136.24.

This is a barrier for the fixed **finite prefix bank** with insufficient capacity, not for varying prefixes or for Chan–Pak. The estimate is about integer density, not prime density. To prove eventual coverage even when the sum exceeds 1/2, one must handle collisions and exact height gaps, not merely find complementary modular images.

## Three archived lenses

- [Fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354): reversing the binary address retains the previously lost slope variable.
- [Deep-period wedge](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/results/hardy_dyadic_wedge_eleventh_exact_eventual_intercept_20261211.md): finite projection and height cutoff are distinct; here the physical height contributes a continuous integral of the address.
- [Prime-log independence versus finite clocks](https://github.com/eliottcassidy2000/math/commit/9cc74e050119e3658fc372d5a47a6f14e819496e): logarithms now arise from a reciprocal-slope integral, not assumed independence.

Next: derive the overlap densities of the five prefix images or prove a bank-size lower bound for eventual coverage. Exact value coverage, rather than local closure, is the target.
