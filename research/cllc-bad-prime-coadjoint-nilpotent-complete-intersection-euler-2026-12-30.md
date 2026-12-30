# A complete-intersection cut for the bad-characteristic coadjoint nilpotent cone of SL_n

The [PGL2 at 2 computation](https://github.com/TPColor/categorical-local-langlands-conjecture/commit/19824734e7e66fd38679cd0db910c93051446a8d) uses the fact that coadjoint classes in gl_2/kI are nilpotent precisely on the central trace hyperplane. In higher n this hyperplane is insufficient. Here is an explicit n-1 equation replacement, valid in all characteristics, including p|n. This addresses the support ideal, not the equivariant cup-survival problem or a proof of the full categorical statement.

Let k be algebraically closed of characteristic p>0, n=p^a m with p not dividing m, and q=p^a. (For good characteristic p∤n, q=1.) Write W=Mat_n(k)/kI, identified with sl_n^* by the trace pairing. Choose any k-linear scalar section of W, e.g. take the representative A with A_nn=0. Write

    det(TI-A) = T^n + c_1(A) T^(n-1) + ... + c_n(A).

Define Z by the following n-1 polynomial equations in the affine space W. Put s=-c_q/m (division by m is legitimate), and for j=1..n, j≠q impose

    c_j=0                         if q∤j,
    c_(l q)=binom(m,l)(-s)^l       if j=lq, l≠1.

Then Z(k) is precisely the nilpotent coadjoint cone, i.e. classes admitting a nilpotent representative. The ideal of these n-1 equations is independent of the scalar section and SL_n-stable. It is a complete-intersection ideal (not asserted radical or scheme-theoretically equal to every possible definition of the nilpotent cone).

Proof: these equations say exactly the characteristic polynomial is (T^q-s)^m. Algebraic closedness and Frobenius give a unique scalar lambda with lambda^q=s; hence the polynomial is (T-lambda)^n. By Cayley–Hamilton A-lambda I is nilpotent. Conversely a scalar translate of a nilpotent matrix has this polynomial. Necessity for the coadjoint nullcone follows from the scalar-shift-invariant conjugation-invariant characteristic polynomial of ad A, with eigenvalue differences: every invariant must specialize at zero on a class whose orbit closure contains zero. If the class has a nilpotent representative, a determinant-one diagonal cocharacter contracting its Jordan blocks (scale weights by a common factor to make integral and sum zero) contracts it to zero. Thus both notions agree on geometric points.

Polynomial ideals, not just points: in the quotient by the equation ideal the characteristic polynomial is exactly (T^q-s)^m. Under scalar shift A→A+t I this identity becomes (T^q-(s+t^q))^m in characteristic p. Therefore all new equations lie in the old ideal even over an arbitrary k-algebra; reversing the shift proves equality. Under conjugation characteristic coefficients are unchanged; a return to the chosen scalar section is a scalar shift by a regular function. Hence ideal stability is exact.

Dimension: the usual nilpotent matrices in Mat_n form an irreducible variety of dimension n²-n (the regular nilpotent orbit has centralizer dimension n and all other Jordan types lie in its closure). Projection to W is injective on geometric points, since two scalar-shifted nilpotents have the same single eigenvalue only for shift zero. Its image is the closed set Z just identified; by the fiber-dimension theorem its dimension remains n²-n, even if the map is inseparable. Thus Z has codimension n-1 in W of dimension n²-1. The polynomial ring on W is Cohen–Macaulay, so the n-1 generators form a regular sequence (homogeneous positive degrees, full height; the usual graded complete-intersection criterion). Consequently an ordinary finite Koszul complex resolves the indicated quotient. Its generator degree list is precisely {1,...,n} with q removed, since the equations are homogeneous in A. For q=n (n a p-power), the list is simply 1,...,n-1. For n=2,p=2 this is the single central trace cut of the source.

Examples:
- n=3,p=3: c1=c2=0, with c3 unconstrained.
- n=4,p=2: c1=c2=c3=0.
- n=6,p=2: q=2,m=3, c1=c3=c5=0, c4=c2² and c6=c2³.
- n=6,p=3: q=3,m=2, c1=c2=c4=c5=0, c6=c3²/4 (in characteristic 3, 4=1).
The ordinary Koszul resolution has ranks binom(n-1,j) in its j-th exterior layer; the full graded Hilbert series of the cut is product_{i≠q}(1-t^i)/(1-t)^(n²-1).

## Important obstruction left untouched

The chosen coefficient generators are not necessarily individually SL_n-invariant functions on the coadjoint quotient, despite their ideal being stable. The ordinary Koszul resolution does not automatically carry the required equivariant structure, and regular sequence alone does not prove that a marked cup survives its cone. The remaining task is to construct an equivariant resolution or compatible filtered cone and calculate the restricted cup detector. This is precisely why the dimension-two central hyperplane case cannot be transferred simply by replacing its one cut with n-1 anonymous cuts.

Three archive lenses: [Frobenius nilpotent quartic repairs](https://github.com/eliottcassidy2000/math/commit/20c2567bd2906b4f38cb34f7a2491c6509845ecc), [Witt-depth scalar Smith blindness](https://github.com/eliottcassidy2000/math/commit/581361675887485fbbf1b5c73ce63533b0ec6fe1), [Jordan/Ferrers gaps](https://github.com/eliottcassidy2000/math/commit/cc11087a8e8b7911764e71b74617a9195bd706e8). They motivate remembering the scalar shift and residue filtration before forgetting the labels. This is a rigorous algebraic support computation, not a resolution of the higher-rank CLLC.
