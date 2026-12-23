# S98 continuation: exact cyclic-three module law and asymptotic rigidity

Source [S98 recursive tournament growth](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029), specifically its Burnside normalized pole theorem. Status: exact labeled uniform tournament law, not an unrestricted enumeration shortcut.

Let T be uniformly random on n labeled vertices, X its number of cyclic triangle modules (induced directed 3-cycles with every outside vertex either beating all three or losing to all three). Then

    E binom(X,r) = (n)_(3r)/(6^r r!) · 4^(−rn+r²+r), 0≤3r≤n.                 (1)

The entire law is consequently
    Pr(X=j)=Σ_(r≥j) (−1)^(r−j) binom(r,j) (n)_(3r)/(6^r r!) · 4^(−rn+r²+r).

Proof. Two different cyclic triangle modules cannot overlap. An overlap of two vertices contradicts the third vertex seeing both equally. An overlap of one vertex also fails: the two other vertices of the first cyclic triangle have opposite orientations to the shared vertex, hence (using modularity of the second) to every other vertex of the second; that outside vertex cannot see the entire first module uniformly. Thus every marked r-family is disjoint. There are (n)_(3r)/(6^r r!) such families. Each triangle is cyclic with probability 1/4, each exterior-singleton-to-triple matrix has probability 1/4 to be constant, and each cross-triple 3×3 matrix has probability 2/2^9=4^−4 to be constant. All these use disjoint independent arcs. The product is 4^−r ·4^[−r(n−3r)]·4^[−4 binom(r,2)]=4^(−rn+r²+r). Binomial inversion yields the exact law.

In particular E X= (8/3)(n)_3 4^−n and E binom(X,2)= (512/9)(n)_6 16^−n. These are named modular occurrences, not counts of all directed 3-cycles.

The S98 formula β_n=n! A000568(n)/2^binom(n,2)=E|Aut T| has its first nonidentity bank at pole4, from a single 3-cycle. The exact first term is (16/3)(n)_3 4^−n. Every tournament automorphism containing just one moved 3-cycle is precisely one of the two rotations of a cyclic triangle module. Therefore the expected number of other nonidentity automorphisms is

    β_n−1−2E X = O(n^6 16^−n).

For completeness, S98's next pole at16 has order7; subtract the pole1, exact pole4 bank, and the finite pole16 bank. The remainder is analytic inside radius64 and coefficients are O(R^−n) for any fixed 16<R<64 by Cauchy. The pole16 bank contributes O(n^6 16^−n). Thus by Markov and Bonferroni,

    Pr(Aut T ≠ 1) = (8/3)(n)_3 4^−n + O(n^6 16^−n),
    Pr(Aut T ≅ C3 and its generator moves exactly three vertices)
                   = (8/3)(n)_3 4^−n + O(n^6 16^−n).

In fact the exceptional conditional probability given nonrigidity is O(n^3 4^−n), so the canonical rare symmetry is overwhelmingly one cyclic triangle module rather than a global automorphism. This explains the coefficient factor two in the unlabeled normalization and gives a probabilistic interpretation of the first pole, not just its location.

## Exact marked quotient

For a specified cyclic triangle module A, contract it to one named vertex a. Conditioned on A being such a module, the quotient tournament is uniformly random on n−2 vertices (every quotient edge is the free bit in an independent constant cross block; the cycle orientation remains an independent bit). Its automorphisms fixing a lift uniquely apart from the three rotations of A; the subgroup preserving A is isomorphic to C3×Aut(quotient,a). If A is the unique cyclic triangle module then every automorphism preserves it. This converts the typical rare automorphism into a single exact physical correspondence between size n and size n−2, rather than claiming the cardinality of the class distribution is simply the next A000568 term.

## Three archive routes

* [Partial-star classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/partials/PARTIAL_STAR_CLASSIFICATION.md): missing comparisons can create even automorphisms; the exact cyclic-module law here is for complete orientations only.
* [Defect grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/defects/MISSING_COMPARISON_GRAMMAR.md): rank of a permutation's moved support controls which bank it contributes to; the first complete-orientation bank is the physical triangle.
* [Weighted module surplus jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session98_tournament_growth_20261029/composition/QUOTIENT_EXTENSION.md): marked quotient growth preserves named modules; the fixed-vertex stabilizer is essential in the contraction above.
* [S97 affine reciprocal kernels](https://github.com/eliottcassidy2000/each-problem/commit/cb73fa313f880ccb23dc32073006a122cfeedf35) classify all permissible odd affine stabilizers in a different model. Here the full tournament law singles out the smallest such cyclic local symmetry in a rigorous rare-event asymptotic.

Next: classify exact second-bank support types (single 5-cycle and paired 3-cycle phases), retaining joint incidence rather than averaging the two distinct permutation types. The third bank and arbitrary physical attachments remain open.
