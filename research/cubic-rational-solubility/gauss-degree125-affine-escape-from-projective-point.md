# A polynomial-height affine escape from a given projective cubic point

The cubic rational solubility program has a primitive-recursive conditional YES/NO decision, but the projective-existence-to-affine-witness part can be isolated from the genuinely missing projective-height bound. The following is a quantitative constructive version of a classical secant/tangent density argument, requiring only smooth cubic surface geometry. For clarity it is not a new proof that a projective rational point exists.

## Claim

Let F be a homogeneous integer cubic in n>=4 variables defining a smooth projective hypersurface, P a nonzero known integral representative of a rational point, and L a nonzero rational linear form defining the omitted hyperplane. Then one can find R in Z^n with F(R)=0 and L(R) != 0 by a **fixed-degree polynomial grid**, without extracting algebraic-number roots and without a search controlled by the unknown affine point height. The output projective height is polynomially bounded in coefficient height H, height B of P, and n. If L(P) != 0 just return P.

For a known singular P with L(P)=0 and no cone direction at P, a simpler degree-three method also works (below).

## Construction with a quadratic algebra

Use the notation [s²t]F(sX+tY)=a(X,Y), [st²]F(sX+tY)=a(Y,X). Let V,A,B' be three n-vectors of integer parameters (B' is not the height B). For a fixed coordinate j define
```
l=a(P,V); q=a(V,P); c=F(V); Delta=q²-4cl.
d²=Delta
Q=2cP+(-q+d)V
U=A+d B'
g=grad F(Q)
W=g_j U-(g·U)e_j
T=F(W)Q-a(W,Q)W
Tbar=conj(T)   [d -> -d]
alpha=a(T,Tbar); beta=a(Tbar,T)
S=beta T-alpha Tbar
R=coefficient of d in S.
```
All computations are in the free rank-two integer polynomial algebra with d²=Delta; no division or square-root selection. If c Delta != 0, Q and its formal conjugate are the two residual points on the original line through P. The identity g·W=0 gives F(T)=0: expanding the tangent line leaves just st² a(W,Q)+t³F(W). The same holds for Tbar. The third-point formula gives F(S)=0. Conjugation interchanges alpha and beta and reverses S; hence S=dR with R rational integral at every integer parameter value. If Delta !=0, d is invertible after tensoring with Q, even in the split quadratic algebra, so F(R)=0. Accept precisely if L(R) !=0. This is an exact arithmetic certificate.

## Why there is a bounded grid hit

For smooth X a general projective 3-space through P cuts a smooth surface (Bertini away from P and transverse at P). Choose it not contained in L=0. On this cubic surface, a general line through P has two distinct residual points Q,Qbar off the finitely many lines of the surface, with distinct tangent planes. The tangent plane section at either point is an integral rational cubic: if reducible there would be a line through the point, impossible off the lines; projection from the double point gives the tangent residual parametrization. The third-point map on the product of the two tangent cubics is dominant. Indeed for general x on the first tangent cubic take y on the second in the tangent plane at x. The line is not contained in the surface (x general off the lines); its third point is x. The same argument interchanging the curves shows the irreducible image closure contains both distinct curves, hence the full surface. This is the geometric step in the [source manuscript Appendix D density lemma](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex).

The j-th tangent formula parametrizes every tangent vector whenever g_j!=0; it may use the full ambient space, so it also includes the tangent vectors of the chosen surface. For generic conjugates there is some j with both g_j and its conjugate nonzero. Over an algebraic closure with Delta !=0 the independent parameters A,B' span every pair U,Ubar, via the invertible two-by-two change (A±d B'). Hence at least one of the finitely many polynomials c Delta L(R) as j varies is nonzero. No separate effective Bertini search is needed; the nonvanishing is a correctness proof for the explicit grid.

