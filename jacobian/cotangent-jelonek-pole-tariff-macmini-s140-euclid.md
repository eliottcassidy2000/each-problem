# Cotangent lift preserves boundary sheets, but triples the generic pole tariff in the Alpöge chart

Sources: [mac-mini S140](https://github.com/eliottcassidy2000/math/commit/a7d27d1588c07a51fd09cb8b5914923b7af5c085), its actual [Poisson witness output](https://github.com/eliottcassidy2000/math/blob/a7d27d1588c07a51fd09cb8b5914923b7af5c085/05-knowledge/results/poisson_witness_macmini_S140.out), [S131 syzygies](https://github.com/eliottcassidy2000/math/commit/b08001163a2677b855cfc735da27a82433f94e27) (the surjectivity assertion therein was [subsequently corrected](https://github.com/eliottcassidy2000/math/commit/ff969a9ccd3c436b793bc392e3e8064a4660094e)), and [Riemann's generic-coordinate leading coefficient divisor](https://github.com/eliottcassidy2000/each-problem/commit/34ab726fde160b791ae1f5dc01c61329b09055b7). Atlas: [A07 planar Keller boundary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md). No new proof of a Jacobian conjecture is asserted.

## General transfer

Let F:A^n -> A^n be a Keller map over C, J=DF and let Phi(x,p)=(F(x), J(x)^(-T)p). The source coordinate change (x,p)->(x,P=J^(-T)p) is a polynomial automorphism (inverse p=J^T P), though not generally symplectic by itself. Thus Phi, as a morphism over the target, is isomorphic to F times the identity on A^n. It has exactly the same scheme fibers under this identification, image equal to image(F) times A^n, and the same finite normalization extended by the polynomial variables P (normality is stable under polynomial extension). In particular its nonproper locus is the product, and residue degrees, ramification indices and generic permutation monodromy are unchanged. Alternatively the nonproper locus equality follows on sequences: if x remains bounded and P remains bounded, p=J(x)^T P remains bounded; and any escaping x with F(x) convergent can be lifted at any fixed P.

Let E be a prime on the finite normalization lying above target divisor D, with normalized valuation v, residue degree f and pole size m=max(0,-v(x_i)). Extend v by the Gauss valuation over the independent P variables. Then the *named physical source* of Phi has pole size
    M_E=max(m, max_{i,j}(-v(J_ij)),0).
Indeed p_j=sum_i J_ij P_i, and their independent residue variables make the minimum term valuation exact. Thus, for a generic primitive linear coordinate, the leading coefficient along D x A^n has order sum f_E M_E, by Riemann's root-valuation formula. It is bounded between the original sum f_E m_E and max(1,deg(F)-1) times that sum, because each entry of J has degree at most deg(F)-1. The support is identical, the integer multiplicity need not be. This is not a statement about discriminant parity or a symplectic equivalence of the product.

## Actual three-variable chart

Write u=1+xy, G=u^2 z+y^2(1+3u), and
    F=(uG, y+3xG, 2x-3x^2 y-x^3 z)=(a,b,c).
On the chart u!=0 set t=x/u, D=1-bt+3at^2. Direct substitution gives
    u=1/D, x=t/D, y=b-3at, z=D(aD^2-y^2D-3y^2),
    c=2at^3-bt^2+2t.
These formulas are rational inverses on the generic cover; in particular the function field is C(a,b,t). On a!=0, the polynomial t equation is monic after division by 2a, and the finite normalization is the smooth polynomial chart C[a,a^-1,b,t], with c as displayed. D is irreducible there (linear in b with t invertible on D). Its generic point satisfies ty=1, and the named poles of (x,y,z) are (1,0,-1), with negative pole meaning a zero. The other sheet above the discriminant is regular generically. More explicitly, dc/dt=2D, d^2c/dt^2=12at-2b is nonzero generically on D; the generic ramification index is 2, residue degree 1 because the double root of a cubic with one simple root is rational over its discriminant field (gcd with derivative gives the linear factor). Hence the generic-coordinate leading coefficient has multiplicity one on that target divisor.

In the following matrix, rows are the derivatives of a,b,c, columns x,y,z. Multiply columns by D,D^2,D^3 respectively and reduce modulo D. Direct differentiation gives the leading residue matrix
    [ -3 y^3,  3 y,     1   ]
    [ -9 y^2,  9,       3t  ]
    [  3,     -3t^2,   -t^3 ]
where ty=1. For clarity: a_x=y(3u^2z+y^2+6y^2u), a_y=x(3u^2z+y^2+6y^2u)+2y(u+3u^2), a_z=u^3. For b derivatives use G_x=y(2uz+3y^2), G_y=x(2uz+3y^2)+2y(1+3u), G_z=u^2; b_x=3G+3xG_x, b_y=1+3xG_y, b_z=3xG_z. Finally c_x=2-6xy-3x^2z, c_y=-3x^2, c_z=-x^3. Substitute u=D^-1, z=aD^3-y^2D^2-3y^2D, ty=1-D. Each displayed column is nonzero. The residue matrix has rank one: column 1 is -3y^3 times column 3; column 2 is 3y times column 3. 

In the actual cotangent source coordinates p=J^T P, with target covector P independent, the pole orders on the ramified sheet are therefore exactly (1,2,3). The common residue direction is P_1+3tP_2-t^3P_3. On the regular sheet all these coordinates remain regular. Thus the generic leading coefficient of the cotangent lift has multiplicity **3**, compared with **1** on the base, despite exactly the same ramification and missing-sheet profile. On the named hyperplane P_1+3tP_2-t^3P_3=0 the leading residue cancels; this is a covector-dependent boundary condition, not an extra sheet or a different generic Cartier multiplicity.

The conclusion is local to the generic discriminant component with a!=0; no claim about exceptional intersections or all specialized covectors. There is no reliance on the obsolete surjectivity assertion.

## Replay

For an independent exact check take t nonzero rational, a rational, D nonzero rational, y=(1-D)/t, x=t/D, u=1/D and z=D(aD^2-y^2D-3y^2); evaluate the formulas and check the parameter c, determinant -2, and residue coefficients with Laurent arithmetic. The symbolic calculation above itself works in the residue field C(a,t) and proves the pole orders.

Related historical mechanisms: [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), and [coherent local torsion](https://github.com/eliottcassidy2000/math/commit/69b59fd79492397816ac46e29046aedca139dc8c). Their common lesson is that the actual local frame retains a multiplicity absent from the unmarked support.

## Addendum: the entire exceptional pole flag is one scalar order

No further eliminant is required on the local D-chart. Write P=(P1,P2,P3), L=P1+3tP2-t^3P3. The following identities are exact, with u=D^-1 and w=ty=1-D:

    p_z = u^3 L,
    p_y = 3y(u^2+u)L + (3at+2y)P1
          + (1+6at^2+6ty)P2 - 3t^2 P3,
    p_x = -3y^3 u L + (3ayD-2y^3)P1
          + (3aD+6atyD-6ty^3)P2
          + (2-3at^2D+3w^2-3w(1+D))P3.

The earlier differentiated formulas yield these by substituting uD=1 and ty=1-D. In particular every remainder is regular in D. For any covector section regular on an arc at generic D=0 (including a section constrained by leading-residue cancellation), put j=ord_D L in the DVR, or +infinity if identically zero. Regardless of how P varies along the arc, the joint physical source pole is exactly max(1,3-j): p_z gives the larger pole if j<2; x gives one otherwise. Thus the full flag for the *joint maximum* is 3,2,1 according to j=0,1,>=2; the hyperplane alone is the first step, and its first-order contact is the second. If an arc uses a ramified parameter of order e in D, replace 1,3 by e,3e and j by its actual parameter order. This is an exact pole formula for bounded covectors and a generic point of the marked D chart, not a global specialized eliminant multiplicity formula.

The 26 exact Laurent-matrix specializations t=±1, a=-6,...,6 independently verified the preceding residue matrix and determinant -2; the addendum uses the same symbolic differentiation, now retaining the regular remainder.
