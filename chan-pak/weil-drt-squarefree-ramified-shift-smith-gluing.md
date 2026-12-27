# Squarefree ramified shift: one cyclic extension in DRT adjacency Smith

Direct follow-up to [unramified shifted DRT adjacency Smith split](https://github.com/eliottcassidy2000/each-problem/commit/52e29e0eb732e6821cd7f9a056fd05fc1431844f). Let T be a doubly regular tournament of order n=4k−1=2m+1, adjacency A, and c integer c!=m. Let p be any odd prime with v_p(n)=1 and p | (2c+1). Set d=v_p(c−m)>=1. Then the p-primary part of the shifted adjacency cokernel is exactly
            (Z/p)^(m−1) ⊕ Z/p^(d+1).
This holds for every such DRT, not just Paley or prime order. In particular the scalar boundary line glues to exactly one of the m equal-valence internal factors rather than splitting off. Primes with v_p(n)>1 are not covered.

Proof. Let R=Z_(p), Λ=ker(1^T:R^n→R), and B=cI−A. The DRT identities A1=A^T1=m1 and A²+A+kI=kJ give
 B((2c+1)I−B)=T I−kJ,  T=c²+c+k=[(2c+1)²+n]/4.
Since v_p(n)=1 and p divides 2c+1, v_p(T)=1. On Λ, the quadratic identity has zero J term; the eigenvalues of A there are the two nonreal conjugate roots of x²+x+k, each with multiplicity m (real matrix, degree 2m). Consequently det(B|Λ)=T^m and its valuation is m. Mod p the restricted B has square zero. On the 2m-dimensional space Λ/pΛ, this implies rank<=m and nullity>=m. Determinant valuation m implies at most m nonunit Smith factors. Hence exactly m nonunits, all of valuation one:
                  coker(B|Λ)=(R/p)^m.

For the full residue space, B²=kJ and BJ=0 mod p, and k is a p-unit because 4k=n+1. On Λ the image rank is m. Pick any vector v with sum1. Then B²v=k1!=0, while B²Λ=0. Thus Bv cannot lie in BΛ, and full rank modp is exactly m+1, since Λ has codimension1. Full nullity is m.

Now the sum map R^n→R intertwines B and multiplication by c−m. The three maps on Λ,R^n,R are injective over R (c!=m and T!=0), so the snake sequence gives the extension
 0→(R/p)^m→coker B→R/(c−m)→0.
The split extension would have mod-p dimension m+1, contradicting the exact full nullity m. Choose a lift x of the quotient generator in coker B. After absorbing a unit in c−m, p^d x=y is a **nonzero** vector in (R/p)^m; if it were zero the extension would split. Choose a basis of the internal F_p-vector space with first vector y. Then x generates a cyclic group of order p^(d+1), and the other m−1 internal basis vectors split off as R/p. This is the asserted structure.

The example n=p=7, c=10 (m=3) gives d=1 and p-primary module (Z/7)^2⊕Z/49. Directly, total determinant valuation is m+d=4 but mod-p nullity is 3; the extra power is attached to one named extension line. The result does not assert that a canonical splitting into the other m−1 basis vectors exists without choices.

This exact local gluing illustrates why using the real two-eigenvalue factorization as if all primes were unramified loses integral data. It also gives a literal analogue of the recurrence suffix Smith result and the peer's trace-zero lattice: retain the quotient map and its extension class, not only its determinant. No global shtuka construction or DRT existence inference.
