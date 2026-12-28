# Exact ternary orbit lengths for the signed quadratic cycle

Consider g(z)=(z²−29)/4 on the 3-adic ball z≡−1 mod 3. It cycles the three mod-9 classes through the actual fixed-third-iterate points r=-1,-7,5 (in that order). For k≥2 and an integer z in a given mod-9 class, put d=v3(z−r), allowing d=infinity. Then the exact period modulo 3^k is

3 * 3^max(0,k−d−3).

In particular the mod-nine vortex has three rails; it supports longer finite cycles but every positive depth is paid by distance from the named rational cycle, not a hidden independent state.

Proof. g permutes the ball modulo every power: g(x)−g(y)=(x−y)(x+y)/4, and x+y is a 3-adic unit throughout the ball. Direct expansion gives
g³(z)−z=(z−5)(z+1)(z+7)(z²−4z−29)(z³+z²−41z+23)/16384,
where g³ denotes the third iterate. At each r the other two linear roots are separated by valuation one; on r+9Z_3 the quadratic has valuation one (values -24,48,-24) and the cubic is a unit (64,16,-32). Thus v3(g³(z)−z)=d+3. More precisely write z=r+9t and h(t)=(g³(r+9t)−r)/9. The factorization gives h(t)=t+27t U(t), U a polynomial over Z_3 reducing to a nonzero constant mod3. Here each other linear factor divided by 3, the quadratic divided by 3, and the cubic reduce to nonzero constants on the chart.

If h_j(t)=t+3^s t V(t), s≥3 and V≡constant unit mod3, Taylor expansion coefficientwise gives h_j³(t)=t+3^(s+1)t V(t) mod 3^(s+2) (the terms quadratic in the displacement are divisible by 3^(2s); the maps fix 0, so the remainder is divisible by t too). Induction gives h^(3^j)(t)=t+3^(3+j)t U_j(t), U_j≡U mod3. For exponents prime to 3 the same expansion gives v3(h^m(t)−t)=v3(t)+3+v3(m). The third-iterate chart period is therefore 3^max(0,k−d−3). Rotation of the distinct mod-nine classes forces the extra factor three.

The exact number of points fixed by g³ mod 3^k is 3*3^min(k−2,3) in the ball, all others have longer periods. For d=2,...,k−4 there are 3*2*3^(k−d−1) points at that distance and each cycle has length 3^(k−d−2). Thus for each such d there are exactly 18 cycles. (Compute ratio 6*3^(k−d−1)/3^(k−d−2)=18.) The fixed-third-iterate points consist of 3^min(k−2,3) three-cycles. This complete distribution is for finite ternary residues; it does not establish real boundedness outside the designated critical parameter or imply Collatz convergence.
