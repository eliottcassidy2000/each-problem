# Typed odd-cycle collection register: exact formal nullity

Transfer of [opus S34](https://github.com/eliottcassidy2000/math/commit/5df495d7c5d62b73d1af8147ab46c5303800c403), extending [S33 defect/multiplicity rank](https://github.com/eliottcassidy2000/each-problem/commit/6b07eb3f744ff9bf49333a6165f7e634f72954e7).

Take the formal basis of odd-cycle collection types on n vertices, including the empty type. A type is specified by counts of lengths 3,5,7,... with sum of lengths <=n. Complete by unused singleton positions. This is precisely an odd partition of n, including 1-parts. Euler's odd/distinct partition identity gives exactly Q(n), the number of partitions of n into distinct parts. In the forward-edge distribution, collection weights 2^r are nonzero and the attached polynomial depends only on S=sum of (length-1)/2. The possible nonempty S are exactly 1,...,floor((n-1)/2) (one odd cycle of length 2S+1 realizes each formal row); the corresponding polynomials have distinct orders 2S at t=1. The empty type has vanishing order zero. Thus the exact formal nullity is
```
Q(n)-1-floor((n-1)/2).
```
For odd n=3,5,7,9,11,13 this is 0,0,1,3,6,11, agreeing with S34. This differs from the multiplicity-only bank of S33 once two cycle lengths can be changed while preserving the same S and r. E.g. S=4,r=2 permits 3+7 or 5+5 at n>=10.

More finely, for fixed S and r the type count is the number p_r(S) of partitions of S into exactly r positive parts if 2S+r<=n, zero otherwise. Thus the trivariate multiplicity register has nullity sum_{S,r allowed}(p_r(S)-1). Typing all cycle weights y_(2j+1) restores formal injectivity, since every distinct type has a distinct monomial. The rank of any set of evaluations is the sum of the evaluation ranks of its separate S-blocks (the t=1 order separates them), and generic evaluations of cardinality max_S sum_r p_r(S) suffice and are necessary for formal recovery. For sufficiency, independent monomials admit a full-rank evaluation matrix at generic points, simultaneously for finitely many S; for necessity use the largest block. This is purely formal linear algebra, not evidence that all null directions arise as differences of actual tournaments.

Connection to the corpus tree-tile symmetry: full scalar counts can agree while the typed or equivariant profile does not. Distinct partition numbers govern *formal* hidden degrees of freedom, not the number of actual tournament collisions.
