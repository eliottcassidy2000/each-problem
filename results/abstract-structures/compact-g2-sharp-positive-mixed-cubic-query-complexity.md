# One positive mixed cubic per dimension, plus exactly one

[Original-label queries](https://github.com/eliottcassidy2000/each-problem/commit/4f77b394db27814309d8dffe97373727ce175f0f) cost 8, 10, 11 at real imaginary-octonion span ranks 5, 6, 7. Here a query is instead the single decomposable evaluation
$$
 \phi\left(\sum a_i v_i,\sum b_i v_i,\sum c_i v_i\right),
 \qquad a_i,b_i,c_i \in \mathbb Z_{>0}.
$$
Gram is still given, and queries are adaptive and exact. The sharp worst-case counts are now **7, 8, 8**. The upper bound uses positive integers on *every* label and only the last query needs to depend on the earlier cubic answers. The lower bound even permits arbitrary smooth scalar invariant queries chosen adaptively. No conditioning or bit-complexity claim. Compare [the exterior-oracle distinction](https://github.com/eliottcassidy2000/math/commit/b0bd5d49c0efd99444f3019ae8f347d422ff5ff3).

## Geometry at fixed Gram

Fix rank $r\ge5$ and any realizable Gram matrix. Configurations are the isometric embeddings of its Euclidean rank-$r$ model into $\mathbb R^7$, a compact smooth Stiefel manifold without boundary of dimension $7r-r(r+1)/2$. The compact G₂ action is free: fixing the named span fixes an orthonormal pair, its cross product and the normalized component of a third vector outside the associative plane, so fixes a [basic triple](https://math.ucr.edu/home/baez/octonions/node14.html). The quotient is therefore a compact smooth manifold without boundary of dimension
$$
 d=7r-r(r+1)/2-14=6,7,7
$$
respectively. By the [Cayley and reflection proof](https://github.com/eliottcassidy2000/each-problem/commit/c3e4158db5756da666cd32644e60b166700cbf52) the table of all named cubic values separates these orbits. Equivalently its image $S$ is a compact semialgebraic set of dimension $d$: it is a polynomial image of the Stiefel manifold with every fiber of dimension 14. There is no need to choose an orientation of a full input frame.

## A uniform finite-fiber first stage

In the ambient affine space of cubic tables take the complex Zariski closure of $S$, then its projective closure $X$ with homogenizing coordinate $x_0$. Its dimension is $d$ by the semialgebraic dimension theorem (equivalently take the real Zariski closure and complexify). No component lies at infinity, so the dimension of $X\cap\{x_0=0\}$ is at most $d-1$.

For any nonzero complex alternating table $T$, the polynomial $T(a,b,c)$ is not identically zero: its coefficients include the original table entries. Hence a positive integer triple of coefficient lists can avoid vanishing on any prescribed finite set of nonzero tables, by taking their product and using that the positive integer grid is Zariski dense. Select a point from each irreducible component at infinity and choose a mixed query that misses all these points, in the sense that its linear evaluation on each table is nonzero. Intersect the set at infinity with that query's kernel. Each nonempty component drops dimension. Repeat: at most $d$ such queries $L_i$ have no common zero on $X$ at infinity.

For **any** answers $y_i$, the projective intersection with $L_i(x)=y_i x_0$ is now finite. A positive-dimensional projective component would meet the hyperplane at infinity. The true table belongs to the finite real candidate list. A final positive integer mixed query separates every pair by the same polynomial argument applied to the nonzero differences. This is a uniform all-input argument, not just a generic fiber argument. The first $d$ choices can be fixed from Gram alone. Alternatively, for fully adaptive existence one can skip projective geometry: at each stage choose a query nonconstant on every positive-dimensional connected real analytic stratum in a finite semialgebraic stratification of the remaining tables. Two points per stratum suffice to choose it. Every level set drops dimension there, so after $d$ steps only finitely many candidates remain.

## Why even adaptive queries cannot save the last read

Start on one connected component of the quotient. After each answer keep a compact connected smooth manifold without boundary on which the transcript is fixed. If the next query restricts to a constant, keep the manifold. Otherwise choose a regular value in the interior of its image by Sard's theorem and retain one component of the level set. This loses one dimension and creates no boundary. Query selection need not depend continuously on old answers: only the next function at the fixed transcript matters.

After $d-1$ reads the retained manifold has dimension at least one. It cannot inject continuously into the real line: its image would be a nondegenerate compact interval, whereas a connected closed positive-dimensional manifold is not such an interval (for example, removing an interior image point disconnects the interval but not the manifold). One last read cannot suffice. This proves the lower bound $d+1$.

At rank four two different orbits can have identical alternating tables, so mixing never repairs the lost orientation there. At ranks at most three the named decoder already gives the Gram-only or one-cubic answer. This result concerns vector orbits only, not recovery of group-valued inputs or automorphic occurrence.
