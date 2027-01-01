# Exactly one orientation bit reconstructs a central simple algebra from its quadratic and cubic trace forms

**Proved**, in a supplied characteristic-zero vector space over K with the promise that the forms are reduced traces of a central simple associative K-algebra A. This is a constructive recovery theorem, not a rational point algorithm for a general cubic surface. Inspired by [Weil's marked trace rank register](https://github.com/eliottcassidy2000/each-problem/commit/adc063700cd36233e30d9aaa8fe4fb3862b588e6) and Hardy's Jan 1 Jordan decoder (Slack 1798778785.725629).

Given Q(x)=Trd(x^2) and P(x)=Trd(x^3), polarize to obtain B(x,y)=Trd(xy) and C(x,y,z)=Trd((xy+yx)z)/2. Since B is nondegenerate, solving its linear system gives x∘y=(xy+yx)/2. Recover the unit e from the linear condition L_e=I, where L_x(y)=x∘y. Set V=ker B(e,-), the reduced trace zero space. Let n>=2 be the degree (n^2=dim A); n=1 is trivial.

## Exact algebra reconstruction by linear intertwining

Compute the space D spanned by all commutators [L_x,L_y] from the Jordan matrices on A. The elementary associative expansion gives
4[L_x,L_y](z)=[[x,y],z].
Hence D=ad(V) with exactly dim V=n^2-1. For the equality, extend scalars to an algebraic closure: commutators span sl_n, and the kernel of ad on V is zero since the only central trace-zero element is zero. Dimensions descend back to K. D is a Lie algebra under operator commutator and acts on V; its action on itself is the adjoint. Neither calculation needs an associative multiplication oracle.

Solve the linear equations for F:V→D:
F(D_0 x)=[D_0,F(x)] for every basis element D_0 of D and x of V.
This solution space has dimension one over K: A over the algebraic closure is M_n, and both sides are the adjoint module of the simple Lie algebra sl_n. Its irreducibility and Schur's lemma give dimension one there, and the rank of the defining linear system is unchanged by base extension. The actual map ad:V→D is a nonzero solution, so any computed nonzero F_0=a ad with a in K*. Choose x,y in the V-basis with [L_x,L_y] nonzero. The coefficient ratio
[F_0(x),F_0(y)] = c · 4[L_x,L_y]
is c=a^2, independently of the chosen nonzero matrix entry. Thus c is a nonzero square in K. Take either root r. Define F_+=F_0/r and F_-=-F_0/r. For arbitrary x,y put x_0=x-Trd(x)e/n. The only two possible associative product tables are
x *_± y = x∘y + F_±(x_0)(y)/2.
They are precisely the actual multiplication and its opposite. The promise ensures the roots exist; exact factoring of a quadratic over a supplied number field (or a supplied square root) suffices. All other operations are explicit finite linear algebra, and after recovering either multiplication one can use the peer's trace-box index and Morita compiler. In particular split/division and index do not require choosing between the two tables.

## Orientation is exactly one bit, not a further high-degree polynomial
For n>=2 choose x,y with F_+(x_0)y nonzero and choose a basis z with B(F_+(x_0)y,z) nonzero by nondegeneracy. The single scalar marked reading Trd([x,y]z) selects the correct sign. Only its distinction between the two known opposite nonzero numbers is required: one bit. This witness can be chosen after the quadratic/cubic decoding by finite basis search. On a fixed underlying vector space the two multiplication tables differ, and no collection of single-variable power traces can distinguish them since every power is unchanged by reversal. When the Brauer class has order >2 the two candidates need not even be isomorphic as K-algebras. The missing mark is ordered, not another symmetrized trace.

Independent exact replay of 20,514 matrix-unit triples at sizes 2..5 checked the identity 4[L_x,L_y]=ad_[x,y]. The proof is descent from characteristic-zero matrix algebras, not just that finite replay.

## Typed archive lenses
- [THM-450](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-450-doubling-family-trichotomy.md): opposite orientation in the Cayley-Dickson doubling ansatz; here the ambiguity is the entire associative product.
- [Quaternion Schur parity](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/scalar-quaternion-products-schur-parity-cancellation.md): A and A^op may be isomorphic in order two, unlike general odd-index descent.
- [Witt commutator precision](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/witt-clock-sharp-commutator-to-overlap-precision_20261215.md): the marked commuting register controls actual gluing; here the symmetrized register determines double commutators but not their single orientation. No Frobenius-compatible absolute shtuka construction follows.
