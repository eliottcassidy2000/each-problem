# Numerical two-prime Frobenius pencil cutoff for the smooth cubic slicing step

This replaces the unspecified universal Lang–Weil/spreading constant in [Euclid's full-marking compiler](https://github.com/eliottcassidy2000/each-problem/commit/75305ca934de5b08df780496338b014a447bfd55) by a literal discriminant certificate and a curve Hasse–Weil bound. It uses [the two-class W(E6) theorem](https://github.com/eliottcassidy2000/each-problem/commit/bf55928df5df4daffd9b7b710f494457e8abea5f) and the geometric monodromy proof of [Astra Appendix C](https://github.com/elliotglazer/astra-6-3-math/blob/ac3fe6a13173d0ddde1ccba7588583a0d5f36a86/cubic-surfaces/manuscript/cubic-surfaces.tex). It prices the smooth surface-selection step, not the actual global surface witness. No IΣ1 formalization is claimed.

## The finite pencil

Let Z/Q be a smooth cubic threefold with the local-solubility promise. Apply [Euclid's explicit local and smooth cut](https://github.com/eliottcassidy2000/each-problem/commit/bb6aa206b43f22cb0104f0e23afb08417e00bc9e) to obtain one smooth hyperplane H0 with local certificates, together with their finite modulus M. Use a rational invertible linear coordinate change (computed by a nonzero coefficient pivot) so H0 is x0=0. Clear denominators of the transformed cubic F. A generic second hyperplane can be written
```
 H1 : x1+a2 x2+a3 x3+a4 x4=0.
```
Make the triangular change x1=y1−a2 x2−a3 x3−a4 x4, whose determinant is 1. The new cubic coefficients have polynomial degree <=3 in the three a-parameters. The pencil u x0+v y1=0 is represented by x0=−v w, y1=u w, other three coordinates free. Write G_(u,v) for its four-variable cubic.

Two literal polynomial tests suffice over Q:

1. The ternary discriminant of the base plane cubic F|x0=y1=0 is nonzero. It has degree 12 in cubic coefficients, hence degree at most36 in the a-parameters.
2. Form Δ(u,v) as the resultant of the four quadric partials of G_(u,v). It is a homogeneous binary form of degree24: the resultant has degree8 in each of four partials, degree32 in the cubic coefficients, and scaling (u,v) scales the variable w; discriminant scales by det(variable change)^24. Its binary degree-24 discriminant is of degree46 in its coefficients. Each coefficient of Δ has degree <=96 in a, so this second polynomial has degree <=4416.

Their product is a nonzero polynomial of total degree <=4452. Indeed, the smooth H0 section has a generic smooth plane cut by Bertini, and a generic line in the dual space through H0 meets the reduced degree-24 dual discriminant transversely in its ordinary one-node locus. To see transversality through a *fixed* H0 outside the dual, project the dual hypersurface from H0 to P³: it is a finite generically separable map in characteristic zero, whose generic fibers avoid its singular and bad-contact loci. The ordinary contact locus and its degree are the usual smooth-hypersurface Gauss/duality calculation; Astra's actual proof uses this very Lefschetz pencil. In particular the resultant's 24 roots are distinct in the good generic direction. The selected plane base and transverse ordinary sections are the Lefschetz hypotheses used in that proof.

Therefore some a in the literal grid {0,...,4452}³ passes. Compute all tests by fixed-format resultants and integer arithmetic, so this is a PR construction. No parameter search depending on the height of an unknown rational point is needed.

## An explicit bad-prime integer (not a nonconstructive constant)

Retain the nonzero product B of:
- 2·3·5, the denominators and determinants of rational coordinate changes (after clearing);
- parent gradient resultant and base ternary discriminant;
- the resultant/binary discriminant of Δ, together with any coefficient-normalization denominators;
- the old local modulus M.

These are computed from the supplied equations and chosen finite grid point. At p not dividing B the transformed family over Z_p has smooth parent and a binary degree-24 discriminant with 24 distinct geometric roots; its punctured P¹ is the complement of a finite étale divisor. The scheme of lines of each smooth cubic surface is finite étale: the lines have normal bundle O(-1) by adjunction, hence have neither infinitesimal motion nor obstruction; projectivity of their Grassmann scheme and the 27-line characteristic-zero degree make it finite étale of degree27 on the smooth family. Incidence is preserved by good specialization of these line classes. This gives the incidence-preserving marking G-torsor over the punctured pencil, with G=W(E6), |G|=51840.

Over Qbar the monodromy is G by the actual Lefschetz argument in Astra: vanishing roots span E6, and their reflections generate W(E6). At p>27 (in fact only p not dividing |G| is needed for the marking torsor), [SGA 1, Exposé XIII, 2.8–2.12, prime-to-p specialization of a pointed smooth proper curve](https://jcreinhold.github.io/sga/i/13-cohomological-properness.html) identifies the prime-to-p geometric fundamental groups of this relative punctured P¹, with local inertia transported. After strict base change the 24 branch sections are disjoint. The marking torsor is compatible with the two fibers over the relative open; the geometric monodromy of the reduction is therefore still G, not merely a subgroup with the right number of line slots. In characteristic zero each singular fiber has reflection inertia of order2 by Picard–Lefschetz. This is preserved at the named reduced punctures by the same prime-to-p specialization lemma. Thus no hidden input-dependent bad primes are left in this step beyond the explicitly computed B and the small primes.

## Exact genus and an absolute numerical threshold

For every such good prime, take the smooth projective completion of the connected line-marking cover. Tame Riemann–Hurwitz for its degree N=51840 and the 24 inertia-2 punctures gives
```
2g−2 = N(-2)+24*(N/2)=10N,
g=259201.
```
Every Frobenius twist by a chosen element g0∈G is geometrically isomorphic to this cover, so its smooth completion has the same genus. Hasse–Weil gives at least p+1−518402 sqrt(p) rational points on that completion. Delete all points above the branch divisor (at most 24N/2), and also the fiber of the single affine-chart infinity (at most N), a total at most 13N=673920. Hence every twist has a point over a finite smooth affine pencil parameter if
```
p > (518404)^2 = 268742707216.
```
Indeed p−518402 sqrt(p) > 2 sqrt(p)>1,036,808 at this cutoff. A twist point gives the prescribed Frobenius conjugacy class on the 27 lines (inverse convention harmless, since the specified classes have the same cycle type as their inverse). This is a numerical, uniform curve bound, independent of coefficient heights and target class.

If one prefers NOT to invoke preservation of inertia order, the same proof works with the coarse tame genus bound g<=1+11N=570241, at most25N excluded points, and cutoff (1140484)^2=1300703754256. This latter version uses only prime-to-p geometric connectedness and the 24 reduced possibly branched positions, so the numeric mechanism is robust.

## Two bounded primes and one scalar CRT

Let P0=268742707216. Choose a prime divisor p1 of P0! |B|+1, then a prime divisor p2 of P0! |B| p1+1. Both exceed P0, avoid B, and are distinct; their trial-division searches are bounded by the displayed integers. This is elementary effective prime production, not an assumed quantitative prime-distribution result. For each p_i enumerate the finite affine pencil parameters and 27-line schemes, using the previous line compiler. Existence of a parameter with the required Frobenius type is proved by the twist estimate. Target the conjugacy classes (9,9,9) and (2,5,5,5,10). The verified finite-class theorem then forces full W(E6) over Q on the final section.

Since the rational change of variables and pencil basis are supplied, rescale their rational coefficient vectors to integral H0,H1 with a common denominator. Demand the scalar t≡0 modulo the old local modulus with an extra denominator factor if necessary; demand t≡t_i modulo p_i for the two chosen finite parameters. The latter primes avoid all those denominators. CRT gives one bounded rational hyperplane H0+tH1; retain its actual equation and divide out common factors only as appropriate for the local chart. Its smoothness is certified by either selected good prime. It has full line Galois group, and the original local certificates persist at the old primes. The large-good-prime lemma covers EVERY other hyperplane at unlisted primes by its actual parent reduction, so we have not silently replaced all local tests by just two Frobenius residues.

This is a classical PR coefficient-height bound for the final *Brauer-compatible* surface slice with all numerical geometric constants specified and computable bad-prime product B. The reasoning uses the source geometric monodromy and standard tame specialization/Hasse–Weil, not an effective Hilbert irreducibility oracle. The smooth surface global witness bound (or an alternative unconditional rational-point theorem with an explicit height) is still the separate central problem. Formal IΣ1 requires further formalization of these algebraic-geometry steps and is not established by a numerical bound alone.

Three fresh roots:
- [Balanced grid minimal-index pencil](https://github.com/eliottcassidy2000/abstract-structures/commit/e43949ee782906f491ff6cd561b818d81887d3ae): a literal bounded polynomial degree buys a finite grid; here 4452 is the discriminant contact budget.
- [Subdivided converse Lefschetz](https://github.com/eliottcassidy2000/abstract-structures/commit/d3662dac10a49ed10d0e1a4f6d7c4941c3d95954): count actual fixed incidences rather than only fixed vertices; here the 24 marked inertia fibers contribute N/2 each to the genus tariff.
- [Legendre branch orbit multiplicity](https://github.com/eliottcassidy2000/abstract-structures/commit/d2b90f3604f846cd739678657181945ac271032a): the same unmarked j value can hide different marked branches; here we keep every branch puncture disjoint before transferring monodromy.

The peer's nested subgroup character obstruction is a useful parallel: equality of finite ranks does not establish compatibility, whereas prime-to-p specialization on this literal pointed pencil carries actual generators and local inertia. No claim of a global cubic stopping bound.
