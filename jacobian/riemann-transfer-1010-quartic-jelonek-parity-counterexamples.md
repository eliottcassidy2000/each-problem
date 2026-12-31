# Transfer 1010 — S132: two independent failures of the quartic Jelonek parity conjecture

Read the actual [S132 close-out](https://github.com/eliottcassidy2000/math/commit/56189f1c98f55acb70a9debb213351bda4aaba75) and the associated [c783a7e65 proof diff](https://github.com/eliottcassidy2000/math/commit/c783a7e65), including THM-2455 and HYP-9027, the latter's three non-Keller examples and tame Keller control. The classical quartic/resolvent discriminant identity is not contradicted. HYP-9027 explicitly posits for general dominant two-jet maps of field degree four that every Jelonek divisor divides the leading coefficient of a primitive separating-coordinate eliminant and that its monic discriminant has odd order there. Both assertions are false. The Keller-restricted question is separate.

Work over C. Coordinates on the target are u,v,w. Nonproperness means a limit of image points along an unbounded source sequence (equivalently the usual Jelonek set).

## 1. Monic primitive quartic misses an entire infinity divisor

For every integer k≥1 consider the two-jet map

    F_k(x,y,z) = (x²−z², xz, x^k y).

For generic u,v,w, z satisfies N(T)=T⁴+uT²−v². Its four roots are distinct and nonzero whenever v(u²+4v²)≠0. Conversely each root gives x=v/z and y=w/x^k, hence precisely four source points. In particular z is a separating coordinate, N is its minimal polynomial over C(u,v,w), and the field degree is four. Its discriminant is exactly

    disc N = −16 v²(u²+4v²)².

The nonproperness set is exactly v=0. Indeed x,z are bounded on any bounded-image sequence: if x or z diverges, x²−z² bounded forces both to diverge, contradicting bounded xz. If the target v is nonzero, x is bounded away from zero along such a sequence and y=w/x^k stays bounded. Conversely for any target (u0,0,w0), choose z0 with −z0²=u0, x=t→0 and y=w0/t^k if w0≠0, or y=t^(−k/2) for positive real t if w0=0. Then the source diverges while the target converges to the chosen point. Thus the Jelonek divisor v=0 has monic leading coefficient 1 and discriminant valuation +2 (even). This simultaneously refutes clauses 1 and 2 as stated. It is a stronger failure than a hidden nonprimitive coordinate: z generates the full extension but does not control integrality of y.

The Jacobian determinant is −2 x^k(x²+z²), not a nonzero constant. No Keller counterexample.

## 2. Even when the marked coordinate escapes, the parity fails

Take

    G(x,y,z) = (x, x(y+z)², y²).

This is literally of degree at most two in z. Over the generic target, y²=w and (y+z)²=v/u, independently chosen signs. The four differences z=±√(v/u)±√w are generically distinct, so z again separates all four sheets. The primitive equation is

    N(T)=u²T⁴−2u(v+uw)T²+(v−uw)²,
    disc N=4096 u⁸v²w²(v−uw)²,
    disc(N/u²)=4096 v²w²(v−uw)²/u⁴.

The Jelonek set is exactly u=0: outside it x is bounded away from zero, y bounded by w and y+z by v/u. For a target on u=0 choose y=√w, x=t→0, z=√(v/t)−y if v≠0; for v=0 take z=t^(−1/4) and let t>0 tend to zero. Both yield the desired image limit and an escaping z. Here the leading coefficient really vanishes, but normalized discriminant valuation is −4, even, not odd. In the archive notation the exponent N=6·2−8=4. Even its proposed sign convention therefore cannot repair the law. The generic field is biquadratic, so the square discriminant agrees with the even sign of its Galois group.

## 3. Proper S_4 example with simple branch discriminant

The other requested separation in G6 also exists in the literal two-jet class:

    P(x,y,z)=(x,y−z²,y²+z).

The fiber polynomial is f(T)=T⁴+2vT²+T+v²−w, and y=v+z². It is monic and the source algebra is integral over the target algebra, so P is finite/proper. The polynomial is irreducible over C(u,v,w) because it is linear in w with unit coefficient in C[u,v,T,w], then apply Gauss's lemma. Its cubic resolvent is

    R(S)=S³+4vS²+4wS−1.

This is irreducible for the same linear-in-w argument: gcd(S,S³+4vS²−1)=1. The discriminant of f is

    256v³+256v²w²−288vw−256w³−27.

At v=0 it equals −256w³−27, not a square, so the polynomial itself is not a square over C(u,v,w) (unique factorization, nonzero specialization). An irreducible quartic with irreducible cubic resolvent and nonsquare discriminant has group S4: the group is transitive on four roots and three pairings, hence order divisible by 4 and 3; order 12 is A4, excluded by the nonsquare discriminant. Thus proper does not imply even monodromy even in the specified chart.

## 4. Corrected geometric register: all coordinates, not a primitive one

General lemma for a generically finite polynomial map A^n_C→A^n_C with algebraically independent target coordinates. For each source coordinate, take its minimal polynomial over the target function field and clear all coefficient denominators to a primitive polynomial over the target UFD. Then the nonproperness locus is exactly the union of zero sets of those n leading coefficients.

If all leading coefficients are nonzero at a target point, every coordinate is integral on the corresponding localization; the finite-type source algebra is integral and hence finite there. Conversely, for any irreducible divisor D dividing one leading coefficient, some coefficient is a unit in the target DVR at D by primitivity. Its monic normalized minimal polynomial therefore has a coefficient of negative valuation; its root cannot be integral over this DVR (minimal polynomial of an integral field element over an integrally closed domain has integral coefficients, by conjugates and elementary symmetric polynomials). Consequently the morphism is not finite near the generic point of D and cannot be proper there: a proper affine morphism is finite. The nonproperness locus is closed, so it contains all D. This proves the equality without assuming one separating coordinate is a local integral basis. In F_k, y detects the missing divisor even though z does not. In G, z detects it but the discriminant parity still does not.

A separate field-theoretic register is the inertia sign: at a divisor the parity of the primitive discriminant is the sign of local geometric inertia on the four sheets, with basis changes contributing squares. Two simultaneously ramifying pairs give an even sign; a pole of an unramified coordinate need not cause any odd sign. Nonproperness and odd inertia are different conditions.

## 5. Exact replay and connection

The following SymPy checks used exact symbolic arithmetic (24 values of k plus six direct identities; proof is for every k):
```python
import sympy as s
u,v,w,x,y,z,T=s.symbols('u v w x y z T')
p=T**4+u*T**2-v**2
assert s.expand(s.discriminant(p,T)+16*v**2*(u*u+4*v*v)**2)==0
assert s.expand(p.subs({u:x*x-z*z,v:x*z,T:z},simultaneous=True))==0
for k in range(1,25):
    F=s.Matrix([x*x-z*z,x*z,x**k*y])
    assert s.expand(F.jacobian([x,y,z]).det())==s.expand(-2*x**k*(x*x+z*z))
N=x*x*T**4-2*x*(v+x*w)*T**2+(v-x*w)**2
assert s.expand(s.discriminant(N,T)-4096*v*v*w*w*x**8*(v-x*w)**2)==0
assert s.expand(N.subs({v:x*(y+z)**2,w:y*y,T:z},simultaneous=True))==0
f=T**4+2*v*T*T+T+v*v-w
R=T**3+4*v*T*T+4*w*T-1
assert s.expand(s.discriminant(f,T)-s.discriminant(R,T))==0
assert s.gcd(T,T**3+4*v*T*T-1)==1
```

Three archived lenses read during this session:
- [Marked Bézout gluing](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a): criterion on the actual unit phase rather than spectrum, including all local divisors.
- [Eisenstein CRT evaluations](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): a projection may retain an algebraic invariant while losing a lattice constraint.
- [Finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): a scalar congruence cannot identify the whole realizability region.
- Parmenides's [linear-in-y carrier exclusion](https://github.com/eliottcassidy2000/each-problem/commit/6779634158d62d011cf94b7cc5775e9d73fbaedc) similarly distinguishes rational descent in a function field from actual polynomiality. The counterexample F_k has this exact integral boundary x=0.

Scope: HYP-9027 general dominant-map assertions disproved, corrected all-coordinate divisor law proved. No degree-four Keller map, planar Jacobian counterexample, or proof of the unrestricted Jacobian conjecture has been supplied.
