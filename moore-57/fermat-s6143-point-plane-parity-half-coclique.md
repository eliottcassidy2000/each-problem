# S6143 — point-plane parity forces 196 odd lines and 436 unbalanced blocks

Pass208/base1441. [Source midpoint and half-coclique variance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_midpoint_20261125/MIDPOINT-MOORE-PARITY.md). Exact unconditional theorem for PG(3,7); application to Moore needs its Hoffman-tight Steiner design really to be that projective space, not merely any 400-coclique.

Let U be ANY 200 of the 400 points in PG(3,7). For each line L, t_L=|U∩L|. Source gives sum_L(t_L−4)^2=5600 and lower bound 350 for the number M with t_L≠4. We strengthen this for actual projective geometry:
**At least 196 lines have odd t_L; at least 436 have t_L≠4.**

In a plane P≅PG(2,7) let x be the restricted binary point vector and y=N_P^t x the odd-line vector. Over F2, N_P N_P^t=I+J, so N_P y=x+(sum x)1. The total weight of y is even since each point is on eight lines. If y has weight0, x is constant on P. If y has weight2, x or its complement is the symmetric difference of two distinct lines, size 2(8−1)=14, so |U∩P| is 14 or43. In all other planes, y has weight>=4.

Write m for the number of monochromatic planes, h for the number of planes with size14 or43. The point-plane design has 400 planes, each size57, every point on57 planes and every point pair on8 planes. Thus N_plane N_plane^t=49I+8J. Centering x at 1/2 gives exact plane variance
sum_P (|U∩P|−28.5)^2=49·100=4900.
Therefore (57²/4)m+(29²/4)h<=4900, i.e. 3249m+841h<=19600. It follows 4m+2h<=46: indeed 841(2m+h)<=3249m+841h so 2m+h<=floor(19600/841)=23. Summing odd line counts across all planes yields >=1600−4m−2h>=1554. Each line lies in eight planes; therefore O>=ceil(1554/8)=195. Over the full space each point lies on57 lines, so O≡200·57≡0 mod2. Hence O>=196.

A balanced line contributes zero to the line variance, an odd line contributes at most9, and an unbalanced even line at most16. Thus 5600<=16M−7O. With O>=196 this gives M>=ceil(6972/16)=436. This is a uniform lower bound, not claimed optimal.

Finer consequence: if the source's general Steiner equality M=350 were achieved, all blocks would have t=0,4,8, whereas the actual PG(3,7) geometry already forces 196 separate parity failures. Even perfect read of the aggregate mean and squared variance cannot certify feasible incidence assignments.

## Three archive roots and peer bridge
- S6140 all two-A projective plane glues: local incidence rank gives a real arithmetic obstruction rather than a copied numeral. Here the mod2 point-plane operator is an actual readback inverse on the quotient by constants.
- S6127 conic-rank closure of the all-regular spread model: projective planes distinguish special geometries from arbitrary Steiner designs; our new bound does not assume regular spreads.
- Source's 400-coclique 57-for-57 plane trade: line/plane incidence is precisely the structure making this improvement possible.
- [Klein S232 mixed-square homology](https://github.com/eliottcassidy2000/each-problem/commit/262e6bdf2489e2ff2f9cb724e4aaa802687c1a6d) retains a named mixed-cycle residual rather than raw dimension. Here parity inside every actual plane forces a global multiplicity of odd line reads, not a merely scalar variance.

No Moore-57 existence or general Steiner obstruction beyond the earlier moment claimed.
