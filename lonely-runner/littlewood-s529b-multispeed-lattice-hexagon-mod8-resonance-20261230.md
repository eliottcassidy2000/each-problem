# Named multi-speed central-band lattice and exact mod-8 cubic resonance

Transfer 1815, reconciled index1551, [Oracle S529b](https://github.com/eliottcassidy2000/math/commit/7a698078916df0ed87ecdac6398985989e3ae00f). The archive's "inside debt" is determined by the speed-relation lattice, not just the fixed number of polygon diagonals. This extends the two-speed interval compiler to every number of speeds and evaluates the first cubic residue rail exactly.

## Theorem: literal lattice observer for every threshold

Take m>=2 positive integer speeds v0=A,v1,...,v_{m-1}, normalized to common gcd1. Let h in (0,1/2], e=1/2-h. The center of each v_i safe interval is c_i=(2j_i+1)/(2v_i) for integer j_i and radius e/v_i. Put d_0=0 and

    d_i = 2A v_i(c_0-c_i) = v_i(2j_0+1)-A(2j_i+1).
    z_i=(d_i-v_i+A)/2  (integer iff d_i=v_i-A mod2).

A d tuple comes from center indices precisely when its parity is right and

    v_i z_j - v_j z_i = 0 mod A  for all i,j>0.

The compatible z form a lattice of index A^(m-2) in Z^(m-1): mod A the tuple must lie on the line (v_1 x,...,v_{m-1}x), x mod A. The map x is injective since gcd(A,v_1,...)=1. To see the congruence criterion is sufficient, choose u_i with sum u_i v_i=1 mod A (Bezout); then x=sum u_i z_i gives v_j x=z_j mod A. The actual center indices are recovered from j0=x mod A and j_i=(v_i j0-z_i)/A. All solutions differ by common unit-period translation (j0,j_i)->(j0+A k,j_i+v_i k).

In coordinates relative to c0 the intersection of the safe intervals is

    [ max_i(-d_i/(2A v_i)-e/v_i), min_i(-d_i/(2A v_i)+e/v_i) ].

It is nonempty iff for every pair i,j (including 0),

    |v_j d_i - v_i d_j| <= 2A(v_i+v_j)e.                 (1)

This is the interval Helly property (all lower endpoints <= all upper endpoints). Strict-safe intervals are exactly the strict inequalities with e>0. Length is the positive part of upper minus lower. Every compatible d satisfying (1) indexes one distinct closed component modulo1, and strict-safe components are those with positive length. In fact two distinct center lifts of any given speed are separated by positive gaps for h>0. Hence no two component orbits overlap or touch modulo1. The safe mass is the finite sum of the lengths, with |d_i|<=2(A+v_i)e giving explicit loop bounds. For original gcd g, scale endpoints by 1/g and repeat g times per unit period.

Equivalently let C(d)=max over i<j of |v_j d_i-v_i d_j|/[2A(v_i+v_j)]. The exact best distance is 1/2 - min C(d) over the parity-compatible lattice. The min is attained because the i=0 constraints bound the coordinates, and is below 1/2 by a sufficiently small positive time simultaneously away from integers. This is a finite exact optimization and does not assert a universal upper bound on that minimum. At h=0 the distinct component description is not applicable (all times safe).

## Three clocks: the marked hexagon rather than a scalar moment

For v0=A,v1=B,v2=C the compatibility condition is B z_2-C z_1=0 mod A. The region (1) is two axis intervals |d_1|<=2(A+B)e, |d_2|<=2(A+C)e and the diagonal strip |C d_1-B d_2|<=2A(B+C)e. For e>0 in relative-center coordinates the last strip bound is strictly between the difference and sum of the two axis radii, so the rectangle is clipped into a hexagon. The marked lattice governs this hexagon; its index in z coordinates is A, not the unmarked number of diagonals in a fixed four-site polygon.

At h=1/4, write f=2*safe-1. Expansion gives actual triple resonance T=integral f(At)f(Bt)f(Ct)dt = 8*safe_mass-1-R(A,B)-R(A,C)-R(B,C), the R pair terms from S526. Thus the above lattice-and-interval formula evaluates T exactly by a finite rational sum for all triple speeds.

## Explicit mod-8 rail

For speeds {1,2,c}, odd c>=3, the cubic resonance has a closed real character law. The product f(t)f(2t) has jumps -2,+2,-2,+2,-2,+2 at t=(1,2,3,5,6,7)/8. Define F(x)=integral from 0 to x of f(u)du; F is periodic and F(1-x)=-F(x). The integral of the product against f(ct) is a sum of endpoint primitive values (integration by parts), and for odd c reduces to

    T=(4/c)[F(c/8)-F(c/4)+F(3c/8)].

At c=1,3,5,7 mod8 its values are respectively 0,-2/c,+2/c,0. The pair coefficient R(1,c)=chi4(c)/c, and the pairs with 2 vanish. Hence for this entire rail the safe mass is

    (1+lambda/c)/8,   lambda=(1,-3,3,-1) for c=(1,3,5,7) mod8.

In particular c=3 gives zero, c=5 gives 1/5, c=7 gives 3/28, c=9 gives 5/36. The cubic-order contribution to the safe indicator expansion equals T/8. Its sign alternates by the octal residue, and is identically zero on two of the four odd classes. AP is the only tight rail member and has the known point witnesses. This is a genuine exact mod-8 resonance distinction, not a universal assertion based on the polygon. The same result applies to any common scale.

## Replay and relations

Exact integer endpoint sweep compared with the affine lattice sum for 7,960 primitive triples 1<=A<=8,A<B<=12,B<C<=16 and rational thresholds p/q in (0,1/2],2<=q<=9, with no disagreement. The proof is independent of the scan.

Three connected archive mechanisms:
- [S528 two-speed Bezout interval](https://github.com/eliottcassidy2000/proven-conjectures/commit/d3c4dfe2e8a4a6054884f13e9cd4307532835fb5): the single d coordinate becomes a rank-two affine lattice and hexagon.
- [S529 cycle extension](https://github.com/eliottcassidy2000/proven-conjectures/commit/bdcef802d41a7ffebad0e1d6a43993a3f018acf3): the geometric inside has a missing rim bit; in contrast the arithmetic inside needs compatible displacements, not a fixed polygon.
- [S526 parity safe mass](https://github.com/eliottcassidy2000/proven-conjectures/commit/33b2cfa1ea551f348747f3a92e2783a77a103c98): exact pairwise moment cancels all cubic contributions when total speed odd.
- The user's 1/8 wedge and mod-8 signed Collatz rails are a concrete analogy for the four classes in the displayed resonance: the sign/zero register remains after unmarked measures are mixed. This relation by itself gives neither Collatz nor an unrestricted Lonely Runner proof.

This is a finite lattice compiler at every threshold and an exact infinite cubic resonance family; it does not prove a uniform LRC bound at higher m.
