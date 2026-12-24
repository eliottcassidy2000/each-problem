# S226: exact integral inverse tariff of the repeated four-site graft

**PROVED.** This closes the integral-lattice part of the archived inverse-image question for the specific repeated full-rank construction. A strong physical output that passes the exact integral test need not have a physical predecessor. The unrestricted physical-state inverse problem and Chan–Pak remain open.

Archive: [S226 determinant and inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/graft/PROOF.md), [birth-fiber separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/strong_grafts/PROOF.md), [physical cone and boundary slopes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/root_descent/PROOF.md), [prime-valuation MTP2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session226_structural_continuation_20261108/modular/PROOF.md). Peer parallel: [top Smith vertex code](https://github.com/eliottcassidy2000/each-problem/commit/b26075c86280b99bba671c541db0088263022d23), [named critical shear](https://github.com/eliottcassidy2000/each-problem/commit/7b4f647a21a7c9ca3609acdd6862f4aad294d8fa). Here the top Smith factor alone is the entire algebraic obstruction, but not the physical one.

## 1. Parity lattice is exactly the physical span

Use (D,E,U,d) as in S225 and S226. By Rédei parity D and d are odd, including H(empty)=1. The literal J closure has Hamilton count D-E+U, also odd, so U=E mod 2.

Thus all physical states are in the affine odd part of the index-four lattice

    L = { (D,E,U,d) in Z^4 : D=d mod 2, U=E mod 2 }.

The rooted singleton, source-rooted edge, directed triangle and source-rooted transitive triangle have row vectors (1,1,1,1), (1,0,2,1), (3,1,3,1), (1,0,4,1), with determinant -4. Hence their integral span is all L, not merely a rational spanning set. Only the integral span is asserted, not that arbitrary odd lattice points are physical.

Coordinates on L are y=(D,E,(U-E)/2,(d-D)/2). The Session225 four-vertex gadget [8,1,3,6] acts by the integral matrix

    M=[[-17, 22, 54,-44],
       [ -5,  5, 12,-12],
       [ -5, 10, 23,-14],
       [  6, -8,-20, 16]].

Its first row preserves D mod 2. Its determinant is -8 and its characteristic polynomial is f(X)=X^4-27X^3-37X^2+31X-8.

## 2. The entire repeated inverse Smith defect is one cyclic line

For every j>=1,

    L/K^j L ~= Z/(8^j),
    Smith(M^j)=(1,1,1,8^j).

Indeed mod 2 the upper-left 3x3 block is invertible and the fourth row and fourth column vanish. All powers therefore have rank 3 mod 2. Every Smith factor is a power of 2 since abs(det(M^j))=8^j, and exactly one factor is even. This proves the full integral Smith form, including the exponent, with no extrapolation.

There is an explicit compatible single congruence at every depth. Because f(0)=-8 and f'(0)=31 odd, Hensel lifting gives a unique even root lambda in Z_2. Its valuation is exactly 3 (the equation gives 31 lambda=8 mod 16 because lambda=0 mod 8). Write M in blocks [A b;c d0] with A 3x3 and c a row. Define

    l = (-c(A-lambda I)^(-1), 1).

The inverse exists integrally over Z_2 because A mod 2 is invertible and lambda even. The characteristic equation, or Schur complement, proves l M=lambda l. For a candidate y in Z^4, the exact criterion is

    y in M^j Z^4  iff  l y = 0 mod 8^j.

Necessity follows from l M^j=lambda^j l. The congruence kernel has index 8^j because the last coefficient is 1; equality with the image follows from the determinant. Thus a candidate physical state has an integral, parity-satisfying inverse of depth j precisely when this one linear form vanishes. The inverse preserves D odd because M preserves D mod 2. No other p-adic condition exists at odd primes. On the odd coset the filter has exact lattice density 8^-j, by varying the fourth coordinate at fixed first three. This is a lattice density, not the frequency among actual tournaments.

First compatible rows, represented modulo 8^j:

|j|lambda|first three entries of l (last entry 1)|
|--:|--:|:--|
|1|0|2,4,0|
|2|56|2,60,40|
|3|440|66,252,168|
|4|4024|3650,3324,3240|
|5|24504|3650,19708,23720|
|6|188344|233026,249084,89256|

In particular at j=1 the exact physical-parity lattice guard is

    2D+4E+(d-D)/2 = 0 mod 8,
    equivalently 3D+8E+d = 0 mod 16.

For an arbitrary full-rank integer lattice map M, the same proof works prime-by-prime whenever zero is a simple root of the characteristic polynomial mod p. The unique nonunit p-adic eigenvalue has valuation e=v_p(det M); the stable invertible complement has full rank n-1; the p-primary cokernel at power j is cyclic of size p^(ej), and one primitive left eigenform tests it. In general there can be multiple nonunit directions; the simple-root hypothesis is essential.

## 3. Integral inverse does not certify physical predecessor

A literal strong six-vertex tournament rooted at 0, outgoing masks

    [44,17,2,6,13,30]

has state (25,2,52,5). It passes the guard (3*25+8*2+5=96 divisible by 16), and its unique rational inverse is the integral state (17,15,3,3), satisfying both parity constraints but violating E<=d and D<=U. It is not physical at any source order. The literal graph order is already exactly old order two plus gadget order four, so this is not merely a size mismatch. The inverse remains in the parity lattice and odd coset, but not in the physical cone.

Exact replay over all 32,768 labeled six-vertex orientations, root 0: 2,800 strongly connected outputs pass the one-step parity-lattice guard (including this hostile). All 33,867 labelled orientations at orders <=6 with root 0 satisfy the parity lattice; all controls were direct path-subset DP. The order count is 1+2+8+64+1024+32768=33867 (the intermediate totals include one orientation at order one). Compatible Hensel eigenforms were computed and checked through j=12.

The physical cone is only a necessary condition as well, not an exact physical-state presentation. The central gain is that the integral test is now one all-depth dyadic line rather than a general rational inverse with four denominators.

## Replay sketch

To obtain each row at depth j, lift lambda from 0 mod 2 by one bit: for current modulus m double it; if f(lambda) is nonzero mod 2m replace lambda by lambda+m. Then solve the 3x3 transposed system (A-lambda I)^T l_first=-c^T mod 8^j by odd pivots. Check l M=lambda l. For the literal witness, standard subset DP counts paths ending at i on vertex set S by summing over predecessors into i from S-i. A second DP initialized just at root 0 counts paths starting there. Then U=sum_{S containing root} startCount(S)*H(V-S), E=endingCount(V,root), D=H(V), d=H(V-root). The inverse formulas in S226 give t=(5d-D)/8,w=(7D-27d)/8,p=E-6t,d_old=w-p,E_old=U-5p-29t-9d_old,D_old=p+E_old,U_old=t+d_old. Applying M to the inverse (in lattice coordinates) returns the target exactly.

No claim about a full scalar count spectrum, an unrestricted graph inverse, or physical coverage.
