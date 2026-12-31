# Division-free rank-r path-cover / odd-cycle theorem

Transfer 773, wrapped index5, kind-pasteur 2026-03-05 S6, [original THM-015 receipt](https://github.com/eliottcassidy2000/math/commit/98108d2631144e60ddf7dc8105ae07d9c6e07173). The archived swap polynomial established the ordinary OCF at n<=6 and asked for an all-order transfer. Ordinary odd-cycle Hamilton enumeration is a known identity; the new extension here is the weighted low-rank pair-sum signed path-cover version, with a completely division-free proof. No claim of new priority for ordinary OCF.

Let A be an n by n zero-diagonal matrix over an arbitrary commutative ring R, with entries the weights of directed arcs (both directions allowed). Let D be a diagonal matrix, and suppose the symmetric completed pair-sum matrix S=A+A^t+D has a named factorization S=UV^t with n by r matrices U,V. For a directed path P let w(P) be the product of its arc weights (singleton weight 1), f(P),l(P) its first and last vertices. For a directed cycle C define w(C) similarly. The path cover and cycle pack collections are unordered, vertex-disjoint, and cycles are up to cyclic rotation.

**Identity.**
 Sum over all path covers P={P_1,...,P_q} of the full vertex set, q<=r:
   (prod_i w(P_i)) det([S_(l(P_i),f(P_j))]_(i,j<=q))
 =
 Sum over all vertex-disjoint odd directed cycle packings C:
   2^(#C) (prod_(C_i in C) w(C_i)) (prod_(v not in union C) D_vv).
This is independent of the chosen factorization; changing the order of paths permutes both rows and columns and leaves the determinant unchanged. For an ordinary tournament S=J with D=I and r=1, the only full cover is one Hamilton path and its endpoint determinant is 1. This gives ordinary OCF in every order as a literal specialization. For r=2, the left has a two-path determinant correction; for higher r it retains exactly the endpoint pairing lost by scalar Hamilton counts. There is no extra mu factor at each cycle.

**Proof over every ring.** Work in R[x_1,...,x_n]/(x_1^2,...,x_n^2), X=diag(x_i). The inverse of I-AX exists as a finite geometric sum (AX nilpotent). The matrix determinant lemma, a polynomial block determinant identity, gives
 det(I_r+V^t X(I-AX)^(-1)U)
 = det(I-AX+UV^t X)/det(I-AX)
 = det(I+A^t X+DX)/det(I-AX)
 = prod_i(1+D_ii x_i) det(I+AX)/det(I-AX).
For the last equality factor I+DX on the right; X(I+DX)^(-1)=X. Also det(I+A^t X)=det(I+AX) by transposition and det(I+BC)=det(I+CB).

Now expand each determinant via permutation cycles. In the squarefree ring every product of intersecting cycle monomials vanishes, so det(I-AX)=prod_C(1-w(C)x_C), over all directed simple cycles of length >=2; likewise det(I+AX)=prod_C(1+(-1)^(|C|-1)w(C)x_C). Even cycle factors cancel, and an odd factor ratio equals 1+2w(C)x_C because x_C^2=0. Thus the full-set coefficient of the right side is precisely the stated odd-packing sum, all unused vertices carrying D_ii. No division by cycle length, logarithm, factorial, or characteristic-dependent operation is used; denominator matrices and scalar factors are units with constant term 1.

On the left, the finite inverse expands V^t X (I-AX)^(-1) U into a sum over all nonempty simple directed paths P of the rank-one matrix v_f(P) u_l(P)^t times w(P) x_P (here v_f and u_l are the appropriate row vectors transposed). For a fixed collection of mutually disjoint paths, the coefficient of the product of their scalar variables in det(I+sum a_i b_i^t t_i) is det([b_i^t a_j]); this is another polynomial determinant lemma applied to the matrix of a_i columns and b_i rows, followed by principal-minor expansion. In our case b_i^t a_j=S_(l(P_i),f(P_j)). More than r such vectors give a zero Gram determinant. Intersecting collections vanish in the squarefree ring. Taking the full-set coefficient proves the identity. This proof is direct and avoids extrapolating the finite swap verification.

**Exact finite controls.** 450 integer matrices, n=1..6 and r=1..3, random signed U=V entries in [-2,2] with S=UU^t, A_ij in [-3,3] for i<j and A_ji=S_ij-A_ij. Enumerated all unordered path covers with <=r blocks, all orderings within each block, and compared exact integer determinants of endpoint pairing matrices against independent weighted odd-cycle packing recursion. All agree. Replay algorithm: start with the least unused site, enumerate all nonempty subsets including it, and each ordering of the chosen subset as one path; recurse on complement, tracking endpoints and products. At completed cover evaluate the small determinant. Independently, on a remaining set choose least site v, either pay D_vv and delete v, or choose an odd subset containing v and all cyclic orders starting at v, paying twice their arc-product and deleting that subset. This is also a division-free evaluation over integers.

Three archive lenses: [overlap-corrected named cycle logarithms](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [wedge jet as named pair read](https://github.com/eliottcassidy2000/each-problem/commit/21204c250ab86d4e6933094f682b87436342b8a1). Long's and constantterm's coherent End-code discussion likewise distinguishes actual endpoint pairings from scalar trace; this is a finite combinatorial identity, not a proof of their geometric conjectures.

Next question: if the rank-r completed pair-sum is integral and its minors have controlled signs, can the signed path-cover correction certify a new positivity or realizability result? Ordinary tournament Hamilton-path count realizability (Chan-Pak) is not settled by this identity.
