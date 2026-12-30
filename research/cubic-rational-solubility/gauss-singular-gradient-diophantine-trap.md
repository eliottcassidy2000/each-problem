# The cubic singular-point trap: general Diophantine systems in one cubic gradient

This is a structural boundary for the ongoing primitive-recursive rational-cubic project. It is a many-one equivalence of decision problems, not a claim that the cubic *zero* problem is undecidable. In fact the constructed cubics have trivial rational zeros.

## Exact gradient compiler

Let q_1,...,q_m be arbitrary quadratic polynomials with integer coefficients in x=(x_1,...,x_n) (degree at most two). Set
```
C(x,y,z)=sum_i y_i q_i(x) + z(sum_i y_i^2) + z^3.
```
Over any formally real field K, the following sets are in explicit bijection:
- solutions of all q_i(x)=0 over K;
- affine singular K-points of C=0;
- critical K-points of C (gradient zero, with no extra value condition).

Indeed partial_z C=sum y_i²+3z². A formally real field has no nontrivial zero sum of squares, so its vanishing implies y=z=0. Then partial_y_i C=q_i(x)+2zy_i=q_i(x), and all partial_x_j C vanish. Also C=0 automatically. Conversely every solution of the system gives the critical and singular point (x,0,0). The map and its inverse preserve the original coordinate heights exactly (append or discard zero).

The guard is a single positive derivative. It is not legitimate to carry this argument over an arbitrary finite field or an algebraic closure: the positivity implication is essential.

## Even geometrically integral cubics suffice

Adjoin a variable w and the extra equation q_(m+1)=w, and append two zero equations q_(m+2)=q_(m+3)=0 with multipliers u,v. The critical/singular K-point bijection still holds, with w=0 and all multipliers and z zero. Call the new polynomial C*. It is absolutely irreducible. Over an algebraic closure make the invertible linear change U=u+i v, V=u-i v (characteristic zero); then C*=zUV+G where G is independent of U,V. As a polynomial in U over the UFD of all other variables it has leading coefficient zV and constant G. V does not divide nonzero G and z does not divide G, since the term y_(m+1) w survives at z=0 and is distinct from all other terms. Thus gcd(zV,G)=1; this primitive degree-one polynomial is irreducible over the fraction field and therefore over the polynomial ring. The projective homogenization is absolutely irreducible as well (it has no homogenizing-coordinate factor and dehomogenizes to the irreducible polynomial). The marked affine chart, not the unmarked whole projective singular locus, is the decision target.

For example q_1=x²-2 gives C=y(x²-2)+z y²+z³: no rational critical point although C=0 has the trivial rational line y=z=0. The real critical points are precisely (±sqrt(2),0,0). Replacing q_1 by x²-4 gives the two rational singular points (±2,0,0). Appending the irreducibility slots above gives absolute irreducibility without changing this distinction.

## Computational consequence

Every polynomial equation over Q can be turned into a system of quadratic equations with auxiliary variables encoding an addition/multiplication circuit. Clear denominators; impose v=a+b or v=ab at every gate, and require output zero. Every solution of the original equation has a unique extension by the gate values, and conversely. This transformation, including writing the cubic C*, takes primitive-recursive time (indeed polynomial time in the supplied circuit encoding). Therefore:

**The existential theory for rational polynomial equations is many-one equivalent to deciding whether an absolutely irreducible affine cubic hypersurface has a rational singular point.** The forward reduction is the explicit two-stage compiler above; the reverse reduction just asks for the simultaneous vanishing of C and its first partials, which can be combined as a sum of their squares for rational solutions. These transformations are primitive recursive.

Unconditionally the reduction is exact. Conditional on the claimed undecidability of Hilbert's tenth problem over Q in [the Glazer diophantine-z-q project](https://github.com/elliotglazer/diophantine-z-q), rational affine singular-point existence is undecidable even on the displayed absolutely irreducible cubics. In particular one cannot obtain the desired general primitive-recursive cubic ZERO algorithm by first deciding whether an arbitrary affine cubic has a rational singular point, or by enumerating all singular rational points up to a uniform computable height. A PR bound on local congruences does not resolve this. All these cubics already have many rational nonsingular or singular-independent zero points y=z=0, which is why this does not contradict the source cubic rational-solubility theorem.

This clarifies the important distinction in [Appendix D of the cubic-solubility manuscript](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex) between bounded *geometric* singular-locus/dimension tests and rational singular-point existence. The generic rational-point classification must not be replaced with the latter as a generic oracle. The proof here places no limit on using geometric classification, rational linear cone vertices, or suitably restricted finite singular schemes.

## Three archive lenses

- [S200 physical Diophantine source compiler](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session200/diophantine-source-compiler/PROOF.md): its exact quadratic system for strong C1/C2 already fits this transformation. The entire marked physical word survives in the rational singularity even though the ordinary cubic-zero predicate forgets it.
- [S200 height-bounded lifting](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/session200/height-bounded-source-lifting/PROOF.md): a synchronized bounded circuit can escape the general obstruction, precisely because a word cap is supplied. The new compiler preserves the height of its input quadratic witnesses, not an arbitrary implicit bound on them. In contrast the guard loses its meaning modulo split primes.
- [Klein S19 signless Laplacian SOS](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/the-least-eigenvalue-certificate-is-the-signless-laplacian-of-the-apex-odd-cycle.md): one can replace sum y_i² by any positive definite rational quadratic form, including direct sums of odd-cycle signless Laplacians, without changing the rational critical-point bijection. This gives a literal tournament/odd-cycle positive guard, not a proof of Chan–Pak.
- Complement to [the uniform Smith-Hensel test](https://github.com/eliottcassidy2000/each-problem/commit/731c1baabb25eddc6ecb1927a1f24520863c8fac): the Macaulay map's full rank is a finite smoothness test; lack of rank is not a solvable rational singular-point decision problem.
