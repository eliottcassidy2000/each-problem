# From bounded elliptic hosts to a primitive-recursive ternary-cubic cocycle superlist

This extends [the conditional slope-three abc elliptic host compiler](gln-unexposed-source-audit-and-pr-elliptic-shafarevich-superlist.md). It isolates a finite arithmetic alphabet of marked genus-one torsors, without claiming that the neutral image class can be decided by it. All use of the elliptic host bound is conditional on the claimed slope-three abc theorem's mathematical validity; the cohomological finite-field enumeration below does not assume BSD.

## Theorem

Given a finite set S of rational primes, assume the slope-three abcBound from the preceding note. There is a primitive-recursive finite superlist of pairs (E, c), where E/Q is an elliptic curve given by its Weierstrass equation and c is a finite Galois cocycle with values in E[3], which contains the genus-one torsor class (its image in H¹(Q,E)) of every smooth plane cubic over Q whose smooth proper model has good reduction outside S. The cocycle is supplied as a finite table, over an explicitly bounded degree number field. This is not a list of rational points, nor a solubility criterion.

One may weaken the good reduction premise to: the Jacobian has good reduction outside S, the torsor class is killed by 3, and it is locally soluble outside S. The smooth-plane-cubic premise implies all three.

## 1. Bounded ramification from the actual torsor

For a smooth plane cubic C, its Jacobian is elliptic. The hyperplane section gives a rational divisor of degree3, so the corresponding torsor class is killed by3. At a good prime p, the Jacobian has good reduction, and the finite-field genus-one special fiber has an F_p-point by the Hasse–Weil bound p+1−2√p>0. Smoothness lifts this point to Q_p. Thus the stipulated local conditions hold.

By the exact cohomology sequence of [3]:E→E, there is a lift of the torsor class to H¹(Q,E[3]). (For a smooth plane cubic the flex torsor gives a natural such lift: over the algebraic closure choose a flex as origin, and the differences to its conjugate flexes are E[3]-points.) At p∉S∪{3}, local solubility makes the restricted lift a local Kummer class. Proper good reduction extends any Q_p-point of E to the integral elliptic model; multiplication by3 is finite étale, so dividing that point by3 is possible over an unramified extension. Inertia therefore kills the restricted cocycle up to coboundary. Since inertia already acts trivially on E[3], *every* representative of the restriction vanishes on inertia: a coboundary there is identically zero. This provides a bound independent of any unknown Mordell–Weil generators.

Let ρ be the Galois action on E[3]. For a 1-cocycle representative c, the map

    γ ↦ (c(γ),ρ(γ)) ∈ E[3] ⋊ GL₂(F₃)

is a homomorphism. Its kernel cuts out a finite Galois extension L/Q through which both the cocycle and the torsion action factor. Since |E[3]|=9 and |GL₂(F₃)|=(9−1)(9−3)=48, the degree d=[L:Q] is at most D=432. The inertia argument proves L is unramified outside S∪{3}. No bound on the degree of an actual rational witness is used here.

For completeness, on the finite inertia-trivial local Kummer branch the finite étale division scheme also shows why an unramified representative is natural. The finite field extension L only makes the *torsor cohomology cocycle* trivial after base change; it does not descend a rational point to Q.

## 2. Exact integer discriminant and field bounds

Put P=product of primes in S∪{2,3}. Using the elementary local different argument from the preceding note at degree d≤432, the different of a local extension with ramification index e has exponent at most e−1+e v_p(e). Since v_p(e)≤floor(log₂432)=8, the global discriminant exponent at any prime is ≤9d≤3888. We use the coarse integer bound

    |Δ_L| ≤ P^4320 =: B.

Here are explicit PR field-enumeration bounds, rather than an ineffective Hermite finiteness assertion. In the standard real/complex coordinate embedding of the ring of integers O_L as a lattice in R^d, the covolume is 2^(-r₂)√|Δ_L|≤√B. Use the coordinate cube as unit body. Every nonzero algebraic integer has coordinate infinity norm ≥1/2: otherwise each archimedean absolute value is less than1, contradicting nonzero integral norm. Minkowski's second theorem gives product of successive minima ≤covolume for the unit cube, so the largest minimum is ≤2^(d−1)√B. Hence O_L has d Q-linearly independent algebraic integers b_i with coordinate bounds ≤2^d B (they need not be an integral basis).

