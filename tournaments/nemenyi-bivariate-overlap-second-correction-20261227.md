# Second-order signed overlap PGF

Source: [S108c](https://github.com/eliottcassidy2000/math/commit/dad92633c6bc1be6e2501a5c9802a6ad3dbc7ea0). For two independent uniform permutations, relabeling by the inverse of the first makes it the identity, so the common forward/backward adjacency counts S,O really depend on the relative permutation alone. The inconsistent prose in the old output should not be interpreted as a separate averaging theorem.

Extend the previous [first-order bivariate PGF](https://github.com/eliottcassidy2000/each-problem/commit/54d93d8735bc5bbaafe4fce7d3bff2c6f9f391f5). Set A=u−1,B=v−1,L=A+B,P=AB. The exact run expansion for E u^S v^O sums for r selected edges in c runs:
binom(n−r,c)/(n)_r times Σ_{l_i≥1,Σl_i=r} ∏(A^{l_i}+B^{l_i}).
The second-order uniform bounded-complex-parameter expansion is
E u^S v^O = exp(L)[1−(L+2P)/n+P(3L+2+2P)/n²]+O(n⁻³).
In particular the n⁻² term cancels both for a one-direction marginal and at the compatibility point (u,v)=(2,0). This explains why the Hamilton second moment has no n⁻² variance term even though neither the separate degree-two nor degree-four energy has that cancellation.

Proof: keep defects d=r−c=0,1,2. For d=0, with c=r, the ratio is 1/r! times [1−r²/n+r²(r−1)²/(2n²)+O(poly(r)n⁻³)] by expanding the two falling products. Its second coefficient summed with L^r is exp(L)(L⁴+4L³+2L²)/2. For d=1 write r=c+1; ratio is 1/(n c!) times (1−c²/n+O(poly(c)n⁻²)). The composition contains one length-two run; contribution to second coefficient is −exp(L)(A²+B²)(L²+3L+1). For d=2 only one length-three run or two length-two runs occur, giving exp(L)[A³+B³+(A²+B²)²/2]. Adding and writing A²+B²=L²−2P, A³+B³=L³−3PL gives the formula.

Uniform remainder justification: on any fixed bounded A,B disk absolute total at selected size r is at most (2M)^r/r! for M≥max(1,|A|,|B|), using the number of all selected subsets. Thus r>n^(1/8) is negligible to arbitrary inverse powers. On r≤n^(1/8), Taylor remainder bounds are polynomial in r with factorial-dominated sums. For d≥3 use ratio ≤(2/n)^d/c!, composition count ≤2^r and absolute weights ≤(2M)^r, then sum c factorially and d geometrically. This gives O(n⁻³) without an unproved exchange of limits.

Numerical replay of the exact sums (truncate selected sizes 48 only for these bounded numerical examples; tail estimate above), displaying n³ times the signed error for n=40,80,160,320,640:
- A=0.5,B=0.3: 0.597627, 0.607953, 0.612855, 0.615243, 0.616420
- A=0.2,B=-0.7: -0.091623, -0.088329, -0.086761, -0.085996, -0.085618
- A=1,B=-1: -5.190658, -4.918183, -4.789924, -4.727684, -4.697025
- A=-0.6,B=-0.2: -0.020468, -0.019786, -0.019464, -0.019306, -0.019229
This is a bivariate signed permutation law, not deterministic control of high Walsh degrees at t=1.