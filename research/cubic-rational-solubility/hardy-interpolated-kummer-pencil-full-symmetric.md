# A full symmetric coefficient family retaining the one-root four-mark pencil

Hadamard's tie example (group Slack 1798618325.447589) has g=t, d0=2, f_u=t³−216u³, marks infinity, −18u, 3u, 33u, with exact cube classes 2,7,14,98. It is reducible. This note removes that coefficient-space defect at arbitrary higher degree. It assumes a rational root of the original g and does not prove the required arithmetic marked lift for the actual source.

Let K be a characteristic-zero field containing Q, d0=2 with [2],[7] independent in K*/K*³. Suppose g(t)=t h(t) is monic, h(0)≠0, r=deg g≥3 (translate a chosen rational simple root to zero). Put d=3r and let u be an indeterminate. Define
```
P_u(t)=(t+18u)(t−3u)(t−33u)
F_u(t)=(t³−216u³)h(t)^3 + u^N P_u(t) R(t),
deg R≤d−4, N≥1.
```
Use independent coefficients of R. The polynomial is monic, specializes at u=0 to g³, and has the desired exact classes, at the three moving marks, because the perturbation vanishes and h(cu)^3 is a cube. The identities are
```
2F_u(−18u)=−12³·7·(u h(−18u))³,
2F_u(3u)=−3³·14·(u h(3u))³,
2F_u(33u)=9³·98·(u h(33u))³.
```
At infinity the class is [2]. They give the four directions of a two-dimensional F3-vector space. At primes unramified in the class bank, at least one of those classes is a local cube (outside the primes where residue characteristic is 3); in the function-field statement the class extension of constants is precisely the old pencil. Independence may be lost over further field extensions, but the four marks still cover: the image of a pencil under a linear map either contains a zero class or is the same pencil.

## Generic full symmetric group

Over an algebraic closure of K(u), view R as varying in affine space of dimension d−3≥6. The only forbidden root-sites are the three marked sites, where values are nonzero. The incidence of a root x and R with F_u(x)=0 is an affine bundle over the punctured line: for x not marked solve one linear equation for the constant coefficient of R. Hence it is geometrically integral and the generic permutation action is transitive.

For two distinct named roots x,y, the analogous incidence is an affine bundle over the ordered distinct-pair open: evaluations of R at x,y are independent. So the action is doubly transitive. For a double root at x, the two jet equations are independent. The marked double-root incidence has dimension d−4. Triple roots impose three independent jets and their locus has dimension at most d−5. Two distinct double roots impose four independent jets (Hermite interpolation in R of degree at most d−4 suffices); their locus has dimension at most d−5 after naming both sites. Thus a generic point of the double-root incidence has exactly one double root and no other repeated root. Varying the constant coefficient moves its value with nonzero derivative u^N P_u(x); the ordinary local discriminant has a simple transversal, yielding transposition inertia. A doubly transitive group containing a transposition contains all transpositions by conjugacy, hence is S_d.

This proves full geometric ordered-root monodromy on the *bare coefficient family*, and generic separability and irreducibility, while retaining all four exact identities. The smooth marked section chart of [Astra §4.1](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex) pulls back to a smooth chart at the marked split lift, giving formal lifts over K[[u]] for fixed integral R-coefficients. It does not follow that the generic restricted chart has the required geometric connectedness or bounded arithmetic field of definition; those are separate source tests. Nor are we authorized to replace the actual d0 and the closed-point polynomial g by 2 and a polynomial with a rational root in the global argument.

Three archive links: the common-cell tire of the 1/8 multiplication-table wedge (perturbation divisible by a named vanishing product); interpolation versus independent monodromy in the level-11 chart; and the two-boundary carousel repair where exact marks survive a higher-dimensional perturbation. This closes the reducibility objection for the test pencil only.
