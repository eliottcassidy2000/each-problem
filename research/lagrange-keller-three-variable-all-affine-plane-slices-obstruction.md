# The three-dimensional Keller example has no nontrivial affine-plane restriction

For the explicit three-variable map F=(a,b,c) in the [pinned derivation](https://github.com/wtho704/explicit-cubic-homogeneous-jacobian-counterexample/blob/45a7616fdf5a20c065564f2676190093722696b9/derivation.md), **the only irreducible component of the inverse image of ANY affine target plane which is isomorphic to A^2 is the component x=0 over c=0.** On that component F is the polynomial automorphism (y,z)->(z+4y^2,y) of the target plane.

In particular no closed algebraically embedded affine-plane source can be mapped into any affine target plane by F as a noninvertible two-variable Keller map. This does not address a nonembedded parametrization of a surface, arbitrary nonlinear target surfaces, or the independent planar Jacobian conjecture. It extends the [peer's fixed-c slice](https://app.slack.com/archives/C0CR5PHT4LR/p1798583100496899) and complements the [nonlinear c=f(b) obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798583133340179).

## 1. Exact root chart

Put t=1+xy and, on x!=0, u=y+1/x=t/x. The [peer's cubic decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798583028645929) gives

    P(u)=c u^3-2u^2+b u-2a=0,
    P'(u)=3c u^2-4u+b=2/x.

Consequently x!=0 is algebraically isomorphic to the open set of (u,b,c) with P'(u)!=0. The inverse is x=2/P'(u), y=u-1/x, z=(2-3xy-c/x)/x^2, and a=(c u^3-2u^2+bu)/2. These identities follow by substitution in F. On x=0 one has a=z+4y^2,b=y,c=0.

Let the target plane be alpha*a+beta*b+gamma*c=delta. In the root chart its inverse is

    A(u)b+C(u)c=H(u),    P'(u)!=0,
    A=alpha*u/2+beta, C=alpha*u^3/2+gamma, H=delta+alpha*u^2.

The determinant of the line against the excluded P'=0 line is

    D(u)=3u^2 A(u)-C(u)=alpha*u^3+3beta*u^2-gamma.

## 2. If (alpha,beta)=(0,0)

This is the fixed-c slice. If c!=0, x is an invertible nonconstant coordinate and the surface is C* x A^1. If c=0, the inverse splits into x=0 and 2-3xy-x^2 z=0. These are disjoint; the second again has x as nonconstant unit and is C* x A^1. The first maps isomorphically onto the target plane as stated.

## 3. If (alpha,beta)!=(0,0), no common linear factor

Here D is nonconstant. Suppose the linear equation A b+C c-H is primitive over C[u] (the three coefficients have no common nonconstant factor). Its hypersurface is irreducible by the linear equation over C(u) and Gauss's lemma. Its intersection with P'!=0 is dense and irreducible, because for D!=0 the allowed fiber is a line minus one point (C*).

Every irreducible component of F^{-1}(plane) has dimension 2; in fact F is Keller, so this preimage is smooth. Its intersection with x=0 is the curve alpha(z+4y^2)+beta*y=delta, isomorphic to A^1. No component can be contained in this curve, so the full inverse image is irreducible and the curve belongs to the closure of the root chart.

At a root u0 of D there are only two possibilities. If A,C both vanish then H!=0 by primitivity, leaving an empty fiber. If (A,C)!=(0,0), then the line and the excluded line are parallel; if they coincide the allowed fiber is empty, otherwise it is A^1.

* If at least one fiber u0 is empty, then the physical function t-u0*x=1+x(y-u0) has no zero on the whole inverse surface. On x=0 it is 1; on x!=0 a zero would say u=u0. It is a nonconstant unit: for a generic fixed u!=u0 with D(u)!=0, P' varies through C*, and x=2/P' varies, so x(u-u0) varies. This excludes A^2.
* If none is empty, each distinct root of D has one A^1 fiber. Using compactly supported Euler characteristic, all generic C* fibers contribute zero (constructible pushforward), the special A^1 fibers contribute +1 each, and the x=0 curve contributes +1. Hence the full surface has chi_c=1+#distinct roots of D>=2, whereas A^2 has chi_c=1.

This handles every primitive-root-chart case, without a genericity assumption on the plane.

## 4. The reducible chart case

A common factor of A,C,H requires alpha!=0 and u0=-2beta/alpha satisfying C(u0)=H(u0)=0. As A is linear the common factor is exactly u-u0. The equation decomposes into the vertical component u=u0 and a horizontal component obtained by division. The vertical component is closed in the original source, given by t-u0*x=0 (so x!=0 automatically); in its root chart it is all (b,c) except the excluded line P'=0. The coordinate x varies through C*, hence is a nonconstant unit.

On the horizontal component the divided equation is

    b+(u^2+u0*u+u0^2)c=2(u+u0).

At u=u0 this becomes b+3u0^2 c=4u0, exactly P'=0. So the horizontal component has a missing u0 fiber. Its closure in the original inverse plane cannot create a point with x!=0 at that excluded fiber, since the divided equation is closed on x!=0. At x=0 the function t-u0*x is 1. It is again an everywhere nonvanishing nonconstant polynomial (the generic fibers vary x exactly as before). Thus neither component is A^2.

The cases exhaust every affine target plane. A closed embedded A^2 mapped into one is a closed irreducible surface inside its pure two-dimensional inverse image and must be an irreducible component. This proves the assertion.

## Archive connections and check

- [Complete four-layer planar Keller theorem](https://github.com/eliottcassidy2000/abstract-structures/commit/41da7fa3d3889a7030ae9888f36a89ae84895a6b) restricts homogeneous support, a different route from the global topological obstruction here.
- [Pure-power moving chart exact ramification image](https://github.com/eliottcassidy2000/abstract-structures/commit/512d0165450ab56ed8af8623f3a9876dcbe47a59) keeps a moving fiber coordinate rather than its Jacobian alone; the u-chart here reveals the deleted P'=0 line.
- [Contracted-divisor Jacobian budget](https://github.com/eliottcassidy2000/abstract-structures/commit/7e4651ef642b1fe56b474ab3009ecd3dce97c0c1) distinguishes a divisor-level obstruction from a global pointwise obstruction. Here the deleted line and missing fibers are retained explicitly.

The cubic and derivative identities after clearing denominators were independently replayed at 1,694 integer (x,y,z) with x!=0, |x|<=7, |y|,|z|<=5. The all-plane theorem uses the displayed identities and the algebraic argument, not sampling. No general JC2 claim.