For each pair of distinct embeddings σ,τ, the linear form Σ c_i(σ b_i−τ b_i) is nonzero, since the b_i form a Q-basis. The product of these linear forms is nonzero of total degree R=d(d−1)/2. The elementary grid lemma finds c_i∈{0,...,R} where it does not vanish. Thus α=Σ c_i b_i is an integral primitive element, with every conjugate absolute value at most H=2d³·2^d B (the factor2 covers real/imaginary coordinate conversion). Its monic minimal polynomial has coefficient absolute values at most 2^d H^d by the elementary symmetric expressions.

Enumerate all monic integral polynomials of every degree d≤432 with that coefficient bound. Irreducibility can be tested by bounded trial enumeration of monic integral factors, since the roots of the given polynomial have absolute values ≤1+height and every monic factor's coefficients are bounded by 2^d(1+height)^d. Thus this is explicitly PR. The resulting finite superlist contains L. Filtering by discriminant or ramification is optional; extra fields do not harm coverage.

These bounds are for fields of the cocycle, not heights of rational points of C.

## 3. Finite, bounded table construction

Use the preceding conditional elliptic S-host compiler to list possible E. With each candidate number field L, test whether it is Galois and contains the full E[3] coordinates. These are bounded algebraic operations: for a monic integral primitive polynomial, every candidate automorphism sends its root to another root in L. One can explicitly enumerate all such roots without general factoring over number fields: for the power basis 1,α,...,α^(d−1), if β is an algebraic integer root with conjugates bounded by H', then Tr(βα^i) is integral and bounded by d H'·max(1,H_α)^i, where H_α bounds α's conjugates. The nonsingular trace pairing matrix recovers the power-basis coordinates from this finite integer trace vector. Enumerate these vectors and test the polynomial. For a nonmonic polynomial, clear rational denominators and rescale a candidate root by its leading coefficient to make it integral, then use the same argument. All comparison bounds can be replaced by integer root bounds.

For a short Weierstrass equation y²=x³+Ax+B, the nonzero 3-torsion x-coordinates are roots of 3x⁴+6Ax²+12Bx−A². Enumerate them in L by the preceding method and the possible y-coordinates by the quadratic equation. The latter has coefficients in L; multiplication by a denominator makes its solution integral, and an archimedean coefficient bound gives a root bound (or take its norm polynomial over Q after clearing denominators). This gives the full table of nine E[3] elements, including zero. The group law and automorphism actions are exact algebraic arithmetic.

For a Galois L, enumerate all functions c:Gal(L/Q)→E[3] and retain exactly those satisfying

    c(gh)=c(g)+g·c(h)

on every pair. There are at most 9^432 functions for each table. Inflating the cocycle gives an actual H¹(Q,E[3]) class; optional coboundary deduplication is another finite table operation. The output is the pair (E, L, c), an explicit finite cohomological presentation. By Sections 1–2, every stipulated torsor class appears as an image class. All loops, number-field arithmetic, and size bounds here are PR. This is particularly a bounded ramification alphabet for actual locally soluble ternary cubics of a supplied bad-prime support.

## 4. The exact unresolved decision

The Kummer sequence says

    0 → E(Q)/3E(Q) → H¹(Q,E[3]) → H¹(Q,E)[3] → 0.

A genus-one curve C has a rational point iff its torsor class in H¹(Q,E) is zero. Thus after matching the cocycle to the input cubic (the flex torsor supplies the native class), the remaining question is whether its H¹(Q,E[3]) class lies in the image of E(Q)/3E(Q). This kernel is not determined by the finite global table alone. A trivial E[3]-cocycle gives a rational flex and hence a point, but a soluble plane cubic need not have a rational flex. Nor does a finite list of possible torsor classes make the neutral class computable in primitive-recursive time without a separate bounded Mordell–Weil/Kummer image algorithm.

The result therefore provides an explicit PR universe of candidate torsors, conditional on the upstream abc host theorem, not an unrestricted cubic rational-solubility decision, and still less a proof in IΣ₁. It keeps intact the actual witness-height problem and the distinction between the degree of a finite Galois field where a cocycle vanishes and the height of a Q-rational point.
