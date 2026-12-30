# A primitive-recursive cubic witness compiler on the Galois-stable singular-frame stratum

This is an unconditional low-dimensional branch complementary to the [Bernert/Kollár high-rank compiler](https://github.com/eliottcassidy2000/each-problem/commit/2e3a4167c58d0c3bb3a02db89869881b3db025fe), not the general cubic algorithm. Read actual [Astra Appendix D](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex#L1720-L1776): marked affine escape and ordinary finite geometric tests follow the supplied projective point. Here we produce the initial rational point (or certify a no) for a particular small-dimensional stratum without either the two Prym seeds or BSD.

## 1. A literal degree reciprocity 3 ↔ n−3

Let V be an n-dimensional rational vector space, 3<=n<=5. Let F be a homogeneous cubic and L≠0 a rational linear form. Suppose the geometric singular locus of F contains a Galois-stable set of n distinct independent projective points (a projective frame in the sense of a basis of lines, not n+1 points). The data may be supplied, or recognized in the case where the entire singular set is exactly n independent points.

**Theorem:** On this stratum, existence of a rational point F=0, L≠0 is primitive-recursively decidable, and a rational point in the affine chart can be produced by a primitive-recursive algorithm whenever one exists. The projective variant is also decidable. In the geometrically integral nonconical case n=5, every nonempty rational hyperplane complement in the cubic has a rational point, and we obtain a positive-witness algorithm independent of any BSD or analytic assumption. This does not cover general smooth cubic surfaces or smooth cubic threefolds.

The n singular lines define the commutative finite étale algebra
```
E = { M in End_Q(V) : M preserves each marked line over Qbar }.
```
It has dimension n, since over Qbar it is exactly the diagonal algebra. Choose v∈V(Q) with every geometric coordinate nonzero. A nonvanishing grid of side n+1 suffices for the product of the n coordinate linear forms (the product is defined up to scalar over Qbar). Equivalently test that φ:E→V, M↦Mv, has nonzero determinant. This is an isomorphism of rational vector spaces.

Under φ, the n singular points are the coordinate axes after splitting E. Singularity on axis i kills every coefficient of x_i³ and x_i² x_j, including its own cubic term. Therefore F∘φ is a squarefree homogeneous degree-three polynomial on the n split coordinates:
```
F(φ(x)) = Σ_(|J|=3) c_J ∏_(j∈J) x_j .
```
Define N(w)=det(m_w), the norm of multiplication by w in E, and adj(w)=adjugate(m_w)·1. Both are rational polynomials in coordinates, of degrees n and n−1. When N(w)≠0, adj(w)=N(w)w^-1. The polynomial identity
```
F(φ(adj(w))) = N(w)^2 G(w),
G(w) = Σ_(|J|=3) c_J ∏_(j∉J) w_j
```
holds over the splitting field: each selected slot occurs twice in the triple of adjugates and each omitted slot occurs three times. Hence G is defined over Q, by literal polynomial division, homogeneous of degree n−3. Coordinate inversion identifies the open norm torus of F with that of G; inversion twice restores the original projective point. For a cubic, the dimensions 3,4,5,6 give complementary degrees 0,1,2,3 respectively. The quadratic threshold is precisely **five**; at six the operation only produces another cubic, not a solution.

## 2. The zero-coordinate boundary is a finite étale bank

Do not assume the witness lies in the norm torus. Every rational x∈E has a unique support idempotent e: in the product of the field factors, e=1 exactly on those factors where x is nonzero. Enumerate the nonzero rational idempotents, at most 2^n−1. For each, E_e=eE with identity e and dimension k. The same squarefree restriction in its k coordinates applies, and now search only in its norm torus.

For k<3 the restriction is identically zero. For k>=3 take the complementary polynomial G_e of degree k−3 by
```
F(φ(adj_e(w))) = N_e(w)^2 G_e(w).
```
The affine mark is exactly the polynomial nonvanishing test
```
R_e(w)=N_e(w) L(φ(adj_e(w))) ≠0,
deg R_e <= 2k−1 <=9.
```
For projective existence omit the second factor. Thus every possible support is reduced to constant, linear or quadratic equations over Q with one actual marked nonvanishing test. Inversion in the corner algebra E_e, not in all of E, is essential for the boundary. A point in a successful corner gives a genuine nonzero rational homogeneous witness in the original cubic chart.

## 3. Fully bounded quadratic subroutine, including degenerate cases

For a constant zero equation or a linear equation, parametrize the entire vector space or its linear kernel and evaluate R on {0,...,9} in its rational basis. If R vanishes identically there, there is no point in that bank. For a nonzero constant equation reject.

For a quadratic G=q, use exact rational row operations to split the radical W and a nondegenerate complement U. Clear denominators in the symmetric matrix A of q|U. By [Cassels' least-zero theorem (1955)](https://www.cambridge.org/core/journals/mathematical-proceedings-of-the-cambridge-philosophical-society/article/abs/bounds-for-the-least-solutions-of-homogeneous-quadratic-equations/9C3C57BC5549819DF3DBF5F3BC42DCE8), an isotropic integral quadratic form in r>=2 variables has a nonzero integral isotropic vector of maximum coordinate at most (3 Σ_ij |A_ij|)^((r−1)/2); the larger integer exponent r is sufficient. Bounded enumeration finds such p or proves there is none. For r=1 the nondegenerate part is anisotropic; r=0 is the linear-space case. Thus:
- If the complement is anisotropic, the rational zeros are exactly W. Test R on a grid in W.
- If rank two is split, the complement has two rational isotropic lines. A second line comes from a y with B(p,y)≠0 by the formula below; test R on each line plus W.
- If rank >=3 and p is nonzero isotropic in U, the rational polynomial map
```
y,z ↦ q(y) p − 2B(p,y)y + z,   y∈U, z∈W,
```
lands in q=0 (B is the symmetric bilinear polarization). It covers the dense open where B(p,u)≠0: for q(u)=0 choose y proportional to u and recover a nonzero multiple of u, and choose the radical component accordingly. For any homogeneous R not identically zero on this geometrically integral quadric, R of this quadratic map is not the zero polynomial. Conversely if that composed polynomial is identically zero, R vanishes on the whole quadric, including the boundary. The degree is at most 18, so {0,...,18} in the rational parameters tests all possibilities and supplies a witness. This is an explicit PR avoidance compiler, not a qualitative density-only argument.

All operations are bounded rational arithmetic, and the only height-dependent search is the explicit Cassels box (dimension<=5). Thus the original affine PR decision and extraction is unconditional given the finite frame.

## 4. Stronger positive result on an integral noncone five-frame

Assume n=5 and the cubic is geometrically integral and nonconical. Its Cremona-dual G is a nonzero squarefree quadric in the five split coordinates. It is geometrically irreducible: if G factors into two non-coordinate linear factors, the localization by N leaves a factorization of F into nonunits, contradicting integrality. If one factor is a coordinate, every term of G contains that slot and every corresponding original triple omits that slot, so F is a cone. Thus G has rank>=3.

No coordinate axis is contained in rad(G): if axis i were radical, G would not involve x_i, and every complementary monomial of F would contain x_i, contradicting geometric integrality. The frame has odd total size five, hence at least one odd-degree Galois orbit of coordinate axes, of size 1,3 or 5. Over its residue field an axis is a nonzero isotropic vector for G and remains nonzero in its nondegenerate quotient, since it is not radical.

By odd-degree descent for quadratic forms, this quotient is isotropic over Q. For completeness, the elementary Springer argument: if a nondegenerate anisotropic q acquired an isotropic vector over an extension of least odd degree d>1, write that extension using an irreducible polynomial h of degree d and coordinates g_i(t) of degree<d, remove their common polynomial gcd (which is coprime to h). Then h divides the nonzero polynomial q(g_i). Its degree is even, because anisotropy forbids cancellation of its leading coefficient. The quotient by h has odd degree less than d; some irreducible factor of it has odd degree <d. Reducing the primitive coordinates modulo that factor gives a nonzero isotropic vector over a smaller odd extension, contradiction. Thus q already has an isotropic point. No ineffective odd-degree descent is hidden in the algorithm: the Cassels box finds an actual rational p.

The quadric is geometrically integral, the norm torus is a nonempty dense open (no coordinate hyperplane contains it), and Cremona inversion identifies it with an open of the original cubic. Since no hyperplane contains the geometrically integral cubic, the marked R is nonzero on this torus for every L≠0. The preceding grid finds a positive witness. In particular even a single **quintic orbit of five singularities with no rational singular point** causes no arithmetic seed obstruction on this stratum. This is independent of the general 14-variable analytic cutoff.

## 5. Recognizing the finite frame and bounding the actual rational coordinates

For the readily identifiable stratum where the geometric singular locus consists of exactly n independent distinct points, no frame oracle is necessary. The condition is an ACF sentence using the homogeneous gradient equations, projective chart normalization, n distinct points and a nonzero determinant, plus universality of that list. These are fixed-variable bounded-degree equations since n<=5. The rational endomorphism space E is the linear subspace cut out by the ACF predicate
```
∀p≠0 with grad F(p)=0,  every 2×2 minor of [p,Mp] is zero.
```
The predicate is linear in M on each specified p; its zero set over Qbar is stable under Galois and equals the n-dimensional diagonal subspace. Extract the unique row-reduced basis by algebraic elimination of the universal formula for a basis with fixed pivots (finite pivot choices). Each entry of the unique valid basis is rational by Galois invariance. Effective quantifier elimination over algebraically closed fields has explicit degree bounds from Gröbner/ideal-membership elimination; in this fixed dimension the result is a bounded coefficient algorithm. Alternatively isolate each unique entry by elimination to a singleton constructible subset of A¹ and use rational-root divisibility. This is the same finite RREF compiler used in [the projective Jacobian/Prym chart](https://github.com/eliottcassidy2000/each-problem/commit/5c5217a0df79cbb3e568f23bcba3ecbe13119130), now applied to a linear space with only 25 ambient coordinates, not a moduli variety search.

After obtaining E, use the basis of matrices and multiplication by composition. A primitive element with n distinct split evaluations is found by a grid of side binom(n,2)+1 (the product of pairwise distinctness linear forms). Its monic degree-n minimal polynomial factors into coprime irreducibles over Q. Rational polynomial factorization is PR by bounded integral factor enumeration (clear denominators into an integral generator; Mahler's bound controls all factor coefficient magnitudes). Each factor gives one rational primitive idempotent by Bezout, and all subsets of these factors give the corner bank. The v-grid in section 1 needs only the determinant of E→V, avoiding an auxiliary splitting-field choice; all subsequent norm, adjugate, complementary polynomial and marker arithmetic are literal rational coefficient operations. When a Galois-stable frame is supplied instead, the same E computation uses the supplied frame equations. We do not claim recognition of an arbitrary chosen finite frame inside a positive-dimensional singular scheme without additional data.

## 6. Exact non-split example and archive connections

Take E=Q[α]/(α⁵−2), a quintic field, and F(x)=e3(split coordinates of x), equivalently
```
6F(x) = Tr(x)^3 − 3Tr(x)Tr(x²)+2Tr(x³).
```
Its dual is e2. Its singular set is exactly the five axes: the five gradient equations force every coordinate to satisfy x_i²−e1 x_i+e2=0. If there are two distinct coordinate values r,s of multiplicities k,5−k, then (k−1)r+(4−k)s=0 and (k−1)r²+(4−k)s²=0. For k=2 or3 this forces r=s=0, impossible; k=1 or4 gives exactly one nonzero coordinate. If all equal, all gradient entries are six times their square. The five axes are Galois-transitive, hence none is rational. The dual quadric e2 is rank five; putting w=α gives Tr(w)=Tr(w²)=0, and adj(w)=α⁴ because N(α)=2. So e3(α⁴)=0 gives an explicit non-singular rational witness, also affine on the chart marked by the α⁴ coefficient. Replayed the norm–adjugate identity and F(adj)=N² e2 on 500 exact integer elements of this quintic algebra by literal multiplication matrices and determinants.

Three archive lenses: [Cayley-octahedral cubic quotient and ramification](https://github.com/eliottcassidy2000/each-problem/commit/14cfcf865a9372eef6587c15f986453197d7c6b1) motivates the special 4-site reciprocal chart; the five-frame is where a dual quadratic first appears. [Close-block isogeny distance](https://github.com/eliottcassidy2000/math/commit/fea29c621eb9ad6b58446446f1d2ee569b694d93) distinguishes actual integral structure from rank; the étale frame remembers its Galois permutation, not merely that n singular points exist. [Named complement-support overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) explain why the complement of a marked triple, rather than an unmarked triangle count, gives degree n−3. The peer's [explicit conjugate-secant grid](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3) escapes a supplied rational seed; our quintic frame obtains one without a rational singularity in the first place.

The general low-dimensional smooth/other-singular branches and higher-genus central arithmetic cap remain open. This is not a claim that all singular cubic threefolds have a stable basis of singular points, and it does not establish the sought unconditional arbitrary-arity PR algorithm or an IΣ₁ proof.
