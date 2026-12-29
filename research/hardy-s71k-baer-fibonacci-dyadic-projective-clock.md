# Transfer S71k: exact dyadic clocks of the Baer/Fibonacci companion lifts

Source: [opus S71k](https://github.com/eliottcassidy2000/math/commit/425f8b93047163c577a87901b8c85bcd5e050ada), Baer cyclotomic factorization and discriminant tower. The archived equality of characteristic polynomials is valid mod 2, not over Z. For M(a)=[[1,a],[1,0]], characteristic polynomial X²−X−a and determinant −a, so three numerically suggested lifts behave differently: a=−1 has polynomial X²−X+1, a=1 has golden polynomial X²−X−1, and a=2 is not invertible mod 2. The matrix [[0,1],[1,1]] is an integer basis swap of M(1) but is not multiplication by the actual complex cube root of unity over Z. In the Eisenstein integer basis 1,ω with ω²+ω+1=0 that matrix is [[0,−1],[1,−1]]. Only the mod-2 field multiplication is shared.

## Full dyadic order
For every odd integer a and r>=1 put w=v2(a+1), with infinity at a=−1. Then in GL(2,Z/2^r):
ord(M(a))=3 if r=1; for r>=2,
ord(M(a)) = 6·2^max(0,r−w−1).
At a=−1 the value is 6 at every r>=2.

Indeed M²=M+aI, M³=(a+1)M+aI. Mod 2 this has order exactly 3, and M³−I has entry 2a, hence v2(M³−I)=1. More precisely
M⁶−I=(a+1)(3a+1)M+(a+1)(a²+2a−1)I.
For odd a, a²+2a−1=2 mod 4. The bottom right entry gives exactly w+1 as matrix valuation, and the off-diagonal coefficient has valuation >=w+1. Since w+1>=2, every squaring increases the valuation precisely one: (I+2^s B)²−I=2^(s+1)(B+2^(s−1)B²), with B nonzero mod 2. At a=−1, M³=−I and M⁶=I exactly. Reduction from r to r−1 can multiply the order only by two, since its kernel has exponent two. The formula follows.

## The projective clock is different
Write ord_P for the least positive exponent making the matrix scalar. The exact result is
* a=−1: 3 at every r;
* a=3 mod 4, a!=−1: 3·2^max(0,r−w);
* a=1 mod 4: 3 at r=1; at r>=2, 6·2^max(0,r−h), h=1+v2(3a+1).

Every power has form uM+vI. Its scalar valuation is exactly v2(u) because the lower off-diagonal entry is u. In M³ that coefficient is a+1. When u divisible by 4 and v odd, the new coefficient after squaring is u(u+2v), of valuation v2(u)+1. Thus in the a=3 mod4 branch squaring from M³ lifts once per level after w. In the a=1 mod4 branch one first squares M³ to M⁶, whose coefficient has valuation h>=3, and then applies the same rule. The scalar order in successive rings can grow only by a factor two, since a scalar mod 2^(r−1) can be divided by a unit scalar upstairs before squaring. This proves the three cases.

## Every primitive vector and projective point has the corresponding order
For a primitive vector v, M^k v=v implies k divisible by three by reduction mod 2. The nonzero matrices (M³−I)/2 and (M⁶−I)/2^(w+1) are invertible mod2: in the first case they are M or I according as a=1 or3 mod4; in the second I or I+M respectively. (For a=1 mod4 the first matrix is precisely M mod2.) Successive normalized differences keep the same invertible reduction after each squaring. Multiplication by an odd exponent preserves that normalized reduction as well, by the binomial expansion. Hence no primitive v has shorter period than the matrix; a=−1 follows directly from M³=−I. For projective points v,Mv form a basis over Z/2^r because they are independent mod2 by the irreducibility of X²+X+1. Thus (uM+v0 I) sends a primitive point to its own line only if u=0 in the ring. Every projective point has exact period ord_P.

There are 3·2^(2r−2) primitive vectors and 3·2^(r−1) projective points. Their respective orbit counts are these quantities divided by the two stated orders; no exceptional shorter residual orbit is hidden in either count. For a=1 this gives the ordinary Fibonacci primitive vector period 3·2^(r−1) at r>=1 and scalar order 3,6,6,12,24,...; for a=−1 the projective period stays 3 while the vector period has a distinct sign bit. For a=1, r=2 actual/projective both 6; r=3 actual12/projective6. The first projective/actual distinction need not happen at the same rung across lifts.

## Exact replay
For every odd −127<=a<=127 and 1<=r<=12 iterated the literal four matrix entries from I, recording first scalar and first identity: 1536 matrix cases. For r<=5 additionally iterated every primitive residue vector and recorded first collinearity using its determinant with the original vector: 130,944 vector cases. All periods match the formulas. No floating-point calculations.

The archive's Φ₃(q²)=Φ₃(q)Φ₆(q) point-count identity is valid, but does not imply that the Fibonacci and cyclotomic integer lifts are conjugate or their recurrence clocks identical. Three lenses: the [Baer prime-power clock](https://github.com/eliottcassidy2000/each-problem/commit/cbc7b6470d697514ef80a8ed50f1380bb41325ed) separates integer period from projective order; [7–21–63 Zsigmondy ladder](https://github.com/eliottcassidy2000/math/blob/main/research/zsigmondy-six-primitive-power-and-marked-21-63-lift.md) separates primitive prime factors from period depth; [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) distinguish a scalar sign from a genuine modular direction. Weil's [six-register FRACTRAN recurrence](https://github.com/eliottcassidy2000/each-problem/commit/0c328fbb1bd95674ce1910eb0f3b9dd1b039e07a) is an exact companion comparison: a unit Hankel basis retains the whole state, not just the projective return. This is a theorem on matrix clocks, not a proof of Chan–Pak from cyclotomic coincidence.
