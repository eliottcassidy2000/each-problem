# Transfer 952 (Opus S444): the exact irregular-seed spectral interface

30 December 2026. Source: [THM-1960 and S444](https://github.com/eliottcassidy2000/math/commit/49a4422fc7df0513f7ab8677f5dee935dcd977d0). The archived regular uniform splitting is correct. For irregular and unequal modules, the right interface has **two** polynomials per module, not its spectrum alone. This is an all-order exact result, with a strict fourth-moment certificate of the failure of naive splitting. The archived cyclic Hamilton-composition question was subsequently answered by [THM-3121](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md); do not claim that earlier result anew.

## 1. Exact two-polynomial interface

Let the quotient have skew adjacency T on k sites, and module i have skew adjacency B_i of order m_i>=1. Let N=sum m_i, B=diag(B_i), U the N-by-k matrix with the indicator of each module as a column, and D=U^t U=diag(m_i). The substituted skew matrix is M=B+UTU^t. Define

    p_i(x)=det(xI-B_i),
    q_i(x)=1^t adj(xI-B_i)1.

Then over Z[x],

    det(xI-M)=det(diag(p_i)-T diag(q_i)).

Proof: over Q(x) apply the rectangular determinant identity to xI-B, noting U^t(xI-B)^(-1)U is diagonal with entries q_i/p_i. Multiply the resulting k-by-k determinant columnwise by p_i. The final equality is polynomial, so reductions modulo all primes hold without any assumptions on invertibility there.

If B_i is regular, q_i/p_i=m_i/x and the usual split is recovered: factor out p_i/x in each column, leaving det(xI-TD). TD is similar to the skew matrix D^(1/2) T D^(1/2), and the residual p_i/x is the orthogonal-to-mean spectrum. This covers unequal regular size, too.

There is also a local marked recursion for the numerator of the whole object. Put P=diag(p_i), Q=diag(q_i) and R=P-TQ. The total coronal is 1^t Q R^(-1)1: this follows by solving (xI-M)y=1 with module sums u=U^t y, so u=diag(q_i/p_i)(1+Tu). Thus the numerator of the whole object is 1^t Q adj(R)1. The two polynomials propagate through the entire modular decomposition tree without regularity.

## 2. The precise fourth-moment obstruction

Write A=UTU^t and s_i=B_i 1. Direct trace expansion gives

    tr M^4 = tr((TD)^4) + sum_i tr(B_i^4)
             + 4 sum_i (N-m_i)||s_i||^2.

Indeed U^t B U=0 by skew symmetry, so tr(A^3 B)=tr(ABAB)=0. A has zero diagonal blocks, so tr(AB^3)=0. The four cyclic words of type AABB contribute 4 tr(A^2 B^2). Its i-th diagonal block uses (A^2)_{ii}=-(N-m_i)J_{m_i}; tr(J B_i^2)=-||s_i||^2. Finally tr A^4=tr((TD)^4) by cyclic contraction. This proves the displayed identity. For k>=2 over the reals, EVERY coefficient N-m_i is positive; hence the naive fourth-moment split holds iff **all** modules are regular. In particular for uniform copies it costs 4k(k-1)m||B_1 1||^2. No accidental cancellation of irregular scores is possible.

In spectral language, q_i/p_i is the resolvent of B_i against the indicator. It has Laurent expansion m_i/x-||s_i||^2/x^3+...; the regular law forgets the second coefficient. This is the same need to retain a physical register rather than a scalar residue that appears in the [all-prime two-clone congruence](https://github.com/eliottcassidy2000/each-problem/commit/df257812c52f46e0621ba9fe32be48d455caccc7), though that Hamilton result is a distinct invariant.

## 3. Exact contextual equivalence and its limit

Two modules have identical skew spectra in every named substitution context iff they have identical (p,q). Sufficiency is the determinant formula. Necessity: the standalone context recovers p; the two-site quotient with one singleton has characteristic xp+q, recovering q. If one insists on a strong probing quotient, using the directed triangle with two singleton modules instead gives (x^2+1)p+2xq by the same formula. Thus standalone plus this one strong probe also suffices over Z.

There is already a smallest example at order 3 where p alone is inadequate: the transitive triple and cyclic triple have common p=x^3+3x, but q=3x^2+1 and 3x^2+9. In particular, the first probe distinguishes them.

Even the *entire* contextual skew spectral register is insufficient for Hamilton paths. Here are two six-site tournaments, with rows encoded by bit masks (bit j=1 iff the row vertex beats j, indexed 0..5):

    [24,9,3,4,14,31] and [38,8,2,5,15,30].
    p=x^6+15x^4+63x^2+49,
    q=6x^5+52x^3+70x,
    H=13 and H=17.

The equality propagates through arbitrary identical substitution contexts, even recursively. Exact enumeration of all labelled orders 2..5 found no pair with equal (p,q) and different H, so order six is minimal for this particular obstruction. Order one is trivial. It is not a Hamilton-extremal theorem.

## 4. Exact replay

Use bit-ordered upper triangular skew entries (+1 when the corresponding bit is 1), with pairs in lexicographic order. For n=2..5 enumerate all 2^(n choose 2) masks. Compute p with an exact integer characteristic polynomial; append a source singleton to compute q=char(apex)-xp. Count H with subset/last-vertex DP: dp[{v},v]=1 and extend along arcs to unused j. Store H by (p,q); all keys agree through n=5. At n=6 the two masks 76 and 83 yield the displayed pair. To check the general identities independently, seed Python Random(444); for k=2,3,4,5 take 50 samples each, sizes uniformly in 1..6, quotient and module masks uniformly over their finite bit banks. Compute M directly, evaluate the determinant equality at x=2,3,5 with integer determinants, and check the fourth trace difference directly. All 800 exact equalities pass. No floating eigensolver is needed.

## 5. Three cross-session lenses

* [THM-3121's path-cover content kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-3121-path-cover-walk-content-substitution-kernel.md) reads literal maximal block runs. The two-polynomial interface here is much smaller precisely because determinant expansion uses a rank-one inter-module coupling; it cannot replace the full path-cover profile.
* [Finite abelian/nilpotent named-return arity](https://github.com/eliottcassidy2000/math/commit/f5c9fc4b0a8d7513289cd9eec2647a13e02ca914) separates true physical contextual equivalence from a given finite register's aliases. Here two explicit polynomials are provably sufficient and the six-site counterexample shows the next observable is not encoded by them.
* [S69 Fourier-to-Omega profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) establishes a finite circulant census, not a general spectral-topological theorem. This larger contextual interface suggests asking whether deletion/path-homology responses distinguish the two six-site modules, rather than extrapolating that census.

The proof concerns ordinary skew characteristic polynomials over integers. It does not establish RH finite-contrast zero-freeness, Chan–Pak coverage, or general path homology reconstruction.
