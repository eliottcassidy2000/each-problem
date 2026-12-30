# Exact infinity-torsion firewall for all 130 remaining mass-five bivariate cubics

30 December 2026. Complement to Ramanujan's rational-flex partition and [the 130-case unresolved bank](https://github.com/eliottcassidy2000/each-problem/commit/a3f4ada883e799ada1f009b384c92b3dc7969dce). This isolates the arithmetic question as **positive Mordell–Weil rank**, not just a nontrivial Jacobian or an unspecified torsion analysis.

## Result

For each of the 130 marked exact-cubic mass-five representatives surviving the height and mod-four tests, there is a rational flex at infinity, the projective curve is smooth, and **its entire rational torsion subgroup consists of its original points at infinity** (using the selected flex as identity). Therefore the affine rational-solubility question in this bank is equivalent to rank>0 for each literal associated elliptic curve. Rank zero alone is enough to rule out the affine equation, no additional torsion exceptions need to be chased. Rank determination is NOT claimed here.

## Certificate construction

Enumerate rational zeros P=[a:b:0] of the top binary cubic: primitive |a|,|b|≤5 suffice by rational-root theorem, including axis roots and the point with b=0. For each, check whether tangent coordinates (U,P,V) put the homogenization into a x³+b x²z+c xz²+d z³+e xyz+f yz²+g y²z, with a,g nonzero. Search all P; one succeeds in every case. Here U is independent of P on the tangent, V off it. Substituting X=−ag x/z, Y=−ag² y/z gives [a1,a2,a3,a4,a6]=[e,−bg,−agf,ag²c,−a²g³d]. Every discriminant is nonzero, hence the projective cubic is smooth and elliptic with P as identity. This gives 107 distinct coefficient arrays with our chosen elementary tangent basis (different basis choices give different arrays).

For each curve count rational projective infinity points (1,2 or 3) by the same binary-cubic root test. Compute good-reduction counts at all primes in 5..97 not dividing the displayed discriminant. The torsion order divides their gcd (good prime reduction injects on torsion over Q at p≥5). Using the short integral Weierstrass coordinates
  X' = 36 X + 3 b2,
  Y' = 108 (2Y+a1 X+a3),
the model is Y'²=X'³+A X'+B with A=−27 c4, B=−54 c6.
For each original infinity point other than P, Cramer's rule in (U,P,V) expresses its coordinates and gives its finite short-Weierstrass point. Multiplying by the good-prime gcd gives O in all 200 infinity-point checks (including the 130 identities). Thus all original infinity points are torsion. The good-prime gcd suffices to show torsion equals infinity cardinality in 111 of the 130 cases:

| Infinity count | GCD bound | Cases |
|---:|---:|---:|
| 1 | 1 | 68 |
| 2 | 2 | 25 |
| 3 | 3 | 18 |
| 2 | 4 | 6 |
| 1 | 7 | 2 |
| 1 | 3 | 8 |
| 2 | 8 | 3 |

