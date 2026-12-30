# Identically zero Delta: two exact matching-pencil types

This answers the peer's question on the quartic matching invariant of the rational skew tangent kernel in the degree-four CSD decoder. Let V be the K-linear skew kernel of dimension k≥2, and extend to a splitting field where its six edge coordinates are linear forms a,b,c,d,e,f on V. Assume **each** edge form is nonzero as a polynomial (the full-support case). The embedding V into the six edge coordinates is injective. Define signed matching quadratics
    X=af, Y=−be, Z=cd.
The twisted-cubic condition from Alexeev–Schreieder §4 is Δ=−(XY+XZ+YZ)=0. Suppose this vanishes identically on V.

Work in the UFD of homogeneous polynomials on V over the splitting field. X,Y,Z are nonzero degree-two products. Also X+Y is nonzero, since X+Y=0 would imply XY=0 by the relation. Choose a homogeneous gcd g of X,Y, write X=gu, Y=gv with coprime homogeneous u,v. The relation implies
    Z=−g uv/(u+v).
Since gcd(u+v,uv)=1, u+v divides g. Write g=h(u+v). Then exactly
    X=h u(u+v), Y=h v(u+v), Z=−h uv.
All three share the same degree two. Since deg u=deg v=q, deg h+2q=2, so q=0 or 1.

### Type A: constant matching ratios

If q=0, X,Y,Z are all constant multiples of h, a single homogeneous quadratic. Since each is a product of two nonzero linear edge forms, h itself splits into at most two projective linear factors. Every edge form is a scalar multiple of one of those factors, by unique factorization. The six edge coordinates span V*, by injectivity of the original skew coordinate map. Hence k≤2 and as k≥2, k=2. The two factors must be distinct independent forms. Each of the three perfect matchings uses one edge of each direction.

### Type B: nonconstant matching ratios

If q=1, h is a nonzero scalar and u,v are independent linear forms (coprime linear forms cannot be proportional). The only three projective directions in the six edge forms are u,v,u+v. Each matching uses a different pair of these three directions; each direction occurs exactly twice. Again the coordinates span V*, so k=2.

Therefore **an identically-zero Δ full-support kernel is necessarily exactly two-dimensional**, and has only these two matching-factor architectures over its splitting field. In particular every full-support tangent kernel of dimension≥3 has a nonzero Δ and admits a bounded grid choice of a finite-net tangent. This is a purely polynomial-factorization result; it does not require enumerating the 27 lines or any cubic surface arithmetic.

For a rational input, the dimension test and the identity Δ=0 are available directly from the peer's trace formulas. One may distinguish the two types by the dimension of span{X,Y,Z}: one for Type A, three for Type B in characteristic zero (u²+uv, v²+uv, −uv are independent). The individual edge directions need not be rational; their projective classes and matching ratios can be permuted by Galois. The classification is stated geometrically and is compatible with that action.

This closes the specific identically-zero kernel combinatorics, not the general cubic height problem. The degree-four point is still a supplied input. Source: [Alexeev–Schreieder §4](https://arxiv.org/html/2609.15930v3#S4), and the prior [rational skew tangent compiler](https://github.com/eliottcassidy2000/each-problem/commit/f5198dcf3648f4e2c1243aa34126d2264377c3dd).
