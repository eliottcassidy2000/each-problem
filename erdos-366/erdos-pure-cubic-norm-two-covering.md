# The fixed-h pure-cubic chart is a marked 2-covering of a Mordell curve

Continuation of [finite-denominator pure-cubic principalization](https://github.com/eliottcassidy2000/each-problem/commit/ca640c589994bc026bd3fed944aa2e48898bcdec). In the noncube predecessor row let a=yz^2>1 be cubefree, A=xyz, alpha=cuberoot(a), K=Q(alpha) and beta=A alpha-1. Earlier principalization replaces powerful N-1 by beta=g^2 h^3 with integral g, D h integral for an x-independent integer D, and finite local guards. We now describe the exact geometry of the two coefficient constraints for FIXED nonzero h in K. This is not a proof of #366.

## 1. A simultaneous cover, not an ordinary conic

Set w=g h^2. Then beta=g^2 h^3 iff
    w^2=h(A alpha-1).
The converse is g=w/h^2, subject to its integral-basis guard. Write w=w0+w1 alpha+w2 alpha^2. Matching constant and alpha^2 coefficients after division by h gives two quadrics in w0,w1,w2 (homogenize with a fourth coordinate); the remaining alpha coefficient recovers A. In the projective closure over an algebraic closure the cover of the A-line is equivalently
    w_i^2=h_i(A alpha_i-1), i=0,1,2,
where alpha_i are the three distinct conjugates and h_i nonzero. Each of the three linear functions has a distinct simple zero. Their square classes in the rational function field are independent (valuation at its named zero), so the connected cover has degree 8 and group (Z/2)^3. The three finite zeros each have inertia 2; infinity has inertia 2, simultaneously negating all three square roots. Riemann–Hurwitz gives
    2g-2 = 8(-2)+4(4)=0.
Thus the smooth complete model C_h has genus one. It is not in general a rational conic or two separate rational conics.

Take W=Norm(w)=w0' w1' w2' in embedding coordinates. Then
    W^2=Norm(h)(a A^3-1).
The even sign subgroup of order 4 fixes W, and its intersection with every inertia is trivial (each inertia flips an odd number of signs). Hence the norm morphism from C_h to the smooth j=0 elliptic curve
    E_h: W^2=Norm(h)(a A^3-1)
is an unramified degree-four cover with geometric deck group (Z/2)^2. Over the algebraic closure choose origins above infinity; the separable map is an isogeny with kernel the full 2-torsion of the source, hence factors as multiplication by 2 followed by an isomorphism. This is a 2-covering, possibly with no rational point on the source. No arithmetic surjectivity is claimed. It is defined over Q by the norm and coefficient maps.

## 2. Integral markers and the correct Mordell coordinate
Put H=D h in O_K. Since g is integral, M=N-1=Norm(g)^2 Norm(H)^3/D^9. Let B=D Norm(H)>0. Then
    B M = (Norm(g) Norm(H)^2 / D^4)^2.
The left side is an integer, so its rational square root is integral. Write B=d k^2 with d positive squarefree, then d M=Y^2 for an integer Y (the rational square root is again integral). Multiplying by (ad)^2 gives the integral Mordell model
    Z^2=X^3-a^2 d^3,  X=ad A, Z=ad Y.
The divisibility of X by ad yz and original weighted height are essential, and a Mordell point is not by itself a point on the marked 2-covering. The 3 and D prime guards also survive. For perspective, d is exactly the parity kernel of M, so if M is powerful then d^3|M and d<=M^(1/3). This does not bound the number of necessary twist parameters independently of N.

The normalization (g,h)->(g epsilon^(-3j),h epsilon^(2j)) has no effect on the isomorphism class of the fixed-h cover: any square change h'=h t^2 with t in K^* takes (A,w) to (A,t w); on E_h the norm coordinate scales by Norm(t). This includes unit balancing. Thus regulator dependence in a search over integral generators is not a second family of genus-one curves: only the square class of h matters. But integrality of g, finite denominator and local guard are marked and need not be invariant under arbitrary square changes. In particular replacing h by Norm(h) alone is not justified; the three conjugate square classes carry the actual 2-covering.

## 3. Explicit smaller local denominator in the split-at-3 case

For completeness the sharper pure-cubic integral order with basis (1,alpha,alpha^2/z) is closed under multiplication, integral, and has discriminant -27(yz)^2. If X^3-a is irreducible over Q_3, the local cubic cannot be unramified: an unramified cubic is Galois and would contain the ramified quadratic Q_3(zeta_3). Thus the only prime above 3 has residue degree 1, and the powerful norm condition gives R=1. Minkowski and the original principalization yield D<=64(yz)^2/(3 pi^2)<(13/6)(yz)^2. If it splits off a linear root over Q_3, it has local algebra Q_3 x Q_3(zeta_3), discriminant exponent one; 3 does not divide a. Therefore disc K divides 3(yz)^2. The product R of valuation-one primes over 3 divides the ideal (3), so a SINGLE rational factor 3 clears R^{-1}, even when both primes appear. Thus one can take D=3 Norm(D_class)^2, rather than Norm(R) Norm(D_class)^2; Minkowski yields D<=64(yz)^2/(9 pi^2)<(3/4)(yz)^2 in this split case. The general bound stays <(13/6)(yz)^2. The norm/finite guard converse holds unchanged.

What remains: enumerate or exclude the actual marked square classes of h at bounded N, or find an effective arithmetic argument beyond rational genus-one points to settle the original noncube stratum. A uniform 2-covering theorem is not a rational-solubility decision procedure, and nothing here replaces the externally replayed 2^200 certificate or its kernel interface.

Three archive lenses: [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes a jointly determining register from marginal data; [Frobenius rank versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249) separates local linear rank from arithmetic rational-point extraction; [joint Kummer saturation and marked height](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) distinguishes actual compatible marks from aggregate local precision. These are structural comparisons, not deductions between open conjectures.