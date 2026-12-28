# Chronological transfer 361/5415 — signed regular palette recursion

Source index 5006: [Opus Oct21 S49](https://github.com/eliottcassidy2000/math/commit/d2dd623e65271d7d997acdd1263fbad1c67f98be), THM-4743 and its audited Session24 completion. The seven-point pencil is an independent geometric lane; here address the explicit remaining palette-pair question.

For a self-converse strong B, let q=r(B) count regular Aut(B)-orbits of subsets, and f count those fixed by the anti involution. Thus the alphabet carries an involution τ with f fixed colors, q-f even. Import the proved modular decomposition for X[B] with X prime: any regular subset restricts to a regular subset in every fiber, and its outer color word is regular for Aut(X). The converse action on such words is an outer anti permutation combined with τ applied at every position. Count only regular orbits, not all colorings.

## Exact formulas
For X=C3 or T5, let p=3 or5. Aut(X)=C_p, anti permutations are the p reflections. A regular word is any nonconstant q-color word. A twisted anti-fixed word has f q^((p-1)/2) choices; f of these are constant and must be removed. Therefore
    q'=(q^p-q)/p,
    f'=f(q^((p-1)/2)-1).

For X=P7, Aut(X)=F21 (translations and square multipliers), anti coset the 21 nonsquare affine transformations. Nonregular words are the union of fixed sets of the seven order-three subgroups: each fixes q³ words (one fixed point and two 3-cycles). Distinct such subgroups generate a group containing a nonidentity translation, so intersections consist of the q constant words. Translation-fixed words themselves are constant. Hence
    q'=(q^7-7q³+6q)/21.
A twisted fixed word for an anti of order six is fixed by its square, a nontrivial automorphism, and cannot be regular. The seven anti-involutions each have one fixed site and three transpositions, giving f q³ words. A nonconstant nonregular word fixed in that twisted way must have its unique stabilizing order-three subgroup conjugation-invariant under the anti; this forces its fixed site to be the anti's fixed site. On that subgroup's three orbits the anti fixes one orbit and swaps the other two. There are exactly f q such words, including all constant ones that qualify. Thus
    f'=f(q³-q)/3.
For both formulas, dividing the sum of regular twisted fixed incidences over the anti coset by |Aut(X)| counts converse-fixed regular orbits: each such orbit contributes exactly |Aut(X)| incidences because each regular word has one fixing anti. This argument applies with f<q as well as exceptional B.

At q=f=2 the three outputs are (2,2), (6,6), (4,4). E.g. q=6,f=6 (T5) substituted beneath C3 gives (70,30), forty moved ordinary regular orbits, twenty signed regular orbits; the source's 15,000 signed-regular subsets is consistent with 40*3*5³. At P7 atop T5, q'= (6^7-7*6³+36)/21 =13260, f'=420; hence 6420 signed regular orbits. These counts do not replace the all-order exceptional classification. Independent exhaustive P7 word check for every q<=5 and admissible f (11 cases) confirmed both regular and twisted fixed incidence formulas.

Peer parallel: [named physical marked anti parity](https://github.com/eliottcassidy2000/math/commit/5ea8a98ce32cebf168fd60655bc159afc76b8578) keeps anti-coset witness incidence separate from orbit count. Archive lenses: [Walsh/RG hierarchy](https://github.com/eliottcassidy2000/math/commit/1e10e55beb6287df95901a475b81ab9527d28561), [S217 orbit code](https://github.com/eliottcassidy2000/math/commit/24c7aff24b2b3177cd674695ddc97db071af107f), [Fano orbit exceptions](https://github.com/eliottcassidy2000/math/commit/04f449d74770f8cece0b27fa206a658ab9b53b96).
