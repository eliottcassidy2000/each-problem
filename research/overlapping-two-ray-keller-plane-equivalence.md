# The overlapping two-ray Keller sector already contains the full planar problem

Use the shifted-exponent rays r=(1,-1,1), s=(0,2,-1) of the [inhomogeneous three-coordinate construction](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md). Their plane is the kernel of the torus weight (-1,1,2). Use its polynomial invariants u=xy and v=x²z. This note proves an exact equivalence of a restricted three-dimensional class and planar JC, not resolution of either.

The rays generate a saturated lattice: u has exponent r+s and v has exponent 2r+s, and the basis minors include a unit. An exponent in their cone, in (u,v) coordinates (a,b), obeys exponent conditions a+b≥0 and a+2b≥0 (the two nonnegative ray coefficients are a+2b and a+b). For shifted exponents in a polynomial map, a,b≥0 in output 1, a≥−1,b≥0 in output 2, and a≥0,b≥−1 in output 3. Consequently the exact full form is

    F=(x A(u,v), y B(u,v)+xz C(v), z D(u,v)+y² E(u)).

The induced quotient is U=A(uB+v C), V=A²(vD+u² E). On x≠0, the coordinates (x,u,v) have coordinate-change Jacobian x³ and F becomes (x A,U,V), so polynomial cancellation gives det D(U,V)=A² det DF.

## The subcase A=1 retains all planar Keller maps

Start from any normalized planar Keller pair (P,Q), so (P,Q)(0)=0 and D(P,Q)(0)=I. Write P=uB+vC(v), Q=vD+u²E(u), by evaluating at u=0 and v=0, respectively. The lift

    F(x,y,z) = (x, yB(xy,x²z)+xz C(x²z), zD(xy,x²z)+y² E(xy))

is polynomial, normalized, and has exactly the same constant Jacobian as (P,Q). In the x=1 fiber it is exactly (P,Q). If F has a polynomial inverse then (P,Q) does by restriction to x=1; conversely the normalized inverse planar pair lifts by the same formula, and the compositions agree on x≠0, hence polynomially everywhere.

One can force the cone to have **exactly** both prescribed extreme rays without changing invertibility. First replace Q by Q+bP² to ensure its u² coefficient is nonzero; then replace P by P+aQ with nonzero a to ensure the coefficient of v is nonzero. These are target polynomial shears. The quotient's linear part is now upper triangular with diagonal ones, which still gives the same polynomial lift and a normalized ambient derivative. The new Q(u,0) coefficient produces the y² monomial in the z-output (ray s); the new P(0,v) coefficient produces xz in the y-output (ray r). Every other shifted exponent stays in their cone by the displayed normal form. The inverse pair, if it exists, also has upper triangular linear part and hence lifts.

Thus a blanket invertibility theorem based only on this overlapping two-ray cone would prove planar JC, even before studying the genuinely ramified factor A². Conversely ambient three-dimensional nonproperness from variable A is not automatically a planar Keller counterexample.
