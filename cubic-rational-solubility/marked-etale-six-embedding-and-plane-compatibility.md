# The six contracted points as a marked étale algebra: capacity versus compatibility

Take a smooth cubic surface and a set of six pairwise skew geometric lines preserved by the Galois group over a number field $K$. Use the [actual blow-down](https://github.com/eliottcassidy2000/each-problem/commit/4684d8e291344ddae591d2dfb2786207fa517e70) to the twisted plane of the degree-three algebra $A$, not merely the line permutation character. The six image points $p_i$ have no three collinear and lie on no conic. Denote their degree-six étale algebra by $E=\prod_j K_j$. The fields $K_j$ correspond to the actual orbits, not necessarily to distinct isomorphism types.

**Conclusion.** There is a concrete embedding $E\hookrightarrow M_2(A)$ retaining all six points. The [capacity test](https://github.com/eliottcassidy2000/each-problem/commit/e48c7d7641cb2e15441399f3d383a30ffdcd905b) is saturated automatically. The missing mark is a fixed copy of $M_2(K)$, or equivalently the requirement that both rows change by the **same** plane transformation. With this mark, simultaneous chart compatibility is a linear kernel followed by a degree-three unit test. This is a test of marked blow-down configurations, not arbitrary birational equivalence.

## 1. Place the geometric points in two copies

Over a common Galois splitting field represent the points by nonzero columns $v_i$. For $t\in E$ with geometric components $t_i$ form the six columns
$$w_i=(v_i,t_i v_i)^t\in L^3\oplus L^3,\qquad W=[w_1\ \cdots\ w_6],$$
where the notation means vertical concatenation. The determinant has degree three in $t$. It is not identically zero: the coefficient of any squarefree triple is, up to sign, the product of the two complementary three-point determinants. They are all nonzero. The change from a $K$-basis of $E$ to geometric components is invertible after base change, so a grid $\{0,1,2,3\}^6$ finds a choice over $K$.

Set $\iota(z)=W\,\mathrm{diag}(z_i)W^{-1}$. Galois acts on the $v_i$ by the plane cocycle, permutation and scalar rescaling. The permutation also acts on $t_i,z_i$, and column scalings cancel in conjugation. Thus $\iota$ takes values in $M_2(A)$ and does not depend on the vector representatives. For two configurations with identified point algebra, choose a common $t$ by the degree-six product test on $\{0,\ldots,6\}^6$.

Every field factor $K_j$ splits $A$, since its point is rational on the contracted plane over that factor. In capacity notation each weight is exactly $[K_j:K]$ and the weights sum to 6, forcing all multiplicities to be one. One copy of $A$ cannot house $E$ as a unital subalgebra: over the algebraic closure six nonzero pairwise orthogonal idempotents cannot act in dimension three. Two copies are minimal. Ordinary unit conjugacy inside $M_2(A)$ therefore forgets the positions.

## 2. Recover the positions without separating the six roots again

Keep the embedding in its actual two-by-two block coordinates. If $b_i,b_i^\vee$ are trace-dual bases of $E/K$, use
$$P=\sum_i\iota(b_i)\otimes b_i^\vee\in M_2(A)\otimes_K E.$$
Over a splitting field the separability tensor is the sum of paired coordinate idempotents. Thus the value of $P$ at mark $j$ is the rank-one projector onto $w_j$ along the other five columns. Write $P=(P_{ab})_{a,b=1,2}$. The right ideal
$$I=P_{11} A_E + P_{12} A_E,\qquad A_E=A\otimes_K E,$$
is precisely the universal point of the six: geometrically the concatenated top blocks have column span $L v_j$ at mark $j$. No lower block or division by $t_j$ is required for this recovery.

When $A$ splits, the [descended matrix units](https://github.com/eliottcassidy2000/each-problem/commit/625869071c60363172a5feba2e373229a5dee9b0) make $I$ a rank-one column line over each field factor of $E$. Select a nonzero column on each factor, giving $(x,y,z)\in E^3$. Evaluate the ten cubic monomials in these entries. The map $K^{10}\to E$ has rank six: for each geometric point two pair lines covering four other points and a line through the remaining point can avoid it. Hence the kernel is four-dimensional and gives the anticanonical cubics, up to an output projectivity. This does not recover a preassigned ambient frame by magic: to keep that frame one must retain or compare its output basis.

Once $\iota$ is supplied these are field and linear operations in the descended data. Matrix units **alone** are insufficient. This replaces repeated point-field reconstruction, not the initial extraction of the geometric embedding. At fixed dimensions all these operations have polynomial multiplicative height in the input data. They do not lower the degree of the complete inverse blow-down system: it is the system of cubics through the six points, with no common component.

## 3. Exact compatibility test

First identify the plane algebras by a prescribed isomorphism, or find one using the [algebra comparison](https://github.com/eliottcassidy2000/each-problem/commit/e48c7d7641cb2e15441399f3d383a30ffdcd905b) if allowed. Fix the desired identification of the two étale algebras. For common $t$ the exact test for a projectivity respecting all marked points is
$$
 \mathrm{diag}(B,B)\iota(z)=\iota'(z)\mathrm{diag}(B,B)
 \quad(z\text{ in one basis of }E),\qquad B\in A^\times .
$$
Indeed over the splitting field the equation means exactly that every $w_i$ is taken to its corresponding line. The common $t$ makes this equivalent to the original condition on $v_i$. The centralizer of the specified $M_2(K)$ is precisely the repeated block algebra, so this is unit conjugacy **fixing the copy pointwise**. For different auxiliary choices of $t$, bypass this convention and impose $B I\subset I'$ directly over $E$ instead. Invertibility turns inclusion into equality. Additional named linear intertwining constraints can be added to the same kernel.

These are linear equations in nine ground-field variables. Test the reduced norm on the solution subspace by the grid $\{0,1,2,3\}$ per basis coefficient, since the norm is cubic. In fact, absent extra markings, once an invertible solution exists the entire kernel is one-dimensional: a linear map preserving each of four lines forming a projective frame is scalar, including when singular. Compose with the inverse of the successful solution to apply this observation. A compatible projectivity lifts to an isomorphism of the two marked blow-ups, and conversely any isomorphism respecting the named exceptional curves descends to such a projectivity.

**Failure of capacity alone.** In the split plane take the ordered frame $e_1,e_2,e_3,(1,1,1)$ and fifth point $(1,2,3)$. Use sixth point $(1,3,2)$ or $(1,3,4)$. All triples in both lists are independent. The conic tests on the final three points, using columns $xy,xz,yz$ after imposing the axes, have determinants 7 and 5 respectively. Thus both lists are valid cubic-surface charts, and the ambient algebra and the labeled capacity data are identical. Any projectivity fixing the first four points is identity, so these sixth marks are incompatible.

The test distinguishes a compatible **geometric** transport from unconstrained algebra conjugacy. It does not assert a skew six exists on every surface over its ground field or supply an arbitrary cubic witness.
