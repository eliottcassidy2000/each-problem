# Six-node section: a quadratic determinant compiler

Scope: the marked six internal nodes in the synchronized rank-five chart, provided they span a P^4 and their unique linear relation has all six coefficients nonzero. The section is a cubic threefold (possibly with extra singularities). The result below is about the section, not the whole fourfold. It yields a primitive-recursive decision and positive witness on the guarded determinant branch. 

Inputs: [equal-root synchronization](https://github.com/eliottcassidy2000/each-problem/commit/0f7f2f484d66f0da234346502b500cc3368c2e37), [actual smooth-contact example](https://github.com/eliottcassidy2000/each-problem/commit/0138a886aaf56ccefcf339bbb1704d9921754d52).

## 1. Six-node relation gives exactly five coefficients

Let k be the marked number field over which the six-node set and unordered 3+3 shores are defined. If necessary take a quadratic extension to order the shores, then a second quadratic extension to fix the combined permutation parity on their labels. These extensions are reversible for positive cubic witnesses by the usual quadratic secant construction. Over a finite normal node splitting field E, choose lifts of the six nodes whose unique relation is their sum zero. Galois permutes the lifts up to one common scalar (because the relation is unique and has full support). Hilbert 90 removes that scalar, using finite linear algebra over E. Thus the 5-dimensional quotient of six coordinates by the common translation direction is equivariantly the section's underlying vector space.

The pullback f(x1,x2,x3,y1,y2,y3) is squarefree: singularity at each coordinate point kills each monomial containing a repeated coordinate. It is invariant under adding the same scalar to all six coordinates. Translation invariance and cubic oddness imply complementary triple coefficients are negatives (evaluate at the two complementary indicator vectors). Hence

f=A(x1*x2*x3-y1*y2*y3)+sum_(i,j) M_ij (x_l*x_m*y_j-x_i*y_r*y_s),

where l,m omit i and r,s omit j. The coefficient of each pure-shore pair in the translation derivative says every row and column sum of M equals -A. Conversely these equations make the whole derivative zero, including every mixed pair. This is the exact five-dimensional coefficient space (four free entries in a matrix with fixed margins plus A).

If A=0 the entire plane spanned by either shore's three vertices is contained in the section and defined over the shore field. This immediately provides a positive witness over k after quadratic descent. This is a genuine arithmetic test, not a claim that A always vanishes.

## 2. Six permutation factors and one quadratic equation

For pi in S3 put P_pi=product_i(x_i-y_pi(i)). The signed sum of these six products is zero, as the determinant of [x_i-y_j] has rank at most two. For the expansion f=sum_pi sign(pi) q_pi P_pi, the coefficient M_ij is q_odd-q_even for the unique even/odd permutations meeting in cell ij. Any even and odd permutation meet in exactly one cell, so the kernel of this linear coefficient map is precisely the common constant vector. Its dimension is five and therefore it realizes every f above. Choose the unique gauge sum_pi q_pi=0. Because combined permutation parity is fixed, these q's are equivariantly permuted by Galois, not just individually fitted. In particular the two triples of q-values are defined as multisets over the parity field.

Seek determinant weights p_pi=q_pi+t. The identity of signed matching products means f is independent of t. Nonzero weights come from products of entries of a 3x3 coefficient matrix B exactly when

product_even(q_pi+t)=product_odd(q_pi+t).

The cubic terms cancel; the leading quadratic coefficient is A=sum_even q - sum_odd q. Thus on A!=0 this is an actual quadratic over the parity field. Test its at most two roots, allowing a further quadratic extension. On the guarded branch at least one root has all six weights nonzero.

To construct B explicitly, use the normalized matrix [[1,1,1],[1,a,b],[1,c,d]]. Its even products are ad,b,c and odd products bc,d,a for suitable fixed labeling. Set g=p_b*p_c/p_bc, a=p_a/g, b=p_b/g, c=p_c/g, d=p_d/g. The product condition ensures ad=p_ad/g. Then f=g det[B_ij(x_i-y_j)]. Any two nonzero-entry coefficient matrices realizing the same projective weights differ by row and column scaling: normalize the first row and column and use the displayed reconstruction. This proves uniqueness of the row/column scaling class for each chosen root, not uniqueness across the two roots.

## 3. Arithmetic descent and bounded decision of the section

Over the resulting field k' (a tower of at most three quadratic extensions), every Galois conjugate of the matrix pencil is related by row/column permutations and scalings, because its projective determinant weights are equivariantly fixed and the shores remain ordered. Choose a k'-rational point u with f(u)!=0 by a finite degree-three interpolation grid. Normalize the pencil by L(u)^(-1) on the right. For any conjugacy L^sigma(v)=R_sigma L(v) S_sigma the normalized pencil transforms by conjugation alone: L^sigma(v)L^sigma(u)^(-1)=R_sigma L(v)L(u)^(-1)R_sigma^(-1). The projective R_sigma satisfy the cocycle law because the nonzero coefficient matrix gauge transformations are unique up to common scalar, and the actions permute the labeled rows. Descend M3 by this cocycle to a degree-three central simple algebra D over k'. The normalized linear map belongs to D and f(v)/f(u) is its reduced norm. Multiplication table, trace form and invariant space are obtained by bounded field linear algebra.

First test the kernel of the resulting five-dimensional linear map. Any nonzero kernel vector is a point of the section. If injective, the section has a k'-point iff D splits: a degree-three nonsplit CSA is division, whereas in split M3 the matrices killing a fixed nonzero vector impose only three linear equations on the 5-dimensional pencil. A nonzero solution is a singular matrix. The effective CSA splitting/norm machinery and explicit primitive-residue obstruction of the already established determinant compiler apply. In the split case carry the point down each quadratic extension: the conjugate points are on a rational secant line; if not already rational, the residual cubic intersection is a rational point, or the whole line lies in the cubic. This tests the section over k as well. It does not justify descent of positive points through arbitrary prime-to-three field extensions.

If the quadratic's every root has at least one zero weight, this proof does not assert that a nonzero B exists; that degeneracy remains to be handled. If the six nodes fail the full-support relation guard, the chart is not covered. A negative section is not a negative ambient fourfold. In particular the remaining goal is either to guarantee a split CSA for some descended section, or to exploit a nonsplit section's geometry to produce an ambient point.

## 4. A useful full nine-cell orbit shortcut

If the Galois group over the parity/shore field acts transitively on the nine cells, and A!=0, no mixed coefficient M_ij can vanish: transitivity would force all of them to vanish, contradicting the row sum -A. If a quadratic root t had a zero even weight, the product equation would force a zero odd weight as well; these permutations meet in one cell, where M_ij=0. Thus both quadratic roots automatically pass the nonzero weight guard in the full nine-cell orbit case. This is exactly the independent ternary-shore regime, not a genericity assumption.

The section compiler is consequently complete in that marked full-orbit case. It is not yet a compiler for an arbitrary rational cubic fourfold or a formal proof in IΣ1.
