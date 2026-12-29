# Arbitrary-complement obstruction for codimension-one compression of the 19-coordinate witness

This strengthens the [coordinate-freeze obstruction and its explicit derivative table](https://github.com/eliottcassidy2000/each-problem/blob/fe825cc9c6c644af479343e251c669661b1f653a/research/lagrange-zhao-witness-essential-dimension-and-freeze-obstruction.md) for the same sign-paired collision. Each of its ten coordinate hyperplanes fails for **every linear output projection along a complementary line**, not only the corresponding coordinate deletion. In fact a Zariski-generic hyperplane through the two points likewise fails for every complement.

## Compression criterion

Let M(x)=Dg(x) be the ambient 19-by-19 nilpotent derivative. A hyperplane through a collision pair has an equation ell(x)=ell(q). Fix v with ell(v)=1, put pi=I−v ell and compress the output by pi along v on this hyperplane. The derivative of the compressed nonlinear part on the tangent space ker(ell) is A=pi M|ker(ell). In a basis ending with v, the bottom-right cofactor of I−zM is det(I−zA). By the adjugate identity and det(I−zM)=1,
    
    det(I−zA) = ell (I−zM)^(-1) v
               = 1 + sum_(j=1)^18 z^j ell M^j v.

Thus A is everywhere nilpotent on the hyperplane iff the displayed scalar coefficients vanish identically there. For fixed ell this is a system **linear in v**. If rows ell M(x)^j, at any finite choice of rational hyperplane points, span the ambient dual, they force v=0 and contradict ell(v)=1. This criterion concerns all linear choices of complement, not just an invariant coordinate slice; retaining the two map values is not the restrictive condition here.

## Two-point certificate and reproducible row rule

Use the V,q16,E,poly literal table in the pinned coordinate-freeze proof, with zero-based active index i. For each e in E use the covector ell=e_e^*, and p=0,1. Take the e-coordinate at q16_e/16 and every other coordinate at

    (p+3)^3 (27 i+16) + (i+13)^3 (p+5)^2 + (i+1)(p+7).

Differentiate the table term by term and reduce modulo 101 (16 inverse is 19). At each of the two points start the row u=ell, and iteratively replace u by uM, inserting each row into one accumulating leftmost-pivot Gaussian basis (first p=0, then p=1; j=1,…,18 in each). Normalize each pivot to 1 after saving its value. All ten ranks are 19. The determinants of the first independent rows, in their insertion order and using the original column order V, are:

    e:       3   4   5  10  13  15  16  19  20  22
    det:    49  16  98  94  70  30  67  71  21  19  (mod 101)

Only rational denominators prime to 101 occur, so these are genuine nonzero minors over Q and C. For the generic statement, take covectors in the projectivized annihilator of the difference of the two collision points. In the chart ell_e≠0, keep the other coordinates of both test points fixed as above and solve ell(x)=ell(q) for coordinate e. Each reported nonzero minor is a rational function in ell on this chart, nonzero at ell=e_e^*. Its nonzero locus is Zariski open dense. No conclusion is drawn for the exceptional locus, codimension greater than one, nonlinear compressions, other collision pairs, or other maps.

## Archive lenses

[Marked-return Grassmann correction](https://github.com/eliottcassidy2000/math/commit/6a527c957a8dec9df84c495a3ca65cbccffcc996) keeps the overlap register; [mixed Lagrangian strata](https://github.com/eliottcassidy2000/math/commit/d8a769514ab26b80ee08e2be97405f644f6e03f0) keep named complements; [ghost-cycle obstruction](https://github.com/eliottcassidy2000/math/commit/a738ca1d696da2bc8bd27d575454a6bd577b93b9) separates surviving marked data from the vanishing of a full operator.
