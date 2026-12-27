# Transfer 799 — A dimension-independent Cayley quarter-turn

Source [S116i4](https://github.com/eliottcassidy2000/math/commit/036ad537edf1351514ab69dfddee8d9569ccbc8d) relates Cayley-Dickson dimensions to Q(1−2^−k)=2^(k+1)−1. The numerical identity is exact for every k≥0, including sedenions and beyond; it cannot by itself detect division, commutativity or the Hamilton-path obstruction at 7.

## Euclidean construction and proof
For x=(a,y)∈R×R^(d−1), put r²=a²+||y||² and define
Q_d(x)=((1−r²),2y)/(1−2a+r²).
At x=1 send to infinity and at infinity send to −1. For d=1,2,4,8 this agrees with the real/complex/quaternion/octonion formula (1+x)(1−x)^−1: each element lies in its associative real two-dimensional slice, and conjugation computes the inverse. No multiplication of two independent imaginary directions is necessary.

Inverse stereographic coordinates on S^d are (A,Y,B)=(2a,2y,r²−1)/(1+r²). Substitution yields (A,Y,B)↦(−B,Y,A). Thus Q_d is a literal quarter rotation in one real plane in every positive integer dimension, irrespective of whether any normed division algebra exists. Its square negates both A and B and fixes Y; fourth power is identity. When d≥2 its fixed locus is S^(d−2) (a=0,||y||=1), and outside it every orbit has exactly four points. When d=1 the fixed locus is empty. On the complement use y∈open B^(d−1) plus the angle of (A,B); quotient by Q_d multiplies that angle by four. The quotient including the fixed locus is homeomorphic to S^d: preserve Y and radius sqrt(1−||Y||²), replace angle θ by 4θ. This is a branched quotient along the fixed locus for d≥2.

At d=4 this is a rotation on S⁴, not the Hopf bundle S³→S² or S⁷→S⁴. At d=8 it is on S⁸, not S¹⁵→S⁸. The construction exists even at d=16. Hence Adams/Hurwitz and the period four identity are distinct theorems. This supplies an exact solid-symmetry carrier for the 3,7,15 ladder without claiming a new obstruction to Fermat primes or tournament H=7. The archive's own four-real-mark orbit survives in every dimension; the growing fixed sphere is the genuinely dimension-sensitive datum.