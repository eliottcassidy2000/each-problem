# A polynomial seed from skew sixes, with height uniform in an open condition

Let $X:F=0$ be a smooth cubic surface over $\mathbb Q$ in $\mathbb P^3$, with integral coefficients of absolute value at most $M$. Let $G$ be a homogeneous form of degree $D\ge1$ not identically zero on $X$. Height means maximum absolute coordinate of a primitive integral representative.

**Result.** Suppose a set of six pairwise skew geometric lines on $X$ is stable as a set over a tower of quadratic subextensions of the 27-line splitting field. There is a primitive-recursive decision procedure for $X(\mathbb Q)\ne\varnothing$. In the affirmative case it produces $x\in X(\mathbb Q)$ with $G(x)\ne0$ and
$$
 H(x)\le C(1+M)^A(D+1)^6.
$$
If the six are stable as a set over $\mathbb Q$, replace 6 by **2**. The absolute $A,C$ are effectively bounded but not optimized or evaluated here. The bound does not involve the coefficients of the guard. We assume a computable guard (for example rational coefficients) for extraction. No starting rational point or bound on one is an input.

The [quadratic tower argument](https://github.com/eliottcassidy2000/each-problem/commit/8cff5a758cd517699bc4f8822bcf6b35fa790e87) already establishes PR decision and uses an S-unit computation. The change here is a short trace-coordinate search with polynomial **height** in the surface coefficients, and a separate uniform price for avoiding a divisor. It does not use the [finite subgroup census that shortens the tower](https://github.com/eliottcassidy2000/each-problem/commit/8c13344f91ae0b07a61ffbc15da9810598b79f0e).

## 1. Reading the plane

Write $L$ for the line splitting field and $K$ for a tower endpoint fixing a six. These fields have absolutely bounded degree. Use the classical [six-point blow-up description, §2](https://arxiv.org/pdf/math/0606098#page=3). In a chosen order let $E_i$ be the exceptional curves, $L_{ij}$ the transforms of the pair lines and $Q_j$ those of the conics omitting point $j$. The plane form $T_{ij}$ cuts out $E_i+L_{ij}+Q_j$ for $i\ne j$. Over $L$ a concrete blow-down on a dense open is
$$[1:T_{31}/T_{21}:T_{32}/T_{12}].$$
Indeed the last two divisors are precisely the divisors of the ratios of the plane lines $13/12$ and $23/12$. The three sides of the noncollinear triangle are independent linear coordinates. The displayed fractions need not be defined on the exceptional curves: it is the blow-down morphism, not this particular formula, that extends there.

For $\sigma\in\operatorname{Gal}(L/K)$ the chart $f$ and its conjugate contract the same six, hence differ by a projectivity $C_\sigma$ with $f=C_\sigma\sigma(f)$. These are computable by linear cross multiplication modulo $F$. The matrices are unique up to scalar by dominance. Likewise the inverse is given by four cubics through the six plane points (the anticanonical system). One can recover them linearly from $g(f(x))\sim x$ modulo $F$, after clearing denominators. They have no common factor, so the degree-three tuple is unique up to scalar. Form the nine-dimensional $K$-algebra
$$
 A=\{Z\in M_3(L):C_\sigma\sigma(Z)C_\sigma^{-1}=Z\ \text{for all }\sigma\}.
$$
This is an ordinary linear descent, since the scalar ambiguity cancels. In particular $A\otimes_K L=M_3(L)$. The blow-down descends to a morphism over $K$ to the twisted plane. Any $\mathbb Q$-point of $X$ thus gives a $K$-point of that plane, even on the exceptional locus. Equivalently $A$ splits: an invariant projective line in the vector space gives the descended right ideal of matrices with image in it, of dimension three over $K$, and the faithful right action identifies the opposite algebra with its full endomorphisms.

## 2. A bounded trace box for the plane

The short primal/dual vector idea is classical, compare [Ivanyos–Rónyai–Schicho, §2](https://arxiv.org/pdf/1106.6191#page=4). Here neither a maximal order nor a real splitting map needs to be computed. We look in the trace dual of an arbitrary order and use the regular representation to measure the box.

Let $d=[K:\mathbb Q]$, $r=3d$. Take a rational basis starting with 1 and scale all other vectors by a common multiple of the denominators of the multiplication table, giving a unital order with basis $e_1,\ldots,e_{9d}$. Give its real span the Euclidean norm in those coordinates. Let $B_i$ be the matrix of left multiplication by $e_i$. Write
$$\tau(Z)=\operatorname{Tr}_{K/\mathbb Q}(\operatorname{tr}_{3}Z).$$
This trace pairing is nondegenerate, by extension to the matrix factors over an algebraic closure.

**Test:** enumerate the integer coordinates
$$|t_i|\le r\lceil\|B_i\|_F\rceil,\qquad \tau(e_i Z)=t_i.$$
Recover $Z$ by one fixed invertible rational linear system. Accept at a matrix of rank one over $L$.

**Completeness.** If split, a minimal left ideal $W\subset A$ is a $K$-space of dimension three and left multiplication identifies $A$ with $\operatorname{End}_K(W)$. Give $W_{\mathbb R}$ the restricted Euclidean metric. Its intersection lattice $\Lambda=W\cap\sum_i\mathbb Z e_i$ has rank $r$ and is stable under all $e_i$. This ideal is used for the existence proof only.

Minkowski on $\Lambda$ and its dual gives nonzero $v\in\Lambda$ and $w\in\Lambda^*$ with $\|v\|\|w\|\le r$: apply the cube bound in orthonormal coordinates to the two reciprocal covolumes. The rational functional $w$ equals $\operatorname{Tr}_{K/\mathbb Q}\circ\lambda$ for a unique $K$-linear functional on $W$, by nondegeneracy of the field trace. The endomorphism $v\lambda$ gives a rank-one element $Z$ with
$$\tau(e_iZ)=w(e_i v)\in\mathbb Z,\qquad |w(e_i v)|\le r\|B_i\|_F.$$
The last inequality uses the ambient left multiplication restricted to the unknown ideal. There is no lattice shape or field-unit factor in the box.

**Soundness and coordinates.** A rank-one solution gives a stable image line and the plane splits. More explicitly choose a nonzero column $v$ of $Z$ over $L$. Then $C_\sigma\sigma(v)=a_\sigma v$ with a common scalar for that vector. Choose three of the $e_i v$ independent over $L$, possible since the $e_i$ span the full matrix ring over $L$. Each transforms with the same scalar. Their column matrix $U$ sends the ordinary plane to the twisted one. Hence the inverse chart $g(U s)$ descends projectively to $K$. Normalizing one nonzero coefficient makes the whole tuple $K$-rational, by uniqueness of the coprime cubic tuple. This constructs the parametrization and not just a Boolean answer.

## 3. Why the costs before the guard are polynomial heights

Here is a way of keeping the effectivity convention precise. Use absolute multiplicative heights for algebraic scalars. In bounded degree, sums, products and reciprocals of boundedly many scalars of height $(1+M)^{O(1)}$ have that same form of bound; rational linear systems of bounded size use minors. The exponent in each step can be obtained using $H(x+y)\le2H(x)H(y)$ and $H(xy)\le H(x)H(y)$.

* The six affine graph charts on the Grassmannian give four coefficient equations of degrees at most three in four coordinates. Their zero sets are finite by smoothness and the 27-line theorem. Fixed-format elimination gives univariate equations of bounded degree and coefficient height $(1+M)^{O(1)}$. For an elementary justification of uniformity, compute the elimination bases over the function fields of the irreducible components of the smooth coefficient locus, clear denominators in the basis identities and leading coefficients, and recurse on the proper closed complements. Noetherian induction gives a finite list of rational recipes, effectively by polynomial arithmetic, and hence the stated height bound. Empty charts are allowed. Root height bounds apply to each nonzero eliminant.
* The field degree is at most $27!$. A primitive element can be chosen from bounded integer combinations of line coordinates by avoiding the finitely many hyperplanes of coincident conjugates. Changes to power-basis coordinates use a Vandermonde system in the embeddings. Fixed field bases, projectivities, the trace box, and inverse cubics use bounded-size systems and products. Clearing a bounded number of denominators preserves polynomial height. PR implementations may even enumerate the bounded defining polynomials and coordinates and check the identities; no claim of polynomial bit complexity is needed.
* At each quadratic step $K'/K_0$ in reverse order, take the parametrization over $K'$ and evaluate at parameters $a+\theta b$ and the conjugate chart at $a-\theta b$, with $\theta$ a nonzero trace-zero element of $K'/K_0$. For points $P,Q$ so obtained take
$$
 (\partial_P F(Q)\,P-\partial_Q F(P)\,Q)/\theta.
$$
Here $\partial_P$ is directional differentiation. The expression is fixed by conjugation, and is the third point by expansion of the binary cubic. Over the algebraic closure the two parameter tuples are independent. The third-point map is dominant, since a general line through a general surface point cuts out two other distinct points. Thus this gives a dominant parametrization over the lower field. All degrees and coefficient heights remain bounded and polynomial respectively, since the number of steps is absolutely bounded. Choose $\theta$ by subtracting a conjugate from a basis vector.

In particular splitting at the top is sufficient, not just necessary, for rational solubility at the bottom. On success we now have a dominant rational chart over $\mathbb Q$ of absolute bounded degree and coefficient height polynomial in $1+M$.

## 4. Avoiding the guard

### A six already over the ground field

We have four homogeneous cubics in three parameters. For a nonzero form of degree $h$ in three variables there is a nonvanishing integral vector of sup norm at most $4R^2$ with $R=\lceil(8(h+1))^{1/3}\rceil$. Indeed more than $h$ projective lines have distinct primitive positive normals in $[1,R]^3$: delete at most $R^3\sum_{j\ge2}j^{-3}$ triples. Pick a line not dividing the form. Its plane lattice has determinant the length of the primitive normal (extend a kernel basis by a vector pairing to one). A Gauss-reduced basis $u,v$ has $\|u\|\|v\|\le 2R$ by the angle bound. Use positive coprime coefficients bounded respectively by $\lfloor2R^2/\|u\|\rfloor,\lfloor2R^2/\|v\|\rfloor$. The box has at least $R^3/2$ pairs before coprimality, and more than a quarter survive since $\sum_{j\ge2}j^{-2}<3/4$. Their projective points are distinct. More than $h$ remain and at most $h$ are zeros. Apply this to $G$ composed with the cubics, $h=3D$. Evaluation costs the cube of the parameter height, hence $(D+1)^2$.

### General tower: replace its high degree before charging the guard

First obtain two distinct rational points $P_1,P_2$ off all 27 lines, of height polynomial in $1+M$. This uses only a constant grid in the preceding dominant chart: avoid one plane through each geometric line and, for the second point, a plane through the first point. Their product does not vanish identically on the surface. The grid lemma works over the splitting field as well.

Each tangent section is a geometrically integral singular plane cubic: reducibility would give a line through the singular point, since a line missing that point would leave a conic singular there. The multiplicity is two, since a plane cubic of multiplicity three splits geometrically. The tangent planes are distinct, since an integral plane cubic cannot have two singular points. A pencil of lines through each singular point parametrizes its section by four binary cubics. Explicitly take a direction $V$ linear in two variables in a complement to $P_i$ in its tangent plane, and use $F(V)P_i-\partial_{P_i}F(V)V$. All coefficients have polynomial height.

The third-point map from these two curves dominates $X$. For general smooth $x,y$ on the respective curves the chord is transverse at both ends: the other curve spans its own plane, which cannot equal the tangent plane at a general point of the first curve, and conversely. The two curve tangents are skew: fix $x$ outside the second plane. Its tangent meets that plane at one point, which a general tangent of the second curve misses (projection from that point is nonconstant and separable). Hence the endpoint tangent directions are independent modulo the chord. Differentiating the residual point, a linear combination of $x,y$ with both coefficients nonzero, gives rank two modulo the chord, proving dominance.

The third-point formula has bidegree $(2,2)$ in the endpoint vectors, hence $(6,6)$ in the two binary parameters. The pulled-back guard has bidegree $(6D,6D)$ and is nonzero. In each pencil take more than $6D$ distinct rational directions with positive coordinates at most $\lceil 2\sqrt{6D+1}\rceil$ by the same coprime-box estimate. Two applications of the univariate root bound give a successful pair. Evaluation costs $(\sqrt{D+1})^{12}$, proving the claimed exponent 6. In particular, the price does not compound with the tower length. This last two-pencil argument works whenever two such small rational points are available.

## 5. Example not detected by a coprime individual line orbit

Blow up the six points $[1:t:t^3]$ for roots of $t^6+2t^5+t+1$. The polynomial is irreducible mod 2 and has factor degrees $1,5$ mod 5. For a short replay, trial division by every monic polynomial of degrees 1–3 mod 2 gives no divisor; in degrees 1–2 mod 5 the only divisor is $t-1$, of multiplicity one. Thus the transitive group contains a 5-cycle and is doubly transitive. No three points are collinear: a line hits at most three of these points, so one collinear triple would give a unique such triple through every pair, impossible since five partners of a point cannot be paired. A conic would yield a nonzero polynomial supported on powers $0,1,2,3,4,6$ vanishing at all six roots, impossible by the degree-five coefficient of the sextic. The anticanonical surface is therefore smooth and has line orbits $6,6,15$. All are divisible by three, but the six exceptional curves form a stable set. The [coprime individual orbit test](https://github.com/eliottcassidy2000/each-problem/commit/bde40be3d4115692c019d2841223136eb360b0cc) alone would miss it.

This is a quantitative result for a recognizable geometric sector, not a uniform witness-height theorem for arbitrary smooth cubic surfaces.