Weight the formal d with degree 2, since Delta has degree <=4 in V. With F,P fixed, Q has weighted degree <=3, U <=3, g<=6, W<=9, T<=30, alpha,beta<=90, S<=120, R<=118 (coefficient of d). Thus c Delta L(R) has ordinary total degree <=125 in the 3n integer parameters. A nonzero polynomial of total degree <=D is not zero everywhere on the simplex grid of nonnegative integer coordinates with sum <=D: the multivariate falling-factorial/Newton basis has coefficients given by the corresponding forward differences at the origin. There is therefore a hit on the grid sum(V_i+A_i+B'_i)<=125 for some j. The exact bound on the number of parameter tuples is n binom(3n+125,125), polynomial in n (large fixed exponent). This improves the full product grid. It is not a bound on finding the initial P.

## Explicit height majorant

Set K=125, H=max(1, abs coefficients of F), B=max(1, abs coordinates P), M=binom(n+2,3). In the evaluated quadratic algebra use the norm |a+b d|_S=|a|+S|b| with S=1+21 M²H²B²K⁴ (so S²>=|Delta|). It is submultiplicative. Since |l|<=3MHB²K, |q|<=3MHBK², |c|<=MHK³, the following crude integer bounds on the coordinate norms suffice:
```
Q0=2 M H K³ B+(3 M H B K²+S)K
U0=K(1+S)
G0=3 M H Q0²
W0=(n+1)G0 U0
T0=4 M H Q0 W0³
R0=6 M H T0⁴.
```
Each follows by expansion: a(X,Y) has magnitude at most 3MH norm(X)² norm(Y). In particular every integral coefficient of d in the final S has abs value <=R0, and projective normalization cannot increase height. This is a primitive-recursive and even polynomial height majorant conditional on B. For L=x_0, the affine numerator and denominators after reduction are also bounded by R0.

## Singular given-point branch

If P is a known projective singular point on L=0, then F(V+tP)=F(V)+t a(V,P) (the t² polar a(P,V) and F(P) vanish). If a(V,P) is nonzero as a polynomial, choose V on the degree-three simplex grid where a(V,P)L(V) !=0. Then R=a(V,P)V-F(V)P gives a nonzero affine point. In case a(V,P) vanishes identically, P is an actual cone direction; translation leaves the homogeneous polynomial unchanged, and since L(P)=0 one can quotient by this rational line, descending both F and L. This is a bounded postprocessing step given P, not a rational-singularity oracle (which [encodes arbitrary Diophantine systems](https://github.com/eliottcassidy2000/each-problem/commit/81e71cb23171390fd570e3165b96ac494fc64238)).

## Exact arithmetic replay

For the 27 diagonal smooth surfaces F=a0 X0³+a1 X1³+a1 X2³+a3 X3³ with a0,a1,a3 independently 1..3, use P=(0,1,-1,0) and L=X0. A deterministic small signed grid sampler ran the displayed quadratic-ring formulas and at most 80 triples per surface. All 27 gave an affine point, with 37 tested coordinate choices; each Q,T,R identity was checked exactly. One worked example on sum of four cubes uses V=(1,1,2,0), A=(1,-2,-2,-2), B'=(1,0,0,-2), j=0, Delta=-279. The primitive result is
```
(3416162995409636372187168,
 -136649109806771661853214185,
 136648218397351071090702313,
 2159327166242772531690216).
```
The sample is illustrative, not required by the grid proof, and not asserted to give remotely small points compared to the optimum.

## Archive connections and current limitation

- [Named tangent/secant conic gluing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/scalar-angular-tangent-conic-cycle-holonomy.md): the exact tangent pairings, not just the unmarked line incidence, are essential to recovering the third point.
- [Jacobian exceptional quadratic cofactor passport](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/jc_exceptional_quadratic_cofactor_passport_thm3312.py): keep both quadratic conjugates in a ring instead of choosing a root; here the anti-invariant coefficient is precisely the rational descent.
- [Unequal-grid reciprocal interpolation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-second-missing-corner-digit-grid-reciprocal-interpolation.md): a finite degree bound turns existential compatibility into a bounded grid evaluation. The simplex Newton grid is the total-degree version.
- The [conditional PR decision table](https://github.com/eliottcassidy2000/proven-conjectures/commit/c19dfd0f5e155fe484f71966fb1b792438377f11) lacks a PR projective height in dimension >=2. The present result proves that for the smooth branches a PR bound on ANY projective point suffices for a PR affine witness. It does not bound the rational point furnished by the Brauer–Manin sufficiency/common twist argument. Peers' constructive rank-one Heegner bounds address the plane-curve side, not this missing projective witness on surfaces.
