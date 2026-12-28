# Kaprekar self-difference beyond decimal
Source: https://github.com/eliottcassidy2000/math/commit/9ba59333f34bcdd3afdeb148af6455a7ba2c4902 (S116j6, 6174).

Use four digits including leading zeros in base B≥2. For sorted digits a≥b≥c≥d let x=a−d,y=b−c, 0≤y≤x<B. One Kaprekar step is x(B³−1)+y(B²−B). For x=y=0 output is 0; for y=0<x the output digits are (x−1,B−1,B−1,B−x). For y>0 they are (x,y−1,B−1−y,B−x), by literal borrowing. A nonzero fixed point must have the same sorted extreme and middle gaps after this step, which suffices since the whole output depends only on those gaps.

For y=0 the middle gap can be zero only if max(x−1,B−x)=B−1, i.e. x=1. The outer gap then B−1 forces B=2. For y>0 label digits 0,1,2,3 in the displayed order. For each of all 24 permutations i,j,k,l, solve d_i−d_l=x and d_j−d_k=y as two linear equations in x,y; every coefficient matrix has nonzero determinant. Impose d_i≥d_j≥d_k≥d_l and 1≤y≤x≤B−1. The surviving real parameter intervals are:

| ordering | x | y | B interval |
|---|---:|---:|---:|
| 0231 | 3 | 1 | [4,5] |
| 0312 | 3−B | B−1 | {2} |
| 0321 | 1 | 1 | {2} |
| 2031 | 3B/5 | B/5 | [5,∞) |
| 3012 | 1 | 1 | {2} |
| 3021 | B−1 | 3−B | {2} |

This table is an exact finite linear-elimination certificate: substitute the four affine digit functions, solve the two linear equations and intersect the five ordering/gap inequalities and B≥2 (the remaining 18 intersections are empty). Integrality now gives nonzero fixed points only for B=2 (x,y)=(1,0),(1,1), B=4 (3,1), and B=5m (3m,m). The actual fixed digits for B=5m are (3m,m−1,4m−1,2m), including 6174 at m=2. In B=4 they are (3,0,2,1); in B=2 the two values are 0111 and 1001. Therefore the decimal factorization 2·3²·7³ is a special base's arithmetic echo, while the stable general structure is a 5-divisibility gate from four affine gaps. No assertion of convergence or absence of longer cycles in other bases.
