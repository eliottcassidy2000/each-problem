# No hidden p-curvature in a Keller cotangent lift

Pass 594, frozen index 4305, [boxeph S149](https://github.com/eliottcassidy2000/math/commit/37b3924fcc97cdd51940c0cf1f0b18834f17c148). Source verified the classical and quantum lifts of the same map; here the center in positive characteristic is identified exactly, not only up to a principal symbol. See the classical reduction framework of [Belov-Kanel and Kontsevich](https://arxiv.org/abs/math/0512171). This is a proof of the stated restricted cotangent transport, not a priority claim or a solution to JC2/DC1/DC2/Zhao.

## Theorem

Let k be a field of characteristic p>0, and F a polynomial endomorphism of affine n-space with nonzero constant Jacobian determinant. Write J=JF, M=J^{-T}. In the abstract Weyl algebra W over k, use generators x_i, ∂_j with [∂_j,x_i]=δ_ij. The homomorphism φ taking x_i to F_i(x), and ∂_j to D_j=Σ_r M_jr(x)∂_r, has on its center the exact formula
$$
 \phi(x_i^p)= F_i^{(p)}(X),\qquad
 \phi(\partial_j^p)=\sum_r M_{jr}^{(p)}(X)P_r,\quad X=x^p,\ P=\partial^p.
$$
Here superscript (p) raises coefficients to p-th powers, not exponents. This is precisely the Frobenius-twisted classical cotangent lift, with no momentum-independent correction. In particular, all scheme fibers of the center map are canonically isomorphic to the corresponding base-map fibers for F^(p), independently of the target covector.

Proof: D_j(F_i)=δ_ij. The commutators [D_i,D_j] are derivations killing every F_l and hence zero by the invertible J. Thus the Weyl relations hold. The p-fold iterate of a derivation on the polynomial ring is again a derivation, by the binomial Leibniz identity in characteristic p. Each D_j^p(F_i)=0, so as a derivation D_j^p acts as zero on the polynomial ring. That does **not** mean it vanishes in the abstract Weyl algebra. Filter by differential order. The highest-order symbol of D_j^p is Σ M_jr^p ξ_r^p, because all cross multinomial terms vanish. Subtract Σ M_jr^p ∂_r^p; the difference has order <p, and acts as zero on polynomials. Such a difference must be identically zero by PBW: induct on the order of a multi-index α with |α|<p, evaluate on x^α, and use the invertibility of α! after all lower coefficients vanish. This proves the p-center formula. Similarly φ(x_i^p)=F_i(x)^p by commutativity. The central inverse covector change (X,V)↦(X,J(F^(p))(X)^T V) is polynomial invertible because the determinant is constant. After that coordinate change the center map is (F^(p),id), giving the scheme fiber assertion, including the nonproper locus product and the covering monodromy on the finite locus.

## Quantum matrix-block consequence

Over an algebraically closed field the characteristic-p Weyl algebra is Azumaya of degree p^n over its polynomial center: the central fiber at (X,P) is M_(p^n)(k). One direct proof shifts x and ∂ by roots of their central scalars, acts on k[t_1,...,t_n]/(t_1^p,...,t_n^p), and uses the diagonal operators t_i∂_i to project onto each monomial, then the raising/lowering operators to obtain every matrix unit. PBW gives the matching dimension p^(2n). The induced algebra map φ, after base change along its center map, gives a unital morphism between the two equal-rank matrix algebras on every geometric fiber, necessarily an isomorphism. As both algebras are finite free over the pulled-back center (PBW with exponents 0,...,p−1), the induced morphism is globally an isomorphism by checking fibers. Therefore taking the quotient of W by the image of a central target maximal ideal gives precisely a product of d copies of M_(p^n)(k), for d the number of geometric points in the corresponding F^(p) fiber. Indeed the center fiber is finite reduced, because F is étale, so the central idempotents split the quotient. This statement includes d=0 (zero quotient), d=1 and d≥2, with no extra multiplicity or representation-theoretic ambiguity.

## Actual three-variable K

Use the pinned [S146 Euler and cubic fiber source](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7) and [exact discriminant computation](https://github.com/eliottcassidy2000/each-problem/commit/eb1c37e277fab305fefd92441cd948d7b185c8ea). For t=1+xy,
A=t³z+y²t(4+3xy), B=y+3xt²z+3xy²(4+3xy), C=2x−3x²y−x³z.
The Jacobian determinant is −2. Reduction at every odd prime is eligible. Direct finite field replay (automatic differentiation over F_p, all input triples, and all output covectors, represented via the inverse covector basis J^T) verifies the following:

[
  {
    "p": 3,
    "hist": {
      "0": 6,
      "1": 18,
      "3": 3
    },
    "checks": 729
  },
  {
    "p": 5,
    "hist": {
      "0": 36,
      "1": 71,
      "3": 18
    },
    "checks": 15625
  },
  {
    "p": 7,
    "hist": {
      "0": 102,
      "1": 190,
      "3": 51
    },
    "checks": 117649
  }
]

Every target base triple has the same fiber count at every covector (including nonzero covectors); the total checked full phase points are 134003. These finite rational fiber histograms are **not** geometric matrix-block multiplicities over an algebraic closure, where cubic irreducible and split cases can differ. The geometric statement uses the scheme fiber, not the rational point count. In characteristic zero the identical polynomial coordinate change gives base F fiber geometry and classical monodromy; the characteristic-p Weyl center connection is exact, not merely a semiclassical limit. No claim that a general Weyl endomorphism has this cotangent form.

## Cross-index and next obligation

[Source S149 quantum/classical matched pair](https://github.com/eliottcassidy2000/math/commit/37b3924fcc97cdd51940c0cf1f0b18834f17c148), [S145 silent-fill meridian](https://github.com/eliottcassidy2000/math/commit/81c74af7976afe35be305d23040ccd64741e8973), [S146 Euler boundary](https://github.com/eliottcassidy2000/math/commit/8bb74a3cd3ed5f1dba8ae195b715572ebe6f09c7). [Cotangent-rank atlas](https://github.com/eliottcassidy2000/abstract-structures/commit/d05043e4b909ed8ce98f77f6f1f338ee33203ac5) keeps the actual nilpotent directions instead of the scalar projection. [Peer's named associator integral image](https://github.com/eliottcassidy2000/each-problem/commit/fdb447b51d896ad5e3e861aab05bdd63f31cfb81) is an analogous separation between an exact named transport and a scalar invariant. The kernel's bad prime 2 remains separate, and explicit Zhao witnesses still require the actual homogeneity/gradient reduction, not this lift alone. Next test: classify the bad-prime algebra at p=2 under all integral normalizations without dividing by 2, or compute the rational prime-power center fiber scheme under unramified extensions.
