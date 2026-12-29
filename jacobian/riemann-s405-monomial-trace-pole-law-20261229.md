# Transfer 913 — exact monomial trace pole tariff for the archived cubic chart

Scope: an algebraic audit and extension of the literal chart in [S405](https://github.com/eliottcassidy2000/math/commit/8075b0c4cd77e79378c79c9a34d21743dc392c1b), not a claim of external acceptance of its Jacobian-conjecture interpretation. The source's reflection/meridian calculation is supported by the marked projective cubic from [transfer 907](https://github.com/eliottcassidy2000/each-problem/commit/e28bb5b5ede82598875ac2894b57efcf2f202767). The new result closes the individual-monomial part of the archived trace-module question.

## 1. Exact chart and pole locus

Write u=1+xy. The archived coordinates are

a=u³z+y²u(4+3xy), b=y+3xu²z+3xy²(4+3xy), c=2x−3x²y−x³z.

On the generic fiber put t=x/u, P(t)=2at³−bt²+2t−c and D=P'/2=1−bt+3at². The inverse formulas (on each simple finite root) are

x=t/D, u=1/D, y=b−3at, z=aD³−y²(D²+3D).

They follow by substitution, or from b=y+3at, u=1+xy. Write

L=27a²c²−18abc+16a+b³c−b², B=4−3bc, M=27ac²−9bc+8.

Exact identities:

disc(P)=−4L; Res_t(P,xD−t)=a(Lx³+Bx−2c);
B³+27c²L=M².

Thus the x-polynomial discriminant is −4LM². In contrast to L, the M=0 wall off L=0 is merely a collision of projected x-coordinates, not a ramification of the marked t-roots. There B,c are nonzero, the repeated x-value is 3c/B and the third is −6c/B. A small loop around this wall away from L=0 induces no permutation of the three distinct projective roots.

All rational fiber traces are regular away from L=0. For a≠0 all three simple t-roots have D≠0. At a=0,L≠0 there is one simple infinite root and b≠0. Using w=1/t, the projective equation is 2a−bw+2w²−cw³=0, so on that branch x=2/(b−4w+3cw²), y=b−3(b−2w+cw²)/2, and z=(2x−3x²y−c)/x³ are regular near w=0. Hence no pole is hidden on a=0. The divisor L=0 is irreducible: a generic repeated-root cubic has roots r,r,s and a=1/(r²+2rs), b=2a(2r+s), c=2ar²s. This parameterizes the dense repeated-root locus (the infinity-double locus a=b=0 has codimension two). The standard discriminant vanishes simply on generic double-root locus; the following calculation also gives the exact transverse order.

## 2. Theorem: the full individual-monomial cutoff

For nonnegative integers i,j,k, the generic fiber trace T_ijk=Tr(x^i y^j z^k) is polynomial in a,b,c **if and only if i≤k+1**. When i≥k+2 it has exact pole order floor((i−k)/2) along L=0. This is a statement about individual monomials, not arbitrary linear combinations of them.

Proof. Split the repeated pair into r+h,r−h with third root s, keeping the coefficient of t equal to 2:

a=(r²−h²+2rs)^−1, b=2a(2r+s), c=2a(r²−h²)s.

Take r,s generic. All three parameters are even in h and
L=−16 a⁴ h²((r−s)²−h²)².
At t=r+h, D=2ah(r−s+h). Let A(h)=h x, Y(h)=y, Z(h)=z/h on this branch. Each is regular with nonzero constant generically (a0=1/(r²+2rs), Y0=a0(r+2s); z=−3y²D+O(D²)). Let d=i−k and G(h)=A(h)^i Y(h)^j Z(h)^k. The two escaping contributions sum exactly to
h^(−d)[G(h)+(−1)^d G(−h)].
The third branch stays regular. Hence d≤1 gives no poles, and even d≥2 gives exact h-order −d because G(0)≠0. For odd d≥3 we must inspect the first odd coefficient. Direct differentiation at h=0 gives
G'(0)/G(0) = i/r−d/(r−s)−3(j+2k)/(r+2s)+2k a0(r−s)/3.
This rational function is not identically zero: at the generic diagonal r=s≠0 only the second term has a pole, with coefficient −d. Thus the exact h-order is 1−d. Since L has h-order two, the asserted pole order follows. Finally a rational function in C(a,b,c) with no divisorial poles is polynomial (unique factorization). This proves both directions.

In particular x²y is not trace-polynomial, while xz, x²z, x³z², and x^k y^j z^k for all j,k are. The old speculation that just the pure-x cone is exceptional was too weak. For a sum of monomials the same pair formula applies to the sum before testing parity and cancellation; it cannot be replaced by the maximum individual pole order. The stable affine-coordinate trace does not imply the polynomial ring is closed under trace.

## 3. Local cusp complement

At a nonzero triple-root location set r=b/(6a), α=1/a−3r², β=−2r³+r/a−c/(2a). The translated monic cubic is v³+αv+β. Near r≠0 these are analytic coordinates since a=1/(α+3r²), b=6ar, c=2a(−2r³+r/a−β). Its discriminant has the standard cusp transverse equation 4α³+27β²=0. On α=0 a small β-circle rotates the three roots by a 3-cycle; along a smooth discriminant meridian local colliding roots exchange. Thus the local projective-root monodromy contains S₃, not just the reflection of S405. On the triple cusp α=β=0 the projective cubic has no simple root; it is not a generic one-survivor fiber. Do not confuse the projected x-discriminant's extra squared factor with true sheet permutation.

## 4. Exact replay

SymPy resultant, discriminant and B³+27c²L−M² factorization were checked over Q. Independently computed A,Y,Z and their logarithmic derivatives with exact rational substitutions (r,s)=(1,2),(2,3),(3,−1), for 0≤i≤6, 0≤j,k≤3: 336 exact normalized coefficient checks, no failures. This tests the local formula, while the symbolic diagonal-pole argument certifies nonvanishing for arbitrary exponents.

Three archived lenses, read from actual diffs:
- [S128c101 trace-module conjecture](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03): the listed polynomial traces are all on the safe side of i≤k+1; its conjecture about the pure-x cone needs this stronger boundary.
- [S128c99 trisection cusp](https://github.com/eliottcassidy2000/math/commit/2dccc2d101844b69bb92f89a791bba4dd9031a9b): the depressed cubic has a genuine discriminant wall and a square factor. The weight tariff proves exactly how much of the pole is removed by the reflected pair.
- [S432 binary forms and sign](https://github.com/eliottcassidy2000/math/commit/d5d2b15a500910dd924a53a1d09aabc828951723): the sign character reads transposition of the two branches, but cannot by itself read the invariant even valuation of their Laurent trace. A reducible cubic also needs separate orbit accounting; discriminant square alone doesn't imply a transitive Galois action.

The [quartic mixed-precision fiber analysis](https://github.com/eliottcassidy2000/each-problem/commit/06f7be92d93a52618de20073510771891d421c9e) similarly distinguishes a physical branch from the projected read. Here the squared factor M is precisely nonphysical ramification and the residual pole is measured by the marked x/z imbalance. Next question: give a finite normal-form basis for arbitrary linear combinations in the trace-polynomial module, rather than only its monomial cone.
