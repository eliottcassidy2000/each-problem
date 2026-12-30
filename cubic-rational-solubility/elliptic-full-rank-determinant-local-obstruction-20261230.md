# An elliptic collision curve counts the full-rank determinant-parameter local obstructions

30 December 2026. Exact local theorem and explicit negative nine-node example; not a global PR seed theorem.

Let p>3. Let g,h be rational ternary cubic tensors such that, with pi^3=p and D=diag(1,pi,pi²), g'(z)=g(D^{-1}z), h'(z)=h(D^{-1}z) have integral coefficients in Q_p(pi) and both reduce to z0³+z1³+z2³. This includes arbitrary mixed perturbations of x0³+p x1³+p² x2³ by coefficients divisible by p³ (tensor denominators divide 6, a unit). Let J=J_{g,h}=(3B-A)/2 be the polarized symmetric-matrix cubic and F=J+lambda det M. Compare Riemann's weighted rank-two obstruction [proof](https://github.com/eliottcassidy2000/each-problem/commit/8c48da8056c61f61e1c0cf3c255401c1ebba75e6) and Hardy's [full-rank valuation law](https://github.com/eliottcassidy2000/each-problem/commit/2dd3d49efe8852042e00e0cf4e32bd5a8de77a48).

## 1. Exact local criterion including mixed perturbations

Put mu=lambda/p². For Q_p the entire cubic is soluble precisely if either
* v_p(mu)<0, or
* mu is integral and t³-mu_bar t-1 has a root in F_p.

The criterion includes lambda=0. All local points are full rank under the weighted hypothesis.

Necessity for integral mu: for any M write N=DMD, so F(M)=J_{g',h'}(N)+mu det N. In the totally ramified cubic extension, after a common scaling of N to integral entries with one unit, exactly one lane i+j mod3 can survive. The lane contains one diagonal a and its complementary offdiagonal b. The reduced polynomial is a³-b³-mu_bar ab². It cannot vanish if either entry alone survives; both are nonzero, their ratio gives the stated residual root. If M had rank<=2, the reduced determinant -ab² would be zero as well, contradiction (even for nonintegral mu, apply the argument directly to J=0 and det=0).

Sufficiency: use the rational matrix with only M00=t, M12=M21=1/p, all others zero, so N00=t, N12=N21=1. Its determinant is -t/p². Thus F on the chart is
  P(t)-mu t,   P(t)=J_{g',h'}(N(t)).
Even with arbitrary mixed perturbations, P has coefficients in Z_p: it is rational Q_p by equivariance and integral by the normalized tensor assumption. Its reduction is t³-1. If mu integral and the residual cubic has a root, it has a simple root in F_p: a multiple root has multiplicity exactly two (p>3 and constant nonzero), and the remaining linear factor gives a distinct simple root. Hensel gives full-rank t!=0. If mu=p^{-m}u with m>0 and u a unit, put t=p^m w. The residual equation is -1-u_bar w=0, simple, and t!=0. This proves both branches without a diagonal assumption on the original cubics or unbounded local search.

For finite L/Q_p with ramification index e prime to 3, the same normalization by adjoining pi is a totally ramified cubic extension; weighted residues are (i+j)e mod3, giving the identical necessary test in the residue field. The integral lifting argument with the same sparse matrix also works over L. In particular if the original F_p cubic is irreducible, every extension of degree prime to three remains obstructed (its residue degree is prime to three). This is an obstruction to supplied prime-to-three seeds on the whole fourfold, not just rank two.

## 2. The exact elliptic count of forbidden lambda residues

More generally let c,d be nonzero elements of F_p. The number N0 of m in F_p for which
  c t³-m t-d
has no F_p root is exactly

  N0 = #E_{d/c}(F_p)/3,
  E_r: A B(A+B)+r Z³=0 in P².

Proof. Divide by c and rescale m, so c=1, r=d/c. All possible roots are nonzero; a root t is assigned parameter m=t²-r/t. Let N_i be the number of parameters with i distinct roots, i=0,1,2,3. Then N1+2N2+3N3=p-1 and sum N_i=p, hence N0=1+N2+2N3.
A collision of distinct nonzero a,b occurs iff ab(a+b)=-r. Its ordered collision count is 2N2+6N3. On the diagonal a=b the same equation is 2a³=-r, which selects exactly the double-root cases: each double root has one distinct simple partner because char !=2,3 and r!=0. There are N2 such diagonal ordered pairs. Thus the total affine count of E_r is 3N2+6N3, and its three points at infinity supply the remaining three. This gives #E_r=3N0. The curve is smooth (at infinity its three linear factors are distinct; affine derivative in Z is 3r!=0 in projective coordinates), hence genus one and has rational infinity points. Over the algebraic closure automorphism Z -> zeta_3 Z of order three fixing infinity gives j=0. This is the exact collision curve, not a random cubic heuristic.

When p=2 mod3, the cube map is bijective. Setting A=tB in the affine chart gives one B per t!=0,-1: p-2 affine points plus three at infinity, so N0=(p+1)/3 for every r. For p=1 mod3 it depends on the actual cubic twist; its value is (p+1-a_p(E_r))/3.

Under the common Fermat reduction of section 1 all three weighted lanes share r=1, so the number of forbidden residues lambda mod p³ among integral lambda is exactly N0. All nonmultiples of p² are locally soluble; the bad residues are lambda=p²m modulo p³ for the N0 missing values. The local failure fraction is #E_1(F_p)/(3p³) among all lambda, but #E_1(F_p)/(3p) if lambda is restricted to the critical p² lattice. For general normalized diagonal coefficient vectors with distinct polar lanes, the same curve counts each lane's forbidden set; the *intersection* of all three forbidden sets rather than their product gives actual local failure. No independence across lanes is assumed.

For independent primes where the same weighted hypothesis is imposed, CRT gives exact independence across residue moduli p³. The fraction of permitted lambda classes modulo their product is product_p(1-#E_1(F_p)/(3p³)); on the critical divisibility lattice replace p³ by p. This is only a finite local screening probability; it is not a global rational-point density or proof of the Hasse principle.

## 3. Explicit nine-node fourfold with entire local obstruction

Choose g=x³+5y³+25z³, h=x³+30y³+275z³, as in the previous soluble rank-two obstruction, but change determinant parameter from -7026 to +75. Here mu=3, and t³-3t-1 has no root mod5 (values at 0,1,2,3,4 are 4,2,1,2,1). Consequently the whole fourfold is Q_5-insoluble and has no point over any prime-to-three degree number field. This is not a counterexample to rational-point decidability.

The common singular marks are x³=25z³,y³=-10z³, nine distinct points in a single orbit by independent cube classes over Q(zeta_3), measured at 2 and 5. The equation, in order X,Y,Z,u,v,w, is
  2F=2X³+300Y³+13750Z³+105XYu-35u³+900XZv-300v³+6375YZw-2125w³+150XYZ+300uvw-150(Xw²+Yv²+Zu²).
Exact mod101 Macaulay ranks for the Jacobian ideal at degrees 2..6 are 6,36,111,243,453 against 21,56,126,252,462 columns. Adding X multiples at degree 4 gives rank126/126. Same dimension proof as the linked soluble countermodel: mod101 nonzero minors lift, the projective scheme is contained in X!=0, and the quotient Hilbert function is <=9 from d=5 onward. The nine displayed singular marks attain that length, so reduced and ordinary, no further singularities. Geometrically integral and nonconical. The positive case and this negative case differ only in the same named determinant coefficient, invisible on rank<=2.

## 4. Exact finite replay

For each prime 5<=p<=211 and every r=1,...,p-1, enumerate the image of t²-r/t for nonzero t. Independently count affine solutions by t=A/B not 0,-1, with B³=-r/(t(t+1)). This checked 4,388 (p,r) cases (600,752 image entries), all satisfied 3N0=affine+3. Examples r=1: p=5 forbidden m={3,4} and #E=6; p=7 {3,5,6} and #E=9; p=13 {1,3,9} and #E=9. The exact mod101 rank replay uses all degree-d monomial multiples of the six partials, then X times degree-3 monomials, as in the pinned soluble source. No floating point.

Scope: exact local decisions on the stated robust weighted tensor stratum, local parameter counts, true explicit local insolubility for a nine-node cubic fourfold. The sparse local root need not be rational, and this supplies neither a simultaneous rational seed nor an unconditional unrestricted PR algorithm.
