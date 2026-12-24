# Named matching-seam inverse: first singularity at twelve ports

Companion to [S257](nemenyi-s257-all-seam-matching-negative-mode.md). The full matching connectivity matrix A_r (r pairs, 2r ports) has exact raw inverse-column denominator 2,8,48,384 for r=2,3,4,5 respectively, and is singular at r=6. This is a finite closed boundary, not an all-r nondegeneracy claim.

Fix a reference matching M0. The stabilizer's orbits on matchings are indexed by integer partitions of r: superimpose M0 and M and halve the alternating-component lengths, counting doubled common edges as length one. Any invariant column is a function of this partition. For each type alpha choose representative M_alpha and define B(alpha,beta) as the number of N of type beta relative to M0 for which M_alpha union N is connected. Then A_r f evaluated at M_alpha equals (Bf)_alpha. Seeking A_r f=e_M0 reduces exactly to Bf=e_(1^r). If solvable, symmetry transports this column to every reference matching, proving the full inverse exists. If a nonzero radial function is annihilated, full A_r is singular.

Exact quotient data, partitions ordered as shown. Rows of B:
```
r=2: 11,2
0 2
1 1
r=3: 111,21,3
0 0 8
0 4 4
1 3 4
r=4: 1111,211,22,31,4
0 0 0 0 48
0 0 8 16 24
0 8 4 16 20
0 6 6 12 24
1 6 5 16 20
r=5: 11111,2111,221,311,32,41,5
0 0 0 0 0 0 384
0 0 0 0 96 96 192
0 0 32 32 64 96 160
0 0 24 24 72 72 192
0 12 24 36 60 108 144
0 8 24 24 72 96 160
1 10 25 40 60 100 148
r=6: 111111,21111,2211,222,3111,321,33,411,42,51,6
0 0 0 0 0 0 0 0 0 0 3840
0 0 0 0 0 0 384 0 768 768 1920
0 0 0 64 0 384 256 192 576 768 1600
0 0 96 32 64 384 224 288 480 960 1312
0 0 0 48 0 288 288 144 576 576 1920
0 0 72 48 48 336 240 216 576 864 1440
0 18 72 42 72 360 216 324 504 864 1368
0 0 48 48 32 288 288 144 624 768 1600
0 16 72 40 64 384 224 312 488 896 1344
0 10 60 50 40 360 240 240 560 800 1480
1 15 75 41 80 360 228 300 504 888 1348
```
Integer numerator columns for r=2..5:
```
(-1,1)/2
(-1,-1,1)/8
(1,-1,-3,0,1)/48
(17,1,1,-3,-3,1,1)/384
```
Multiplication by each B directly gives e_1. Because an entry is +/-1/D, all raw column depths equal v_p(D); invertibility physically fails already at r=6 where B annihilates
`(96,0,8,24,-12,-6,6,4,-4,1,0)`.
This exhibits a literal null function with nonzero value at the reference matching. Negative edge modes alone do not predict either the raw denominator or this higher-mode nullity.

Reproduction: generate matchings recursively by pairing the smallest unpaired vertex with each other unpaired vertex. For two matchings form adjacency lists with duplicate edges and BFS connected components; their half-sizes form the partition. Fix adjacent-pair reference, choose first representative of every type, and count types among partners whose union is connected. Integer-count quotient matrices above result from 3,15,105,945,10395 matchings. Check the displayed vectors by integer matrix multiplication; no numerical rank estimate is needed. This is a physical seam-context matrix on matching blocks, not the full space of arbitrary Hamilton-path profiles.
