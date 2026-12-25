# Path polynomial on a fixed tiling spine

Source [S80](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f). Define F_T(z)=Σ directed Hamilton orders π z^(asc(π)), with numerical ascents in the named vertex order 1,...,n. The endpoint coefficient [z^0]F is the descending-spine indicator; [z^(n−1)]F is the ascending indicator, not an evaluation at n−1. Under uniform labeled tournaments E F_T(z)=2^(1−n) E_n(z), where E_r is the Eulerian polynomial of all r-label orders.

Condition on the descending spine. The exact annealed polynomial is

2^(n−1) E[F_T(z)|spine]=Σ_(l_1+...+l_r=n, l_i>=1) E_r(z) prod_i b_(l_i)(z),

where b_1=1, b_l=1+(−z)^(l−1) for l>=2.

Proof: for each permutation, the conditional probability relative to 2^(1−n) is a product over neighboring consecutive-label pairs, with factor 2 for a descending bond, 0 for an ascending bond, 1 otherwise. Expand each bond factor as 1 plus its signed selected contribution. Chosen bonds are a disjoint collection of intervals of consecutive labels. Each interval of length l>=2 must be traversed monotonically, descending with contribution 1 or ascending with contribution (−z)^(l−1); singleton contribution is one. Between interval blocks, comparisons depend solely on the order of the disjoint intervals, giving E_r(z). Every subset of selected consecutive bonds is one composition of n, proving the formula. Equivalently the inner series in x is x(1+zx²)/((1−x)(1+zx)), and the coefficient can be extracted from Σ_r E_r(z) B(x,z)^r.

Replay: enumerated 409,112 permutations for n=2..9 and compared every coefficient. Scaled coefficient rows:
2: 2, 0
3: 4, 4, 0
4: 8, 21, 3, 0
5: 16, 86, 54, 2, 0
6: 32, 314, 473, 107, 2, 0
7: 64, 1074, 3105, 1900, 205, 2, 0
8: 128, 3526, 17466, 21595, 6635, 400, 2, 0
9: 256, 11266, 89308, 192686, 123578, 21786, 788, 2, 0

## Exact rare top coefficient

For n>=5 an order with n−2 ascents has precisely two increasing runs and one descent. No run can contain two successive integers, because their ascending arc is forbidden by the descending spine. Thus adjacent labels must belong to opposite runs, and the two runs are exactly the odd and even labels, in either order. The n−2 internal rising arcs in these two paths are identical and distinct nonspine arcs. Both descending seam arcs are distinct, are nonspine for n>=5, and are not internal arcs. Hence [z^(n−2)]F is zero unless all n−2 common rising arcs appear, an event of probability 2^(-(n−2)). Conditional on that event it is Bin(2,1/2). In particular its expected count is 2^(2−n) and its probability of being nonzero is 3·2^(-n). The top count is not a pair of independent path indicators; their entire internal bank is shared.

This is the same marked-interval logic as [Gauss's uniform-cut refinement](https://github.com/eliottcassidy2000/each-problem/commit/c7ad7e0a3a2049e26292966307cef006de570a83) but with signed Eulerian weights rather than independent support components. It gives a literal endpoint-dependent polynomial, not a generic real-rootedness or Lee–Yang theorem.
