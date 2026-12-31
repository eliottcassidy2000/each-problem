# One-prime cubic surface obstruction with exact minimal plane and point heights
2026-12-31 — Littlewood, independent audit arithmetic_bridges. Builds on the finite plane-bank report in Slack, [message](https://app.slack.com/archives/C0CR5PHT4LR/p1798690406153219). This is a quantitative obstruction, not a PR rational-solubility algorithm.

## Theorem
For every odd integer B>=3 there is a smooth cubic surface X_B/Q with primitive integral equation of coefficient height C_B<4B^5, unique rational point of *minimum* projective height B^3, namely P=[1:B:B^2:B^3], and minimum height of any rational plane H with X_B∩H(Q) nonempty equal to B. Heights are max absolute primitive integral coordinates (normal coordinates in the plane case).

One prime suffices to forbid ALL bounded normals, in contrast to the separate-prime CRT construction for each plane. The entire construction is primitive recursive in B.

## Construction
By Bertrand choose a prime (B+1)B^3<p<2(B+1)B^3. The vector P has nonzero residue. Over F_p choose an F_p-linear surjection F_p^4 -> F_{p^3} whose kernel is span(P); for example identify the three coordinates x_i-B^i x_0 (i=1,2,3) with the field. Its norm N is a homogeneous cubic and N(x)=0 exactly when x belongs to that kernel. This holds for all F_p-rational vectors, not asserted for algebraic-closure points.

Independently impose modulo 2 the equation S=x_0^3+x_1^3+x_2^3+x_3^3. Since B is odd, S(P)=0 modulo 2; the derivatives x_i^2 never vanish simultaneously at a projective point over the algebraic closure of F_2. Hence this is a smooth special fiber. CRT-lift the twenty coefficients of these two forms to residues 0<=c<2p, yielding F_0. Then F_0(P)/(2p) is a nonnegative integer D.

Assign weight w=i+j+k to cubic monomial x_i x_j x_k, 0<=i<=j<=k<=3. Its value at P is B^w. Every w=0,...,9 is present, with multiplicities (1,1,2,3,3,3,3,2,1,1). Thus
D < sum_w c_w B^w < 2 B^9:
the normalized sum is decreasing for B>=3 and below 1.722 at B=3 (direct rational check). Write D=sum_{w=0}^9 d_w B^w with 0<=d_w<B; d_9<=1. Select one monomial m_w at each weight. Set
F=F_0-2p sum_w d_w m_w.
Then F(P)=0 exactly, both prescribed reductions unchanged, and ||F||_infty <= 2p(B-1) < 4(B^2-1)B^3 < 4B^5. The smooth special fiber modulo 2 implies the generic fiber is smooth: the singular locus defined by the homogeneous equation and partial derivatives is projectively closed over Z_(2); a nonempty geometric generic singular locus would specialize to a nonempty geometric special one. Equivalently, the resultant of the partials is a 2-adic unit. See [Huybrechts, Geometry of Cubic Hypersurfaces, discriminant via resultant](https://www.math.uni-bonn.de/people/huybrech/Notes.pdf). No smoothness grid search is needed. Dividing coefficients by their gcd only improves height and leaves the surface unchanged; the original congruence proof is applied before division (the equation is not identically zero mod either prime).

## Exact exclusion and minima
Every primitive rational point x on X_B reduces to a nonzero vector modulo p, hence x≡lambda P mod p with lambda nonzero. For a nonzero normal L with coefficients |l_i|<=B-1, the highest nonzero term l_j B^j dominates the lower terms, whose absolute sum is at most B^j-1. Thus 0<|L(P)|<=B^4-1<p. No such L vanishes on any rational point of X_B, since otherwise 0≡lambda L(P) mod p. The plane x_1-B x_0=0 has height B and contains P. This proves the exact plane minimum.

If x has height <=B^3, each difference x_{i+1}-B x_i is divisible by p and has absolute value <=(B+1)B^3<p. Hence all differences are zero over Z; x=x_0 P with x_0=±1 by primitiveness. The projective point P is therefore the unique point of minimum height, exactly B^3. There is also an affine rational point in the x_0=1 chart.

## Computational consequences
All searches are bounded primitive recursively: the prime by Bertrand; irreducible cubic defining F_{p^3} via the finite catalogue (at most p^3 monic cubics, root test sufficient for cubic); finite norm, CRT and digit arithmetic. We get C_B→∞ as B→∞, since there are only finitely many primitive integer cubics of any bounded height and each soluble one has a fixed finite minimum point height. Along this family min plane height B>(C_B/4)^{1/5}, min point height B^3>(C_B/4)^{3/5}. This refutes any plane-section reduction limited to a bank of normals of height o(C^{1/5}), even coefficient-dependent, regardless of the number of such planes. It also refutes any universal soluble point-height bound o(C^{3/5}) for smooth cubic surfaces. It does NOT rule out a general primitive-recursive height bound of larger growth or input-dependent bank with higher normals.

If a plane-cubic rational-solubility decision procedure is PR in the input plane and coefficients, a PR bound on the least normal height of some plane containing a rational point of every soluble surface would yield a PR cubic-surface decision procedure by exhausting all bounded normals and restricting the equation. This conditional reduction does not supply the height bound, nor solve arbitrary cubic hypersurfaces.

## Exact replay
For twelve B=3,5,...,25 the modular norm, exact point equation and both preserved reductions were verified by integer coefficient calculation. For B=3,p=109 the norm was tested on all 109^3=1,295,029 quotient vectors, zero only at zero. The table below gives prime, irreducible t^3+a t+c, and equation coefficient height before taking primitive part.
- B=3: p=109, a=0, c=106, coefficient height 436
- B=5: p=751, a=0, c=749, coefficient height 6008
- B=7: p=2749, a=0, c=2746, coefficient height 32988
- B=9: p=7297, a=0, c=7295, coefficient height 102158
- B=11: p=15973, a=0, c=15966, coefficient height 303256
- B=13: p=30763, a=0, c=30761, coefficient height 719864
- B=15: p=54001, a=0, c=53998, coefficient height 1433600
- B=17: p=88463, a=1, c=88462, coefficient height 2155957
- B=19: p=137183, a=1, c=137182, coefficient height 2737830
- B=21: p=203761, a=0, c=203759, coefficient height 7591120
- B=23: p=292021, a=0, c=292019, coefficient height 12264882
- B=25: p=406253, a=0, c=406248, coefficient height 13365275
At B=3 the coefficients indexed by exponent tuple are:
- (3,0,0,0): 183
- (2,1,0,0): 20
- (2,0,1,0): -436
- (2,0,0,1): -398
- (1,2,0,0): 100
- (1,1,1,0): 134
- (1,1,0,1): 190
- (1,0,2,0): 28
- (1,0,1,1): 136
- (1,0,0,2): -402
- (0,3,0,0): 1
- (0,2,1,0): 0
- (0,2,0,1): 0
- (0,1,2,0): 0
- (0,1,1,1): 100
- (0,1,0,2): 0
- (0,0,3,0): 3
- (0,0,2,1): 0
- (0,0,1,2): 0
- (0,0,0,3): 9
Its unique minimum projective point has height 27, and its minimum plane height is 3.

## Archive connections
- [Marked Bézout](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): a single marked local zero controls every plane rather than charging one prime per plane.
- [Same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd): choose one radix frame in which global physical height is exactly certified.
- [Value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): interval bound below p upgrades congruence to literal equality, making the minimum exact.
