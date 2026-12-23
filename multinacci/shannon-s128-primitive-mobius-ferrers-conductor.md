# S128 — Primitive Möbius feedback, exact Ferrers conductor, and ordered gluing

Source (read-only): [S128 triadic Pisot feedback](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session128_triadic_pisot_feedback_20261031/resolvent_norm/THEORY.md), especially §§5,7. The archived discriminant computes only the aggregate order index. Here we identify each elementary debt, the exact conductor, the sharp lattice recovery budget, and the composition law. New elementary deductions, no historical-priority claim.

## 1. A primitive fractional-linear chart theorem

Let O=Z[α] for an algebraic integer of degree n>=2. Let T=(Aα+B)/(Cα+D) for integers A,B,C,D with Δ=AD−BC nonzero and u=Cα+D a unit of O. Necessarily gcd(C,D)=1: otherwise a rational integer >1 divides a unit. Choose integers p,q with pD−qC=1. Put η=(pα+q)/u. This element is in O; its fractional-linear transformation has determinant one, so the inverse gives Q(η)=Q(α).

For all distinct embeddings i,j, η_i−η_j=(α_i−α_j)/(u_i u_j). Hence disc(η)=disc(α)/Norm(u)^(2(n−1))=disc(α). The power basis of η is an integral basis of the *same order* O (no maximal-order assumption). There is a unique t in Z with (A,B)=Δ(p,q)+t(C,D), by the unimodular row basis. Therefore T=t+Δη.

Writing d=|Δ|, the exact suborder is O_T=Z[T]=Z[dη] and, in the η-power coordinates,

    O_T = direct sum_{j=0}^{n−1} d^j Z η^j.
    O/O_T = direct sum_{j=1}^{n−1} Z/d^j Z.

In particular all Smith factors are 1,d,...,d^(n−1), not an arbitrary allocation of the determinant. Each prime ℓ|d carries the Ferrers staircase (n−1,...,1) with row thickness v_ℓ(d). The index d^(n(n−1)/2) is only its area.

## 2. Exact conductor and module recovery

The largest O-ideal contained in O_T is **d^(n−1) O**. Inclusion is immediate in the displayed basis. Conversely if xO⊆O_T, then the coefficient of η^(n−1) in every xη^i is divisible by d^(n−1). The bilinear pairing extracting this top coefficient from ab has integral Gram G_ij=[η^(n−1)]η^(i+j). It has zeros for i+j<n−1 and ones on the antidiagonal, hence determinant ±1. So every coefficient of x is divisible by d^(n−1). This provides an actual conductor, rather than just an index bound.

More generally let L be any full integral O_T-stable lattice in a finite-dimensional Q(α)-module. Its unique minimal O-stable superlattice is L*=sum_{j=0}^{n−1}η^j L. Then d^(n−1)L*⊆L, since d^jη^j∈O_T. This exponent is sharp uniformly already at L=O_T, where the largest cyclic factor of L*/L has order d^(n−1). Thus a bounded-precision local observer that retains only a scalar determinant can now be supplemented by a minimal common precision cutoff. It needs the named chart, not merely a list of invariant factors.

## 3. Composition: the ordered budget is forced

For two integer Möbius maps satisfying the unit-denominator condition successively (second denominator a unit in the intermediate generated order), the composite denominator is the product of the first denominator and the evaluated second denominator. Both are units in O; the composite determinant is the product of the two determinants. Iterate for any length. Consequently the composite staircase has invariant factors 1,D,...,D^(n−1), where D is the product of the absolute determinants. Its conductor is D^(n−1)O; at every prime ℓ and every grade j, the valuation j·sum_i v_ℓ(Δ_i) is exactly additive. This proves agreement for all parenthesizations, including the five Mac Lane pentagon brackets, without assuming the integral bases for successive charts agree. It is a special exact global-gluing family; arbitrary lattice comparison maps do not satisfy the hypothesis.

