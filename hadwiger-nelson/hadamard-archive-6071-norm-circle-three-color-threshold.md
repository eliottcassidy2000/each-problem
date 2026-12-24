# The norm-one residue graph has an exact three-color threshold

Source [ternary central carry / Paley27 / Moore charts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_walk_central_carry_20261209/README.md) proves three-colorability of the planar class Q(i,sqrt3) by the norm-one displacements in F9. Extend the *finite residue graph* first, without claiming that every edge in a larger residue graph has a simultaneous metric lift. Roots: [all-lap ordered central mixing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_walk_central_carry_20261209/MIXING.md), [Pythagorean ternary tree](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/ternary_berggren_20260925.md), and the [previous linear Frobenius color threshold](https://github.com/eliottcassidy2000/each-problem/commit/410b52e812beb8b4003cdc6bfc36f48f709ce02e).

For q=3^f, let F=F_(q²), and let C={u∈F*:u^(q+1)=1}. Define the additive Cayley graph with all complete lines in directions C (opposite directions identify). Then:
- f=1: exactly 12 labeled proper 3-colorings.
- f=2: exactly 30 labeled proper 3-colorings.
- f>=3: no proper 3-coloring, including nonlinear.
- At f=3 an explicit two-dimensional linear register gives 9 colors.

This is not a 4-chromatic planar unit-distance construction: the source's residue coloring is an upper bound via an existing map; non-colorability of the larger finite target is not non-colorability of every graph mapping into it.

## 1. The affine rigidity of every proper 3-coloring

The directions span F over F3. Indeed a generator u of the cyclic norm-one group has order q+1. If it lay in a proper subfield F_(3^r), r a proper divisor of 2f, then r<=f and q+1 could not divide 3^r-1. Thus 1,u,...,u^(2f-1) span, and all are in C. On these basis directions every affine line is a triangle. A proper coloring with values in F3 is affine separately in each coordinate (all permutations of F3 are affine). Its unique coordinate polynomial is multi-affine. For any coordinate, its slope is never zero. Restricted to any other coordinate that slope is affine, hence constant because a nonconstant affine function on F3 has a zero. Thus every slope is constant in all other coordinates, and the entire coloring is b+ell(x), with ell a linear form. The trace pairing on the finite field is nondegenerate, so ell(x)=Tr_(F/F3)(a x) for a∈F. This is proper iff Tr(a u)≠0 for every u∈C, equivalently
```
(Σ_(j=0)^(2f-1) a^(3^j) X^(3^j))² = 1 mod (X^(q+1)-1).
```
The equivalence uses all roots of the separable polynomial X^(q+1)-1 and the two nonzero elements of F3. Exponents 3^j modulo q+1 are ±3^i for 0<=i<f.

## 2. A one-coefficient obstruction at every f>=3

For f>=3 the coefficient at exponent 4 in the reduced square is uniquely the two ordered summands 1+3. Indeed signed exponent sums have absolute value <=2·3^(f-1), so none can equal 4±(3^f+1), since 3^f+1-4>2·3^(f-1). As actual signed integers, the only way to obtain 4 is 1+3: if the largest noncanceling power is >=9, the gap to the next smaller power is >=6. Thus the coefficient is 2a^4, nonzero for a≠0. The square cannot be the constant 1, proving non-colorability with three colors at every f>=3. The proof neither enumerates the vertices nor uses analytic character-sum bounds.

## 3. The two exceptional sizes

At f=1 the two trace terms have exponents ±1 modulo4. Squaring gives constant 2a^4 and nonconstant coefficient a²+a^6 at exponent2. It equals 1 exactly when a^4=-1. There are four such a, hence 3·4=12 labeled colorings.

At f=2 the exponents are 1,3,-1,-3 modulo10. The coefficient at exponent2 is a²+2a^(3+9)=a²(1-a^10), so a^10=1 is necessary. Conversely for a^10=1 the coefficient at exponent4 is 2a^4+a^54=0, the remaining nonconstant coefficients are their third powers, and the constant is 2(a^10+a^30)=1 in F3. Thus a belongs exactly to C: ten choices, giving 30 labeled colorings. This five-projective-direction case has an arithmetic extra direction beyond a basis of four; the preceding metric theorem shows why such an extra *full* direction cannot simply be drawn on the same Cartesian equilateral chart.

## 4. Nine-color upper bound at q=27

Use F3[t]/(t^6+t+2), with integer encoding x=Σ_(i=0)^5 a_i 3^i. The two trace functionals with coefficients 1 and code 246 never vanish simultaneously on C. The list of norm-one elements in this chart is
```
1,2,129,231,247,293,307,333,340,349,362,379,401,413,419,449,494,533,556,571,592,643,662,666,671,677,691,721
```
The direct check tested all 728 nonzero ring elements for x^728=1, proving the quotient is a field; enumerated all 28 norm-one elements and their two traces. Thus the minimal *linear* color rank at q27 is two, while the ordinary chromatic number is only bracketed 4..9 here. More generally a q-color linear read exists by projecting to the quotient by an E-line v E, E=F_q, with Norm(v) nonsquare in E; no vector of that line can have norm 1. That does not supply a uniform nine-color chart for larger f.

## Transfer boundary

For a conjugation-invariant prime over 3 in a complex number field, if its residue involution is the nontrivial quadratic conjugation on F_(q²), the unit displacements reduce into this norm-one Cayley graph. The above establishes the precise failure of the source's *three-color residue receiver* when f>=3. Conversely for f1,2 a coloring of the finite graph can be pulled back on valuation-ring cosets under the source's unit-valuation assumption. A residue prime may split under enlargement, and a finite quotient's non-colorability does not imply that any particular lifted Euclidean graph is non-3-colorable. This is exactly the marked physical versus coarse arithmetic distinction; it is not a proof of the Hadwiger–Nelson problem.
