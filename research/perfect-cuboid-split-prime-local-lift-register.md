# Perfect cuboid split primes: transverse walls and one tangent register

2026-12-26. Extends the [nonsplit mass recursion](https://github.com/eliottcassidy2000/each-problem/commit/0f8cde713b476b1e4da4547b8c034410f6d904d1) to odd p≡1 mod4. All masses are edge probabilities; no global rational cuboid is obtained.

Write C_k for the square-test probability of the three faces and space sum at precision k, Q_k for the two-edge sum test, U_k for a uniformly chosen scalar being a square, S_k for that test conditioned on the scalar being divisible by p, and J_k for the joint square tests of u,u+w² with independent uniform u,w. Subscripts ≤0 mean one. For k=1, U_1=(p+1)/(2p), S_1=1. For k≥2:
```
U_k=(p−1)/(2p)+p^−2 U_(k−2),   S_k=p^−1 U_(k−2).
Q_k = [(p−1)^2/2 + 2(p−1) S_k + Q_(k−2)]/p²   (k≥1).
```
The pair formula also follows by changing coordinates to a+ib,a−ib, which are independent uniform at split p. Its limit is (p²+1)/(2(p+1)²).

For J_k normalize u by w² when w is a unit. Of the p normalized scalar residues for u, (p−5)/4 have u and u+1 both nonzero squares, and the only admissible zero cases are 0 and −1. Put V_k=(p−5)/(4p)+(2/p)S_k. For w divisible by p and k≥2, u must be a unit square or divisible by p²; in the second case scale down both u and w. Thus
```
J_1=(1−1/p)V_1 + (p+1)/(2p²).
J_k=(1−1/p)V_k + (p−1)/(2p²) + p^−3 J_(k−2)  (k≥2).
J_infty = p(p−1)²/[4(p+1)(p²+p+1)].
```

## Split primitive strata

Let T_j count admissible finite-field all-unit triples with exactly j of the four sums equal to zero, where j=0,1,2. On an all-unit residue disc, the squared edges are independent uniform coordinates in their residue discs (unit derivative). There is no possible space-zero/face-zero intersection: their difference is the third square, a unit. Two zero faces are transverse linear forms in the squared coordinates; three zero faces are impossible at odd p with unit coordinates. Hence probabilities on these discs are S_k^j, literally independent when j=2.

With two units and one nonunit edge z, both faces involving z are unit squares. A regular unit face for the two units is also the residue of the space sum. There are 3(p−1)(p−5)/2 regular admissible cards and 6(p−1) singular cards. In the latter case the pair face s is uniform in pZ_p independently of z, and the space sum is s+z². At k≥2, making s a square first costs p^−1 to put s in p²Z_p. After scaling, the remaining test is J_(k−2), not two independent factors S_k. Set L_1=1 and L_k=p^−1 J_(k−2) for k≥2.

With one unit edge all three sums involving it lift automatically, and the remaining face costs Q_(k−2). With no units scale the entire triple. The resulting exact recursion is
```
C_k = [T_0+T_1 S_k+T_2 S_k²+3(p−1)(p−5)/2
       +6(p−1)L_k+3(p−1)Q_(k−2)+C_(k−2)]/p³.
```

Direct finite residue replay:
```
(p,k)   pair count   triple count
5,1          17             37
5,2         265           2225
5,3        6025         165125
13,1         97            349
13,2      12649         426049
17,1        161            817
17,2      37825        1742177
```
At p=5,13,17 the all-unit vectors (T_0,T_1,T_2) are respectively (0,0,0),(0,96,0),(0,192,192), giving full Haar masses 451/11532, 163451/2187948, 327493/5089446. At infinite precision the primitive-conditional mass equals the full mass by homogeneity. The replay uses the square set mod p^k and direct tests of all sums; it does not factor the space and face indicators independently.

Archive lenses: [overlapping magic-square transversals](https://github.com/eliottcassidy2000/math/commit/dfb89af86c99602a6776f3abc7c29c2a09c17709) motivates keeping the rank of the overlapping constraints; [transverse prime-square gluing](https://github.com/eliottcassidy2000/math/commit/bc6a2f884973928d62d324bca94e760a85772565) separates genuine joint lift data from the individual reductions; [Paley split discriminant](https://github.com/eliottcassidy2000/math/commit/c017ddaeb83a1dc5b46a55ffdc6a265ed05854e9) suggests distinguishing the split chart before trying to price it.