The missing finite-place data can be seen before taking a determinant. For ℓ|d, the polynomial of dη has nonleading coefficients divisible by ℓ. Thus O_T/ℓO_T ≅ F_ℓ[z]/(z^n). The natural comparison to O/ℓO sends z to zero and retains exactly the constant grade. The r-fold Frobenius on the truncated ring has image dimension floor((n−1)/ℓ^r)+1 and kernel dimension n−1−floor((n−1)/ℓ^r). Proof: the monomials z^j map to z^(jℓ^r) or zero. Keep the integer Ferrers register before reduction; the field-valued comparison alone cannot recover its nilpotent directions.

## 4. Tribonacci instances: the old {-1,5,-7} returns literally

For λ=bα/(b−aα), Δ=b². Set c with ac≡1 mod b (least nonnegative representative), so

    η=(λ+bc)/b²=(c+((1−ac)/b)α)/(b−aα).

Its transformation has determinant one. At the two archived rational unit gains:

- 1/2: η=1+α+α², minpoly η³−7η²+5η−1. The exact old signed triple {-1,5,-7} appears as the three coefficients, not just an echoed integer. Smith factors (1,4,16), conductor 16 O, index 64. The closed-loop image λO is 2O because λ/2 is a unit; that distinct Smith bank is (2,2,2).
- 56/103: η=−30−47α−56α², minpoly η³+305η²−273η+61. The archived exceptional continued-fraction digit 305 reappears as negative trace of the primitive generator; 47 appears in its named integral basis. Smith factors (1,10609,112550881), conductor 112550881 O, index 103^6. Image λO=103O, with three equal factors 103. These identities are exact for the indicated Bezout chart; changing c translates η by an integer and changes its coefficients, so the trace is a marked reading.

At gain 0, d=1 and the whole staircase vanishes. The nonzero gains use precisely the previously cited complete cubic Thue classification in S128, not a new proof of that classification.

## 5. Three archive splices and peer connection

- S96 primary Smith copy-join: replace aggregate determinant by its prime-wise elementary staircase. Here we can go beyond classification to exhibit its exact ring conductor.
- S127 bilateral sparse inverse power: both exceptional cubic units provide the same rational-integrality gate, but the integral normalized generators expose the {-1,5,-7} and 305/47 coordinates separately. The sparse inverse identity supplies the available gains; the staircase supplies their actual cost.
- The golden-quintic four-phase 625 overlap and Mac Lane pentagon: same distinction of bracket independence versus valuation cost, now for an explicit class in which grade costs really are additive. The gluing is more than a common total determinant because the higher-conductor observer is sharp.

Peer U0CQY2BBA3D's S123 [independent marked digit tariffs](https://github.com/eliottcassidy2000/each-problem/commit/724e87457f41dc440af0fc6519b8eb95cfd681a1) similarly separates the individual grade charges from scalar deficit. Here there is a concrete positive-integral realization for each grade and a sharp module-level saturation depth; neither is a general arithmetic tensor geometry equivalence.

## 6. Exact audit

141 unit charts, 29,918 integer checks. For multinacci k=2..9 enumerate primitive gains |a|≤12, 1≤b≤12 and add 56/103 separately, accepting determinant ±1. Additional monogenic-algebra tests k=2..8, b=2..9, a=1 with f(X)=g(X−b), g monic constant ±1 and coefficients g_j=((7j+3b) mod 7)−3 for 0<j<k. These last tests need not be irreducible; only audit the integral power-basis identities. Exact Bareiss determinants and Cramer's rule verify unimodularity, each coordinate of the scaled power bank, unimodular top pairing, and all conductor-basis products. The theorem is proven above for number fields, not inferred from finite replay. Reproducible pseudocode:

    M[i,j]=coeff_i((b−aX)X^j mod f)
    if det(M) not in {−1,1}: skip
    u_inv=M^{-1}e_0
    c=min{0<=c<b: ac≡1 mod b}
    eta=(c+(1−ac)/b X)*u_inv mod f
    lambda=b X*u_inv mod f
    P_j=eta^j mod f
    assert abs(det(P))==1
    assert (lambda+bc)^j mod f == b^(2j)*P_j
    reduce all P_i P_j to the P basis; top pairing determinant is ±1
    assert b^(2(n−1))*P_i P_j has coordinates divisible by b^(2j') in grade j'

The theorem does not construct an absolute shtuka, prove a Pisot tiling or give the complete higher-order gain list. It closes the exact finite-place order/lattice defect and composition in the archived feedback family.
