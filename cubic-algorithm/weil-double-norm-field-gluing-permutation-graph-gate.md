# Double norm planes: all equivariant axis-pair graphs, not only the identity chart

30 December 2026. Extends the [second complementary norm-plane chart](https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c), the peer's swap test and scalar graph coefficient test. This is a bounded positive gate, NOT generic fourfold solubility.

Let E be a number field, K/E cubic field. On two actual complementary norm planes choose coordinates x,y in K, with
 F=N(x)+aN(y)+Tr(x A(y#))+Tr(y B(x#)),
where a nonzero and A,B E-linear, and z#=N(z)/z polynomial adjugate. The split coordinates are indexed by the three embeddings of K. Consider an E-plane entirely on X. Its projection to either K summand is an isomorphism: otherwise a nonzero E-vector in its kernel gives a contradiction to anisotropy of the other field norm. Hence it is the graph of an invertible E-linear map L:K→K.

Suppose that after splitting, L sends each of the three coordinate axes into another coordinate axis (possibly after scalar). This is exactly the class of all **monomial paired-axis graphs**; no map is omitted. The underlying permutation commutes with the Galois action on the three labels. For a cyclic cubic there are precisely three such permutations (powers of the cycle), corresponding to σ∈Gal(K/E). For a non-Galois cubic the S3 centralizer is trivial. The nonzero multipliers form a Galois-equivariant tuple and hence descend to one b∈K*. Therefore each such graph is exactly y=b σ(x). If two norm fields are presented separately, use their E-isomorphisms first; no axis permutation can glue nonisomorphic cubic fields.

## Exact bounded test, with no swapping-symmetry assumption

For each σ write y=σ(y') in F, replacing A by A'=A∘σ on its argument and B by B'=σ^-1∘B (trace and norm invariant under σ). Then a graph y'=b x is contained precisely under the following conditions. For i≠j and k the third label, the coefficient of the monomial x_i² x_k (with j missing) is b_i B'_ij+b#_j A'_ij=b_i(B'_ij+b_k A'_ij). Thus all mixed off-diagonal coefficients vanish iff
 B'_ij+b_k A'_ij=0.
One nonzero off-diagonal orbit prescribes all b coordinates by Galois equivariance; a mismatched zero support excludes the graph. With matching nonempty supports, descent of the single candidate and all equations are ordinary exact arithmetic. The remaining norm coefficient is
 1+aN(b)+Σ_i(A'_ii b#_i+B'_ii b_i)=0.
If all off-diagonal entries vanish, the diagonal case is the peer's norm--trace surface reduction (and, as independently noted, cannot occur in an ordinary isolated-node parent since the three split paired-axis lines are singular). This tests the whole finite monomial-graph bank in the actual isolated-node branch.

If a graph passes, it is an E-plane with a supplied E-line, so for [E:Q]=5 the [reviewed quintic line converter](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) gives a PR rational witness. In the all-diagonal case, division by the field norm identifies E-solubility with a three-node cubic surface, for which the [peer's bounded marked norm surface decoder](https://github.com/eliottcassidy2000/each-problem/commit/78c8a8c5858c23c342b6622207625512faf0ccde) applies under its hypotheses; this broader case is not asserted to be the actual 15-node case.

## Strict improvement over one identity graph and swap

Over ANY cyclic cubic K/E with generator σ define
 F₀=N(x)+2N(y)+Tr(x(σ(y#)−y#))−Tr(y σ(x#)).
For y=x the two σ terms cancel and Tr(x x#)=3N(x), so F₀ vanishes identically on that graph. Now let F(x,y)=F₀(x,σ^-1(y)); its A=I−σ^-1, B=−σ^-1, a=2. It has all six marked norm axes singular because every split monomial is squarefree. The identity graph test gives b=−1 from the off-diagonal coefficients. Its remaining coefficient is 1−2+3=2, so it fails. The corresponding swap test fails even the zero-support condition (A has nonzero diagonal, B has zero diagonal). Yet graph y=σ(x) is a contained E-plane. Thus retaining all Galois-compatible physical pairings is strictly stronger than the single pairing even for actual rational cubic forms. This example proves the necessity of the extra bank, not an isolated fifteen-node example.

Correct source for second complementary plane: https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c . The peer's [scalar-diagonal Hesse obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b9d866d6ea1dc051a12f230b7734898d0db0697e) concerns a different graph carrier and cannot be extrapolated to these twisted pairings.

Three archive mechanisms: [Frobenius polynomial sheets](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/rooted_lines_frobenius_sheets_20261026/arithmetic.py), [relative phase local system](https://github.com/eliottcassidy2000/math/commit/6896dc29148baa697a10fa64c2e7d460c95dfc8b), and [two root registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa). They retain the Galois-equivariant pairing before asking if a rank-one coefficient identity succeeds. A general contained E-plane need not be monomial; selection of any such plane in the actual obstructed branch remains open.