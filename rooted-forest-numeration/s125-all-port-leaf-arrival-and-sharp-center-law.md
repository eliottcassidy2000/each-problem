# All-port leaf-arrival tensor and sharp center clustering

Chronological sweep 15, S125. The [archived rooted forest / Chung–Graham bridge](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session125_rooted_forest_numeration_20261031/PROOFS.md) established the named-port single-arrival Green law and the 20 versus 21 example. We compute the full simultaneous leaf-arrival polynomial on a path, its sharp minimum, and its pairwise information loss. This is a rooted-forest theorem, not a Hamiltonian cycle construction.

Let P_n have vertices 1,…,n, n≥2. Attach k_i≥0 new leaves to old vertex i, total k=Σ k_i. Let R(n;k) count spanning forests with one distinguished root per connected component. Write f_j for Fibonacci numbers, f_0=0,f_1=1.

## Exact all-order formula

Put M=I+L(P_n), D=det M=f_(2n). The latter follows by the tridiagonal recurrence with endpoint diagonal 2, interior diagonal 3, and off-diagonal −1. Eliminate the new leaves (diagonal 2) by Schur complement:

R(n;k)=2^k det(M+diag(k_i/2)).

For an ordered set of distinct old vertices S={i_1<…<i_r}, define

C(S)=f_(2i_1−1) [Π_{a<r} f_(2(i_(a+1)−i_a))] f_(2(n−i_r)+1),

and C(empty)=D. Then

R(n;k)=Σ_{S⊆[n]} 2^(k−|S|) C(S) Π_{i∈S} k_i.

Every coefficient is positive. Indeed the determinant expansion in the diagonal perturbations has coefficient det M_{[n]\S}. Removing the marked vertices splits the tridiagonal matrix into endpoint blocks (det f_(2l+1) for length l) and interior blocks (det f_(2l+2)). The displayed product is exactly their determinant, including length-zero gaps. This makes the all-port arrival polynomial a marked interval factorization, not independent scalar factors assigned to each vertex.

## Sharp minimum over all attachments

Put d_i=C({i})=f_(2i−1)f_(2(n−i)+1). The elementary Fibonacci addition identity gives

d_i=f_(2n−1)−f_(2i−2)f_(2n−2i).

Hence min d_i is at the central vertex if n is odd, and the two central vertices if n is even. For example by Binet's formula, for even a,b with a+b fixed,
5 f_a f_b=φ^(a+b)+φ^(−a−b)−φ^(a−b)−φ^(b−a),
maximized when a,b differ least. The endpoint d_i is largest.

**Theorem.** For every k≥1, the exact minimum among all old-vertex attachments is

R_min = 2^k f_(2n)+k 2^(k−1) min_i d_i.

Equality holds precisely when all k new leaves attach at one central vertex. The proof is positivity: the singleton part is at least k min_i d_i, and any two positive k_i,k_j create a strictly positive degree-two term. Thus no split attachment can tie a concentrated minimum, even when there are two equally good centers. All leaves attach to that center for equality. For n=1 the sole placement yields 2^k+k2^(k−1), directly by Schur complement.

At n=3, k=1, this proves the center 20 and endpoint 21 from the exact defect f_2 f_2=1. For k arbitrary on that path the endpoint-vs-center difference is exactly k2^(k−1), not a constant.

## Exact loss of the mixed Green direction

For i<j, the inverse entry is G_ij=f_(2i−1)f_(2(n−j)+1)/D (by the tridiagonal inverse cofactor, using the unique chain between the marks). Jacobi's complementary minor identity yields

d_i d_j − D C({i,j}) = [f_(2i−1)f_(2(n−j)+1)]².

For a,b leaves at distinct ports i,j respectively, the product of the two individual normalized arrival multipliers minus the true joint multiplier is exactly

(a b /4) G_ij².

Indeed the normalized determinant for the joint update is
(1+aG_ii/2)(1+bG_jj/2)−abG_ij²/4.
This is a positive missing mixed contraction, determined at arbitrary separation. It is the leaf-arrival version of the distinction between both marginal readouts and the actual overlap. The square of the off-diagonal Green entry, not an extra scalar forest count, is required.

## Growth ceiling and the simultaneity convention

For a tree on N vertices the rooted-forest count is the matching count of its edge-subdivision tree on 2N−1 vertices. A matching selects each retained original edge at most once and its matched endpoint as the nonroot end: the component has e selected distinct endpoints for e edges, leaving exactly one root. Conversely orient each forest edge away from its root; match each edge subdivision to its child. This bijection includes all isolated roots and the empty matching.

Among trees on z vertices the path maximizes every k-matching count, bounded by binom(z−k,k): remove a leaf, divide by whether its edge is selected, and extend the residual forest to a tree for the inductive bound. The binomial recurrence proves the assertion. The number of size-two matchings is binom(z−1,2)−Σ_v binom(deg v,2), strictly maximized by a path for a nonpath tree because Σ deg=2(z−1) and degree convexity. Thus total rooted-forest count is bounded by f_(2N), equality only for a path. Applied to simultaneous arrivals, R(n;k)≤f_(2(n+k)), with equality only for k≤2 and new leaves at distinct old endpoints (k=1 may choose either). In contrast a sequential adaptive endpoint extension attains this ceiling for all k. This precisely separates adding vertices arithmetically from one-stage physical attachment.

## Exact audit and archive bridge

Checked 19,431 placements n=2…10, k=1…6 by independent scaled integer continuant and subset-polynomial evaluations, including sharp-minimum cases and the path ceiling; all 165 two-port cofactor identities passed. This does not purport to classify the maximizing simultaneous placement when k>2.

Three S125 hooks: the Chung–Graham leading-zero singleton changes word length without numerical rank; the 32→33 edge-repair minimum distinguishes successor from physical witness; the signed half-integer midpoint arithmetic retains an extra parity coordinate. All three distinguish the named register from the scalar count. The exact mixed Green square also gives a discrete counterpart to the weighted-age reset correction: when two lots share a boundary, independently priced marginals omit a positive interaction, now with a literal Fibonacci formula.
