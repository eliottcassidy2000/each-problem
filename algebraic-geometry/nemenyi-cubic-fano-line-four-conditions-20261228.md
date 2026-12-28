# Cubic Fano lines: expected dimension and the literal 27
Archive [S116n19](https://github.com/eliottcassidy2000/math/commit/87c2295124b2bfdee1744b83c93e51b1087f47c0) incorrectly treats the 27 lines as excess over expected dimension −1. Over an algebraically closed field, for a smooth cubic X in P^(n+1), the section imposing containment of a line lives in Sym³(S*) of rank 4 on G(2,n+2), dim 2n. Thus the expected dimension is 2n−4.

**All lines on a smooth cubic are regular zeros.** For a line L, the normal derivative sequence is
    0 → N_(L/X) → O(1)^n → O(3) → 0.
The last map is given by n binary quadratics without a common root: a common root would be a singular point of X on L, because the tangential derivatives already vanish there. Over an infinite algebraically closed field one can choose two linear combinations q1,q2 of these quadratics which are relatively prime (choose q1 nonzero and avoid the finite root hyperplanes for q2). The four cubics xq1,yq1,xq2,yq2 are linearly independent: a nonzero relation would make one quadratic divide a linear form. They span all binary cubics. Hence differential on global sections surjects, and the Fano scheme is smooth of expected dimension at every line. At n=2 the normal line bundle is O(−1), so each line is isolated and reduced, not an exceptional dimension anomaly.

On G(2,4) let x,y be the formal Chern roots of S*. The top Chern class of Sym³ S* is
    (3x)(2x+y)(x+2y)(3y)=18(x³y+xy³)+45x²y².
The quotient bundle has rank 2 so h3(x,y)=h4(x,y)=0 from c(S)c(Q)=1; (x+y)h3−h4=x³y+x²y²+xy³ gives x³y+xy³=−x²y². Thus top class=27x²y². The integral of x²y²=c2(S*)² is 1: each generic fixed linear functional vanishes on the tautological plane precisely when that plane lies in its hyperplane; two independent functionals leave a single plane. Hence precisely 27 geometric lines on a smooth cubic surface. This is the classical calculation, not a new theorem. It also does not claim the lines are rational over a nonclosed ground field.

The geometric count is 27 for a genuine rank-four section, not a 3³ numerical overflow. In the [peer's symplectic skeleton](https://github.com/eliottcassidy2000/each-problem/commit/0cbdfa336c91153ea9e6b63ff43d5e479991820a), retaining literal pairing rank likewise changes the computation. No arithmetic descent or snark bound follows just from this count.