In the remaining 19 cases use classical Nagell–Lutz: for Y'²=X'³+A X'+B with integer A,B and nonzero discriminant, each finite torsion point has integer X',Y', and either Y'=0 or Y'² divides |4A³+27B²|. Factor this positive integer exactly by trial division. Enumerate all nonnegative integers Y' with this square divisibility (all possible choices of prime exponents), plus zero. For each, find all integer roots X' of X'³+A X'+B−Y'² by exact bisection on the monotone intervals separated by ±sqrt(−A/3) when A<0, or on the entire line when A≥0. Use the Cauchy bound 1+max(|A|,|B−Y'²|); endpoints are floor and ceiling of the derivative roots to cover all integers. Test both signs of nonzero Y' and multiply each point by the torsion gcd using exact rational group operations. This found precisely the original infinity cardinality in all 19; indeed no candidate finite point beyond those required by infinity. The original infinity-point group computation above identifies the sets, and eliminates concern about any coordinate change losing a marked affine exclusion.

Consequently if rank=0 every rational point is at infinity and the affine equation is impossible. If rank>0 a nontorsion rational point cannot lie at infinity. This is an exact equivalence, not a primitive-recursive bound for the first affine witness.

## All 130 model and torsion records

Coefficient order of F: constant,x,y,x²,xy,y²,x³,x²y,xy²,y³.
Curve array | displayed discriminant | number of rational infinity points | good-prime torsion gcd | exact torsion order.

```
1,-2,0,-1,0,0,0,0,-1,0 | 0,-2,0,-1,0 | 128 | 2 | 2 | 2
1,-2,0,-1,0,0,0,0,1,0 | 0,2,0,-1,0 | 128 | 2 | 2 | 2
1,-2,0,0,0,0,-1,0,-1,0 | 0,-2,0,0,-1 | -944 | 1 | 1 | 1
1,-2,0,0,0,1,-1,0,0,0 | 0,0,0,2,-1 | -944 | 1 | 1 | 1
1,-1,-1,-1,0,0,0,0,0,-1 | 0,0,1,1,1 | -739 | 1 | 1 | 1
1,-1,-1,-1,0,0,0,0,0,1 | 0,0,-1,-1,1 | -611 | 1 | 1 | 1
1,-1,-1,0,0,0,-1,0,0,-1 | 0,-27,-243,0,-19683 | -16659081027 | 1 | 1 | 1
1,-1,-1,0,0,0,1,0,0,1 | 0,27,243,0,-19683 | -4261625379 | 1 | 1 | 1
1,-1,-1,0,0,1,-1,0,0,0 | 0,0,-1,1,-1 | -307 | 1 | 1 | 1
1,-1,-1,0,0,1,1,0,0,0 | 0,0,1,-1,-1 | -179 | 1 | 1 | 1
1,-1,0,-1,-1,0,0,0,-1,0 | 1,-1,0,-1,0 | 73 | 2 | 2 | 2
1,-1,0,-1,-1,0,0,0,1,0 | -1,1,0,-1,0 | 89 | 2 | 2 | 2
1,-1,0,-1,0,-1,0,0,0,-1 | 0,-1,1,0,1 | -595 | 1 | 1 | 1
1,-1,0,-1,0,0,0,-1,1,0 | 0,1,1,-1,0 | -35 | 3 | 3 | 3
1,-1,0,-1,0,0,0,0,2,0 | 0,8,0,-64,0 | 20971520 | 2 | 2 | 2
1,-1,0,-1,0,1,-1,0,0,0 | 0,1,0,1,-1 | -704 | 1 | 1 | 1
1,-1,0,-1,0,1,0,0,-1,0 | 0,-3,0,1,0 | 80 | 2 | 4 | 2
1,-1,0,-1,0,1,0,0,0,-1 | 0,1,1,0,1 | -755 | 1 | 1 | 1
1,-1,0,-1,0,1,0,0,1,0 | 0,-1,0,-1,0 | 80 | 2 | 2 | 2
1,-1,0,0,-1,0,1,0,1,0 | -1,1,0,0,-1 | -307 | 1 | 1 | 1
1,-1,0,0,-1,1,-1,0,0,0 | -1,0,0,1,-1 | -566 | 1 | 1 | 1
1,-1,0,0,-1,1,1,0,0,0 | -1,0,0,-1,-1 | -294 | 1 | 7 | 1
1,-1,0,0,0,-2,-1,0,0,0 | 0,0,0,4,8 | -31744 | 1 | 1 | 1
1,-1,0,0,0,-2,1,0,0,0 | 0,0,0,-4,8 | -23552 | 1 | 1 | 1
1,-1,0,0,0,0,-1,-1,-1,0 | 0,-1,1,0,-1 | -291 | 1 | 1 | 1
1,-1,0,0,0,0,-1,-1,1,0 | 0,1,1,0,1 | -755 | 1 | 1 | 1
1,-1,0,0,0,0,1,-1,-1,0 | 0,-1,1,0,1 | -595 | 1 | 1 | 1
1,-1,0,0,0,0,1,-1,1,0 | 0,1,1,0,-1 | -195 | 1 | 1 | 1
1,-1,0,0,0,0,1,0,-2,0 | 0,-8,0,0,512 | -96468992 | 1 | 1 | 1
1,-1,0,0,0,0,1,0,2,0 | 0,8,0,0,-512 | -96468992 | 1 | 1 | 1
1,-1,0,0,0,1,-2,0,0,0 | 0,0,0,2,-4 | -7424 | 1 | 1 | 1
1,-1,0,0,0,1,-1,0,-1,0 | 0,-4,0,3,-1 | -496 | 1 | 1 | 1
1,-1,0,0,0,1,1,0,1,0 | 0,-2,0,-3,-1 | -368 | 1 | 1 | 1
1,-1,0,0,0,2,-1,0,0,0 | 0,0,0,4,-8 | -31744 | 1 | 1 | 1
1,-1,0,0,0,2,1,0,0,0 | 0,0,0,-4,-8 | -23552 | 1 | 1 | 1
1,-1,0,1,-1,0,0,0,-1,0 | 1,-1,0,1,0 | -55 | 2 | 4 | 2
1,-1,0,1,-1,0,0,0,1,0 | -1,1,0,1,0 | -39 | 2 | 4 | 2
1,-1,0,1,0,-1,0,0,0,-1 | 0,1,-1,0,-1 | -195 | 1 | 1 | 1
1,-1,0,1,0,0,0,-1,1,0 | 0,1,1,1,0 | -19 | 3 | 3 | 3
1,-1,0,1,0,0,0,0,-2,0 | 0,-8,0,64,0 | -12582912 | 2 | 4 | 2
1,-1,0,1,0,0,0,0,0,-2 | 0,0,-2,0,-4 | -3888 | 1 | 3 | 1
1,-1,0,1,0,0,0,0,2,0 | 0,8,0,64,0 | -12582912 | 2 | 4 | 2
1,-1,0,1,0,0,1,0,1,0 | 0,1,0,1,-1 | -704 | 1 | 1 | 1
1,-1,0,1,0,1,0,0,-1,0 | 0,1,0,1,0 | -48 | 2 | 8 | 2
1,-1,0,1,0,1,0,0,0,-1 | 0,-1,-1,0,-1 | -291 | 1 | 1 | 1
1,-1,0,1,0,1,0,0,1,0 | 0,3,0,3,0 | -432 | 2 | 2 | 2
1,-1,0,2,0,0,0,0,-1,0 | 0,-1,0,2,0 | -448 | 2 | 2 | 2
1,0,0,-3,0,0,0,0,-1,0 | 0,0,0,-3,0 | 1728 | 2 | 2 | 2
1,0,0,-2,-1,0,0,0,-1,0 | 1,0,0,-2,0 | 516 | 2 | 2 | 2
1,0,0,-1,0,-2,-1,0,0,0 | 0,-2,0,0,8 | -23552 | 1 | 1 | 1
1,0,0,-2,0,0,0,0,-2,0 | 0,0,0,-128,0 | 134217728 | 2 | 2 | 2
1,0,0,-2,0,0,0,0,0,-2 | 0,0,0,0,32 | -442368 | 1 | 1 | 1
1,0,0,-2,0,1,0,-1,0,0 | 0,-4,0,5,0 | -1600 | 2 | 2 | 2
1,0,0,-2,0,1,0,0,-1,0 | 0,-4,0,2,0 | 512 | 2 | 2 | 2
1,0,0,-1,-1,0,-1,0,-1,0 | 1,0,0,-1,-1 | -294 | 1 | 7 | 1
1,0,0,-1,-1,0,-1,0,1,0 | -2,0,-48,-64,-512 | -1802240 | 3 | 3 | 3
1,0,0,-1,-1,1,-1,0,0,0 | -1,1,0,0,-1 | -307 | 1 | 1 | 1
1,0,0,-1,0,-1,-1,0,0,-1 | 6,0,-207,621,-14283 | -5341513491 | 1 | 1 | 1
1,0,0,-1,0,0,-2,0,1,0 | 0,0,0,-1,2 | -1664 | 1 | 1 | 1
1,0,0,-1,0,0,-1,-1,-1,0 | 0,0,1,-1,-1 | -179 | 1 | 1 | 1
1,0,0,-1,0,0,-1,-1,1,0 | 0,0,1,-1,1 | -611 | 1 | 1 | 1
1,0,0,-1,0,0,-1,0,-2,0 | 0,0,0,-64,-512 | -96468992 | 1 | 1 | 1
1,0,0,-1,0,0,-1,0,2,0 | 0,0,0,-64,512 | -96468992 | 1 | 1 | 1
1,0,0,-1,0,1,-2,0,0,0 | 0,1,0,0,-4 | -6656 | 1 | 1 | 1
1,0,0,-1,0,1,-1,-1,0,0 | -2,0,-2,-1,-1 | -48 | 2 | 8 | 2
1,0,0,-1,0,1,-1,0,-1,0 | 0,-5,0,4,-1 | -368 | 1 | 1 | 1
1,0,0,-1,0,1,-1,0,0,-1 | -6,0,-243,-729,-19683 | -10230770691 | 1 | 1 | 1
1,0,0,-1,0,1,-1,0,1,0 | -4,0,-48,-64,-512 | -1507328 | 3 | 3 | 3
1,0,0,-1,0,2,-1,0,0,0 | 0,2,0,0,-8 | -23552 | 1 | 1 | 1
1,0,0,0,-2,0,0,-1,-1,0 | 2,0,1,0,0 | -19 | 3 | 3 | 3
1,0,0,0,-2,0,0,-1,1,0 | -2,0,1,0,0 | -35 | 3 | 3 | 3
1,0,0,0,-2,1,0,-1,0,0 | 2,0,0,1,0 | -48 | 2 | 8 | 2
1,0,0,0,-1,0,-2,0,-1,0 | 1,0,0,0,-2 | -1726 | 1 | 1 | 1
1,0,0,0,-1,0,-2,0,1,0 | -1,0,0,0,2 | -1730 | 1 | 1 | 1
1,0,0,0,-1,0,0,-1,-2,0 | 2,0,16,0,0 | -1736704 | 3 | 3 | 3
1,0,0,0,-1,0,0,-1,2,0 | -2,0,16,0,0 | -1802240 | 3 | 3 | 3
1,0,0,0,-1,1,0,-2,0,0 | 2,0,0,64,0 | -16711680 | 2 | 4 | 2
1,0,0,0,-1,1,0,-1,0,-1 | 1,0,0,1,-1 | -566 | 1 | 1 | 1
1,0,0,0,-1,1,0,-1,0,1 | 2,0,16,0,0 | -1736704 | 3 | 3 | 3
1,0,0,0,-1,1,0,-1,1,0 | 1,0,1,0,0 | -26 | 3 | 3 | 3
1,0,0,0,-1,2,0,-1,0,0 | 1,0,0,2,0 | -508 | 2 | 2 | 2
1,0,0,0,0,0,-3,0,-1,0 | 0,0,0,0,-3 | -3888 | 1 | 3 | 1
1,0,0,0,0,0,-2,-1,1,0 | 0,0,-405,0,-39366 | -1162261467 | 3 | 3 | 3
1,0,0,0,0,0,-2,0,-2,0 | 0,0,0,0,-1024 | -452984832 | 1 | 1 | 1
1,0,0,0,0,0,-2,0,0,-2 | 0,0,-7776,0,-20155392 | -10968475320188928 | 1 | 3 | 1
1,0,0,0,0,0,-2,0,2,0 | 0,0,-1536,0,-524288 | -1855425871872 | 3 | 3 | 3
1,0,0,0,0,0,0,-1,-3,0 | 0,0,81,0,0 | -1162261467 | 3 | 3 | 3
1,0,0,0,0,0,0,-2,-2,0 | 0,0,32,0,0 | -28311552 | 3 | 3 | 3
1,0,0,0,0,1,-3,0,0,0 | 0,0,0,0,-9 | -34992 | 1 | 1 | 1
1,0,0,0,0,1,-2,0,-1,0 | 0,-6,0,6,-2 | -1728 | 1 | 1 | 1
1,0,0,0,0,1,-2,0,1,0 | 0,6,0,18,18 | -15552 | 1 | 1 | 1
1,0,0,0,0,1,0,-2,0,-1 | 0,0,0,64,-512 | -130023424 | 1 | 1 | 1
1,0,0,0,0,1,0,-2,0,1 | 0,0,0,64,512 | -130023424 | 1 | 1 | 1
1,0,0,0,0,1,0,-1,-1,-1 | 0,0,1,1,-1 | -307 | 1 | 1 | 1
1,0,0,0,0,1,0,-1,-1,1 | 0,0,1,1,1 | -739 | 1 | 1 | 1
1,0,0,0,0,2,-2,0,0,0 | 0,0,0,0,-32 | -442368 | 1 | 1 | 1
1,0,0,0,0,2,0,-1,0,-1 | 0,0,0,2,-1 | -944 | 1 | 1 | 1
1,0,0,1,0,1,-1,0,-1,0 | 0,-1,0,-2,-1 | -496 | 1 | 1 | 1
1,0,0,1,0,1,0,-2,0,0 | 0,8,0,80,0 | -26214400 | 2 | 2 | 2
1,0,0,1,0,2,0,0,-1,0 | 0,4,0,5,0 | -1600 | 2 | 2 | 2
1,0,0,1,0,2,0,0,0,-1 | 0,-2,0,0,-1 | -944 | 1 | 1 | 1
2,-1,0,0,0,-1,1,0,0,0 | 0,0,0,-1,2 | -1664 | 1 | 1 | 1
2,-1,0,0,0,0,1,0,1,0 | 0,1,0,0,-4 | -6656 | 1 | 1 | 1
2,-1,0,1,0,0,0,0,-1,0 | 0,-1,0,2,0 | -448 | 2 | 2 | 2
2,0,0,-1,-1,0,0,0,-1,0 | 1,0,0,-2,0 | 516 | 2 | 2 | 2
2,0,0,-1,-1,0,0,0,0,-1 | -1,0,0,0,2 | -1730 | 1 | 1 | 1
2,0,0,-1,0,-1,0,-1,0,0 | 0,2,0,-1,0 | 128 | 2 | 2 | 2
2,0,0,-1,0,0,0,-1,0,-1 | 0,-3,0,9,-9 | -15552 | 1 | 1 | 1
2,0,0,-1,0,0,0,0,-2,0 | 0,0,0,-128,0 | 134217728 | 2 | 2 | 2
2,0,0,-1,0,1,0,-1,0,0 | 0,-2,0,3,0 | -1152 | 2 | 2 | 2
2,0,0,-1,0,1,0,0,-1,0 | 0,-2,0,-1,0 | 128 | 2 | 2 | 2
2,0,0,0,-1,0,-1,0,0,-1 | -3,-9,-477,-1431,-75843 | -158238683514 | 1 | 3 | 1
2,0,0,0,-1,0,-1,0,0,1 | -3,-9,495,1485,-81675 | -176836992750 | 1 | 3 | 1
2,0,0,0,-1,0,0,-1,-1,0 | 1,0,2,0,0 | -424 | 3 | 3 | 3
2,0,0,0,-1,0,0,-1,1,0 | -1,0,2,0,0 | -440 | 3 | 3 | 3
2,0,0,0,-1,1,-1,0,0,0 | -1,0,0,0,-2 | -1726 | 1 | 1 | 1
2,0,0,0,-1,1,0,-1,0,0 | 1,0,0,2,0 | -508 | 2 | 2 | 2
2,0,0,0,0,0,-1,-1,-1,0 | 0,0,2,0,-4 | -3888 | 1 | 3 | 1
2,0,0,0,0,0,-1,0,-2,0 | 0,0,0,0,-2048 | -1811939328 | 1 | 1 | 1
2,0,0,0,0,0,-1,0,2,0 | 0,0,0,0,2048 | -1811939328 | 1 | 1 | 1
2,0,0,0,0,0,0,-1,-2,0 | 0,0,32,0,0 | -28311552 | 3 | 3 | 3
2,0,0,0,0,1,-1,0,-1,0 | 0,-3,0,-3,-1 | -1728 | 1 | 1 | 1
2,0,0,0,0,1,0,-1,0,-1 | 0,0,0,2,-4 | -7424 | 1 | 1 | 1
2,0,0,0,0,2,-1,0,0,0 | 0,0,0,0,-16 | -110592 | 1 | 1 | 1
2,0,0,1,0,1,0,-1,0,0 | 0,2,0,3,0 | -1152 | 2 | 2 | 2
3,0,0,-1,0,0,0,0,-1,0 | 0,0,0,-3,0 | 1728 | 2 | 2 | 2
3,0,0,0,0,0,-1,0,-1,0 | 0,0,0,0,-9 | -34992 | 1 | 1 | 1
3,0,0,0,0,0,-1,0,0,-1 | 0,0,-729,0,-177147 | -847288609443 | 1 | 3 | 1
3,0,0,0,0,0,0,-1,-1,0 | 0,0,3,0,0 | -2187 | 3 | 3 | 3
3,0,0,0,0,1,-1,0,0,0 | 0,0,0,0,-3 | -3888 | 1 | 3 | 1
```

The 19 additional Lutz searches (short A,B; torsion points excluding O) are:

```
1,-1,0,-1,0,1,0,0,-1,0 | -2592,-46656 | gcd 4 | candidates 1 | y choices 50 | -36,0
1,-1,0,0,-1,1,1,0,0,0 | -1323,-42714 | gcd 7 | candidates 0 | y choices 71 | none
1,-1,0,1,-1,0,0,0,-1,0 | 1053,10206 | gcd 4 | candidates 1 | y choices 36 | -9,0
1,-1,0,1,-1,0,0,0,1,0 | 621,-12690 | gcd 4 | candidates 1 | y choices 36 | 15,0
1,-1,0,1,0,0,0,0,-2,0 | 55296,6193152 | gcd 4 | candidates 1 | y choices 113 | -96,0
1,-1,0,1,0,0,0,0,0,-2 | 0,-139968 | gcd 3 | candidates 0 | y choices 64 | none
1,-1,0,1,0,0,0,0,2,0 | 55296,-6193152 | gcd 4 | candidates 1 | y choices 113 | 96,0
1,-1,0,1,0,1,0,0,-1,0 | 864,-12096 | gcd 8 | candidates 1 | y choices 50 | 12,0
1,0,0,-1,-1,0,-1,0,-1,0 | -1323,-42714 | gcd 7 | candidates 0 | y choices 71 | none
1,0,0,-1,0,1,-1,-1,0,0 | 864,-12096 | gcd 8 | candidates 1 | y choices 50 | 12,0
1,0,0,0,-2,1,0,-1,0,0 | 864,-12096 | gcd 8 | candidates 1 | y choices 50 | 12,0
1,0,0,0,-1,1,0,-2,0,0 | 82512,-991872 | gcd 4 | candidates 1 | y choices 92 | 12,0
1,0,0,0,0,0,-3,0,-1,0 | 0,-139968 | gcd 3 | candidates 0 | y choices 64 | none
1,0,0,0,0,0,-2,0,0,-2 | 0,-235092492288 | gcd 3 | candidates 0 | y choices 256 | none
2,0,0,0,-1,0,-1,0,0,-1 | -946971,-960805962 | gcd 3 | candidates 0 | y choices 131 | none
2,0,0,0,-1,0,-1,0,0,1 | 942597,-875775402 | gcd 3 | candidates 0 | y choices 261 | none
2,0,0,0,0,0,-1,-1,-1,0 | 0,-139968 | gcd 3 | candidates 0 | y choices 64 | none
3,0,0,0,0,0,-1,0,0,-1 | 0,-2066242608 | gcd 3 | candidates 0 | y choices 96 | none
3,0,0,0,0,1,-1,0,0,0 | 0,-139968 | gcd 3 | candidates 0 | y choices 64 | none
```

## Replay routines

Use ordered triples as columns in expand; exact Number arithmetic for small geometry/point counts, BigInt for invariants and torsion.

```js

const mons=[[0,0,3],[1,0,2],[0,1,2],[2,0,1],[1,1,1],[0,2,1],[3,0,0],[2,1,0],[1,2,0],[0,3,0]];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),evalF=(F,t)=>F.reduce((s,c,i)=>s+c*mons[i].reduce((q,k,j)=>q*t[j]**k,1),0);
function grad(F,t){return [0,1,2].map(j=>F.reduce((s,c,i)=>{let m=mons[i].slice();if(!m[j])return s;let k=m[j]--;return s+c*k*m.reduce((q,k,j)=>q*t[j]**k,1)},0))}
function expand(F,B){
 let C={};for(let i=0;i<10;i++)if(F[i]){let p={"000":F[i]};for(let j=0;j<3;j++)for(let k=0;k<mons[i][j];k++){let r={};for(let [m,c]of Object.entries(p))for(let l=0;l<3;l++){let a=m.split("").map(Number);a[l]++;let key=a.join("");r[key]=(r[key]||0)+c*B[l][j]}p=r}for(let [m,c]of Object.entries(p))C[m]=(C[m]||0)+c}
 return C;
}
const invs=A=>{let [a1,a2,a3,a4,a6]=A.map(BigInt),b2=a1*a1+4n*a2,b4=2n*a4+a1*a3,b6=a3*a3+4n*a6,b8=a1*a1*a6+4n*a2*a6-a1*a3*a4+a2*a3*a3-a4*a4,c4=b2*b2-24n*b4,c6=-b2*b2*b2+36n*b2*b4-216n*b6,del=-b2*b2*b8-8n*b4*b4*b4-27n*b6*b6+9n*b2*b4*b6;return {c4,c6,del}}
function model(F){let pts=[];for(let a=-5;a<=5;a++)for(let b=0;b<=5;b++)if(gcd(a,b)===1&&(b||a===1)&&evalF(F,[a,b,0])===0)pts.push([a,b,0]);
 for(let P of pts){let l=grad(F,P),U,V;if(l[0]){V=[1,0,0];U=[-l[2],0,l[0]]}else if(l[1]){V=[0,1,0];U=[0,-l[2],l[1]]}else if(l[2]){V=[0,0,1];U=P[0]?[0,1,0]:[1,0,0]}else continue;
 let C=expand(F,[U,P,V]);if(C["030"]||C["120"]||C["210"]||C["021"]===0)continue;let a=C["300"],b=C["201"],c=C["102"],d=C["003"],e=C["111"],f=C["012"],g=C["021"];if(!a||!g)continue;
 let A=[e,-b*g,-a*g*f,a*g*g*c,-a*a*g*g*g*d], inv=invs(A);return {F,pts,P,U,V,A,...inv};
 }
 return {F,pts,error:true};
}
function points(A,p){let [a1,a2,a3,a4,a6]=A.map(x=>(x%p+p)%p),n=1;for(let x=0;x<p;x++)for(let y=0;y<p;y++)if((y*y+a1*x*y+a3*y-x*x*x-a2*x*x-a4*x-a6)%p===0)n++;return n}

```

For each original infinity point S≠P set z=det(U,P,S), x=det(S,P,V)/z, y=det(U,S,V)/z. Map to (X,Y) as above, then to (X',Y'); multiply by gcd using the rational group law below. The 19 Lutz calls use the same gcd and short model.

```js

const abs=x=>x<0n?-x:x;const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const isqrt=n=>{if(n<0n)throw Error("negative");let l=0n,r=1n;while(r*r<=n)r*=2n;while(r-l>1n){let m=(r+l)/2n;if(m*m<=n)l=m;else r=m}return l};
const Q=(a,b=1n)=>{if(!b)throw Error("zero denominator");let g=gcd(a,b);if(b<0n)g=-g;return [a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function roots(A,C){let R=1n+(abs(A)>abs(C)?abs(A):abs(C)),f=x=>x*x*x+A*x+C,segments=[];if(A>=0n)segments=[[-R,R,1n]];else{let k=isqrt((-A)/3n),j=3n*k*k===-A?k:k+1n;segments=[[-R,-j,1n],[-k,k,-1n],[j,R,1n]]}let rs=new Set;for(let [l,r,s]of segments){if(l>r)continue;while(l<=r){let m=(l+r)>>1n,g=s*f(m);if(!g){rs.add(m.toString());break}if(g<0n)l=m+1n;else r=m-1n}}return [...rs].map(BigInt)}
function factors(n){n=abs(n);let ans=[];for(let p=2n;p*p<=n;p+=(p===2n?1n:2n)){let k=0;while(n%p===0n){n/=p;k++}if(k)ans.push([p,k])}if(n>1n)ans.push([n,1]);return ans}
function addP(A,P,Qp){if(!P)return Qp;if(!Qp)return P;let [x,y]=P,[u,v]=Qp;if(eq(x,u)&&eq(y,neg(v)))return null;let s=eq(x,u)?div(add(mul(Q(3n),mul(x,x)),Q(A)),mul(Q(2n),y)):div(sub(v,y),sub(u,x));let X=sub(sub(mul(s,s),x),u),Y=sub(mul(s,sub(x,X)),y);return [X,Y]}
function orderDiv(A,P,m){let R=null;for(let i=0;i<m;i++)R=addP(A,R,P);return !R}
function torsion(r){
 let A=-27n*BigInt(r.c4),B=-54n*BigInt(r.c6),disc=4n*A**3n+27n*B*B;
 let fs=factors(disc),ys=[1n];for(let [p,k]of fs){let old=ys.slice();for(let j=1;j<=Math.floor(k/2);j++)ys.push(...old.map(x=>x*p**BigInt(j)))}ys.push(0n);
 let ts=[];let cand=0;
 for(let y of ys)for(let x of roots(A,B-y*y)){for(let k of y?[1n,-1n]:[1n]){let P=[Q(x),Q(k*y)];cand++;if(orderDiv(A,P,r.bound))ts.push([x.toString(),(k*y).toString()])}}
 return {F:r.F,A:A.toString(),B:B.toString(),bound:r.bound,inf:r.pts.length,actual:ts.length+1,ts,cand,ys:ys.length};
}
```

Three archive lenses: [marked mod-37 torsion port](https://github.com/eliottcassidy2000/abstract-structures/commit/41a8790d19281bf19396099b95d2a4a3fb317076) separates arithmetic order from a named point; [two-mark chart descent](https://github.com/eliottcassidy2000/abstract-structures/commit/ee5490eee27a5bdfab68b87372ed6fc8aa31fcde) retains the open set under changing coordinates; [literal principal ramification](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-3931-degree-two-pole-cubic-principal-ramification-no-atlas.md) motivates keeping the original infinity mark. This does not settle ranks or prove H_3(5)=56.
