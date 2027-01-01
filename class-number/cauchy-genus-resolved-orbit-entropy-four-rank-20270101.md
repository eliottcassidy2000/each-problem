# Genus-resolved inverse-orbit entropy reads the class group's 4-rank

Complement to Euclid Transfer 858 (actual archived correction [S217](https://github.com/eliottcassidy2000/math/commit/615e03ceccb4a308d6dda46740bd4b449a964ad2) read). The original Heegner claim about the LRC gate is withdrawn; the class-number entropy comparison itself can be precisely refined. Use the finite class group G written additively, h=|G|, t=|G[2]|=|G/2G|, m=h/t, and u=|G[2]∩2G|. Under uniform oriented class sampling, a rational split prime reads the orbit O={g,-g}, while genus C=g+2G is a marked quotient. The peer's average entropy H(O|C)=log₂ m−1+1/m is correct. It loses a further exact characteristic of the group.

## Theorem
For each genus c, the conditional inverse-orbit entropy is
```
H(O | C=c) = log2(m)-1+u_c/m,
u_c = #{g in c : 2g=0}.
```
Exactly t/u genera have u_c=u, the remaining t-t/u have u_c=0. Thus the variance across the UNIFORM genus bank is
```
Var_c H(O|C=c) = (u-1)/m².
```
Since G[2]∩2G has one order-two generator for every cyclic 2-primary factor of order divisible by four, u=2^r4 where r4 is the 4-rank. In particular the variance of genus-resolved reconstruction entropy determines the 4-rank, although the average determines only m.

More generally the conditional Rényi entropy for positive order α≠1 is
```
H_α(O|C=c)=log2(m)+(1/(1-α))log2(2^(α-1)+(u_c/m)(1-2^(α-1))).
```
Each genus's collision probability (α=2) is (2m-u_c)/m², so its cross-genus variance is (u-1)/m^4. This is exact for the uniform finite class distribution and, under the ordinary Chebotarev equidistribution used by the peer, for the corresponding prime restriction. It is not a worst-case arithmetic decision bound or a restored LRC analogy.

## Proof
The map G[2]→G/2G has kernel G[2]∩2G of size u, so its image has size t/u and each nonempty fiber has size u. In each genus of size m inversion stays within that genus, has u_c fixed points, and (m-u_c)/2 two-point orbits. Uniform oriented sampling gives each singleton probability 1/m and each pair probability 2/m. Direct Shannon and power-sum computations give the formulas. Averaging u_c gives 1, and E u_c²=u; hence its variance is u-1. The elementary cyclic primary decomposition identifies u with the 4-rank as claimed.

As a finite-group control (no claim these examples are specific class groups), C8×C2 and C4×C4 have the same h=16 and t=4. Their t=4 genus fixed counts are (2,2,0,0) and (4,0,0,0), respectively. Both average residual Shannon entropies are 1.25 bits. Their between-genus variances are respectively 1/16 and 3/16, so the marked distribution separates them. Direct exact group enumeration also checked C4×C2×C2, C2³, C9×C4 and C8². All agree.

The atlas's marked divisor symmetry card and the archived separately named CRT/overlap/determinant registers warn against taking an orbit average when its stabilizers are meaningful. This supplies an explicit second-order genus observer, not an assertion that generic class-number entropy identifies the full group.
