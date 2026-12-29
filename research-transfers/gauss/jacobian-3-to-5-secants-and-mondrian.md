# Secant quadrature, marked cubic roots and the 3-to-5 transition

Status: exact algebraic deductions and a rational replay of the published 24-coordinate example. This is not a solution of the planar (two-variable) Jacobian conjecture. The source counterexample is in dimension three, and its cubic homogeneous stabilization is in dimension 24.

Sources: [Thompson's pinned cubic reduction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/tree/45a7616fdf5a20c065564f2676190093722696b9); [Slaughter's rectangular Mondrian construction](https://github.com/FreemanSlaughter/perfect-mondrian); [Gao's higher-degree tangent sweeps](https://arxiv.org/abs/2608.00222). The first two examples share the distinction between local checks and global realization, not an established implication.

## 1. A finite secant certificate at every odd degree

For a polynomial map F of degree <=2r+1, distinct P,Q, write m=(P+Q)/2,d=(Q-P)/2. Then

F(Q)-F(P)=2 M d, with M=(1/2) integral_{-1}^1 JF(m+td) dt.

Gauss-Legendre quadrature with r+1 nodes evaluates M exactly (the entries of the integrand have degree <=2r). Thus a single finite certificate for noninjectivity is d != 0 and M d=0. The number r+1 is optimal for a universal fixed-node quadrature: if at most r nodes were sufficient, the nonnegative polynomial product of their squared distances, of degree <=2r, would vanish at all chosen nodes but have positive integral. This proof concerns universal linear quadrature, not the minimal complexity of finding a collision.

For degree 3, M=[JF(m+d/sqrt(3))+JF(m-d/sqrt(3))]/2. For degree 5, it is [5 JF(m+sqrt(3/5)d)+8 JF(m)+5 JF(m-sqrt(3/5)d)]/18. This is a literal 3-to-5 change from two to three samples, with a new midpoint channel. Every sampled Jacobian can have determinant 1 while the average is singular.

For F=I+H with H homogeneous cubic, the rational specialization is M=I+A+B/3 with A=JH(m), B=JH(d). Both A and B are nilpotent for a Keller map (scale the input and compare coefficients in det(I+t JH)). A collision is precisely (I+A+B/3)d=0. In particular if A,B are simultaneously strictly triangularizable for all m,d, then F is injective. More generally if tr((A+B/3)^j)=0 for all j=1,...,n for every m,d, Newton identities imply nilpotence and hence injectivity. This is a sufficient injectivity test; failure of one trace does not alone imply a collision.

## 2. A numerical obstruction with exact rational values, not just the determinant

Using the 54 monomials and the two rational points P,Q in the pinned source, direct exact integer arithmetic gives M d=0. Put C=A+B/3. The characteristic polynomial starts

lambda^24 - (5/48)lambda^22 - (181/96)lambda^21 + (7483/3072)lambda^20 + ...

In particular tr(C^2)=5/24 and tr(AB)=5/16, since tr(A^2)=tr(B^2)=0. The mixed pair of nilpotent Jacobians thus escapes the nilpotent cone at precisely second trace order; no long trace ledger is necessary to detect this failure. C has eigenvalue -1, with named eigenvector d. The nilpotence of the separate local matrices is not lost; the mixing operation is the obstruction.

Exact replay in JavaScript or Python can differentiate the listed monomials, using integer coordinates p=16P,q=16Q, m0=p+q,d0=q-p. Multiply each cubic coefficient by 6 to make it integral. If J6 denotes the Jacobian of that integer-coefficient cubic map, compute K=3 J6(m0)+J6(d0). Then C=K/18432. Check (18432 I+K)d0=0 and tr(K^2)=18432^2*5/24. Both checks succeeded using BigInt sparse monomials (54 terms). The leading characteristic coefficients were obtained by integer Faddeev-LeVerrier recursion.

## 3. Why the planar homogeneous case really cannot make this transition

For H homogeneous of degree k>=2 in two variables over C, det(I+JH)=1 implies tr JH=det JH=0 by comparing homogeneous degrees. The divergence-free condition gives H=(P_y,-P_x) for homogeneous P of degree k+1. The vanishing determinant is equivalent to P_xx P_yy-P_xy^2=0. In the chart y=1 put f(x)=P(x,1), D=k+1. The Hessian condition reduces to D f f''-(D-1)(f')^2=0. At any finite root of multiplicity e>0 its first potentially nonzero coefficient is e(e-D) times a nonzero square; hence e=D. A nonconstant f is a constant times a Dth power of one linear form. Constant f gives P proportional to y^D. Thus H is a scalar homogeneous shear along a fixed direction annihilating the linear form, and I+H has inverse I-H. This includes cubic and quintic homogeneous planar maps, but not arbitrary planar Keller maps. It explains exactly why enlarging the dimension, rather than just the degree, matters for the 24-coordinate construction.

## 4. The cubic root fiber is a marked finite projective object

For the original Alpöge map (a,b,c) write R=1+xy, B=R^2 z+y^2(4+3xy). Its output is (RB,y+3xB,2x-3x^2y-x^3z). On R != 0 use u=x/R. Direct elimination gives

 p(u)=2a u^3-bu^2+2u-c=0,
 D=1-bu+3au^2 = p'(u)/2 = 1/R.

Conversely every simple finite root gives
 x=u/D, y=b-3au, z=aD^3-y^2(D^2+3D).

These formulas hold also for u=0 and satisfy the original equations directly. On R=0, necessarily a=0 and b!=0, x=2/b, y=-1/x, z=(5x-c)/x^3. This is exactly the simple root at infinity of homogeneous p(U,V)=2aU^3-bU^2V+2UV^2-cV^3. Thus the fiber is canonically the *simple* projective roots of the binary cubic, including infinity. Repeated roots are not allowed here: they describe escape through the missing boundary, not ramification at a finite source point. The possible fiber counts are 3,1,0 (simple projective root counts); in particular a two-point fiber cannot occur. This is a literal finite state space even though the original domain is affine and infinite. Higher-degree analogue: the same simple-root incidence is finite on its discriminant complement, but polynomial affine realization is additional work. Gao's preprint cites Gallagher's construction of all generic degrees >=3 in dimension three, so 5 is not an intrinsic cutoff in that dimension.

## 5. Mondrian: exact forbidden axis ratios

Normalize an equal-area rectangular dissection whose widths w_i are pairwise distinct (oriented) and common area A. Under positive axis stretches s,t, tile i has dimensions (s w_i, t A/w_i). Every forbidden square requires s/t=A/w_i^2. Two rotated-congruent tiles i,j require s/t=A/(w_i w_j); equal oriented dimensions already cannot occur. These are at most k(k+1)/2 forbidden ratios, and every positive rational ratio outside the finite set works after clearing denominators. Thus the distinct-shape problem on a *fixed combinatorial pattern* is finitely decidable, with infinitely many valid rectangular realizations; to get a square the ratio is forced by the outer aspect ratio and must be tested, not assumed. This is analogous to avoiding the derivative-zero values in the marked-root chart, whereas the underlying geometric graph-realization problem is independent. The source's 24-piece result is not a claim that the absolute smallest area across all larger tilings has been found.

## Archive bridges

- [S71j: three-strand Pascal, PSL(2,4)=A5](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): a finite projective marking is the relevant analogy, not equality of the cubic's monodromy with A5.
- [S51: cylinder tiling winding-bit crossing form](https://github.com/eliottcassidy2000/math/commit/6f38b1c44b97c854268163340a39e39e4db46427): sheet labels must be preserved before counting. Here the simple root is the physical label.
- [S410: Gaussian Moment Conjecture finite witness](https://github.com/eliottcassidy2000/math/commit/091defd04d67faff0ace3b43ef70b86ed8cfdbb2): the average of local objects can escape their defining nonlinear class, so the mixed moment must be read explicitly.

Open direction: derive a planar Keller secant exclusion from the mixed traces without assuming homogeneity, or find a rigorous obstruction to a polynomial affine realization of a five-sheet planar chart. No such conclusion follows from the present proofs. Finite verification of a specified collision is categorically different from a finite bound on all potential Collatz or Moore obstructions.
