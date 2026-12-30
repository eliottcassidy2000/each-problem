# Double norm-plane graph gate: exact finite diagonal test, stronger than plane-swap symmetry

30 December 2026. The [second disjoint physical norm plane](https://github.com/eliottcassidy2000/each-problem/commit/379c7bc1402586d0ec800c9d3ffdbd99b669ac1c) is obtained in the cyclic Singer 3+1+1+1 discriminant case. The [marked-field primitive-recursive point theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c) applies over a supplied quintic E under its local-solubility and ordinary-node hypotheses. The [quartic residual decoder](https://github.com/eliottcassidy2000/each-problem/commit/d8bbc2d32b7397940c8f181d35b71de524e8132c) turns an E-line into a rational point. We give an exact graph-plane test rather than assuming the norm planes can be swapped symmetrically.

## 1. Literal coefficient normal form

Let K/E be a cubic field identifying the two complementary coordinate norm planes, with E-vector coordinates x,y in K. In a common splitting field label embeddings by i=1,2,3, and let y#_j be the product of the two coordinates other than j; similarly x#. All six coordinate vertices are singular, so no monomial involving a square of an axis variable survives. Normalize one pure norm coefficient to 1:

    F=N(x)+a N(y)+sum_ij A_ij x_i y#_j+sum_ij B_ij y_i x#_j, a!=0.

The matrices A,B respect simultaneous Galois permutations; this formula follows by grouping the 20 squarefree monomials of degree three in six coordinates. In the cyclic case relabelings of K are the three E-automorphisms; one may test all of them.

## 2. Direct diagonal graph plane

For b in K*, substitute x_i=b_i y_i. The coefficient of N(y) is

    H(b)=N(b)+a+sum_i A_ii b_i+sum_i B_ii b#_i.

For i!=j put {i,j,k}={1,2,3}. The coefficient of y_i^2 y_k is precisely

    b_i (A_ij+B_ij b_k).

The monomials for the six ordered off-diagonal pairs are distinct. Hence the graph plane x=b y is contained in X iff

    H(b)=0,   A_ij+B_ij b_k=0 for every i!=j.

An unmatched off-diagonal support is fatal for this graph. If any off-diagonal entry is nonzero and the supports match, one equation determines b_k=-A_ij/B_ij. The transitive cubic Galois action determines every other b coordinate. Descend that vector into K and check all six equations and H; thus at most ONE candidate for each choice of field identification. This is fixed-format field linear arithmetic and polynomial equality. It is strictly less restrictive than requiring invariance of the entire cubic under a plane swap, because the pure and diagonal coefficients need only cancel in aggregate.

If ALL off-diagonal entries of A and B are zero, the situation is stronger. For every nonzero y in the field K, put b=x/y. Then

    F(x,y)=N(y) H(b).

Any nonzero E-point of X has y!=0 because y=0 would give N(x)=0, forcing x=0. It also has x!=0 because x=0 implies aN(y)=0. Therefore ANY supplied E-point gives b in K* and an entire E-linear graph plane on X. In this branch the marked-field point compiler, under its own hypotheses, automatically produces a quintic line, hence a bounded Q-point. No separate norm equation, symmetry, search for an Eckardt point, or tangent reflection is needed.

## 3. Exact plane-swap recognition

For comparison, the involution S_b(x,y)=(b y,b^{-1}x) satisfies F∘S_b=epsilon F for epsilon in {+1,-1} iff

    N(b)=epsilon a,   A_ij b_i b_j = a B_ij for every i,j.

Indeed the coefficient of N(y) becomes N(b), and the coefficient of y_i x#_j becomes A_ij b_i b_j/N(b). The reverse mixed bank follows from the same equalities and S_b^2=I. The support must match in both banks. With an off-diagonal entry the norm condition identifies b_k=epsilon A_ij/B_ij, so the two signs give at most two candidates; with diagonal-only nonzero support the relation b_i^2=a B_ii/A_ii determines b up to sign by a bounded quadratic-root test in K. If all mixed coefficients vanish, this criterion reduces to a norm equation (the preceding point-to-plane method also applies).

If the involution is antisymmetric (epsilon=-1), its +1 eigenspace x=b y lies on X; if symmetric, its −1 eigenspace x=−b y lies on X by cubic oddness. The direct graph-plane test above can succeed without either global swap identity. For example over a cyclic K, take any b=1, a=2, A_ij=-B_ij≠0 on an off-diagonal orbit and choose diagonal A_ii=-1,B_ii=0. Then H(1)=1+2−3=0, but neither plane-swap sign passes N(b)=±2; the uniquely determined candidate for each sign is ±1. This is a legitimate squarefree six-axis cubic; no transitive fifteen-node or smoothness claim is made for this example.

## Scope

A completely explicit positive converter follows for the same-field, diagonal-only double-plane branch whenever the marked E-point is available. In the nondiagonal branch the graph candidate can be tested without any unbounded search. The unresolved step is proving either the diagonal-only case or a successful nondiagonal coefficient identity for a given actual Singer/Petersen graph. The result does not assert that all double norm charts have such a graph. A general non-diagonal linear map or collective three-conic construction may still be required.

Archive lenses: [reflected sign-field norm layers](https://github.com/eliottcassidy2000/each-problem/commit/2b423e11da3f5bfccf3c4662f71bbd739a9163c3), [trace double annihilator](https://github.com/eliottcassidy2000/math/commit/4ecaa7217669f154afe5fbe0a62bb9db40327cad), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [complement incidence versus reroot](https://github.com/eliottcassidy2000/math/commit/35c5dbac883f6ea24a96500bf2b1f5abb51774b8).


## 4. Ordinary-node guard eliminates the diagonal-only shortcut in the actual six-node chart

At the split coordinate vertex x_i, the local quadratic term of a fully diagonal mixed bank contains N(x)/x_i, A_ii y#_i and the two terms B_jj y_j x#_j/x_i (j!=i). It contains no y_i variable at all. Thus the tangent direction y_i is in the kernel of the Hessian in the five projective affine coordinates, so the point is not an ordinary double point. The same holds on the opposite shore. Consequently the automatic point-to-plane branch, though valid on general supplied double norm cubics, is IMPOSSIBLE under all six ordinary-node hypotheses of the live 15-node problem. For that problem a nonzero off-diagonal orbit is guaranteed, and the exact diagonal graph test truly has only one candidate per field identification. This is why the weaker graph identity must be tested rather than treating the all-diagonal case as a solution of the ordinary-node branch.
