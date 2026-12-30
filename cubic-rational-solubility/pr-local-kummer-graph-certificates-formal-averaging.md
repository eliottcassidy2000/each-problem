# Exact primitive-recursive local Kummer test by graph certificates and formal averaging

This supplies the missing local arithmetic interface for higher Selmer enumeration. It complements [the finite ternary-cubic cocycle alphabet](conditional-abc-elliptic-hosts-pr-ternary-cubic-cocycle-superlist.md). It is independent of any claimed abc/BSD theorem.

## Theorem

Let E/Q be an elliptic curve given by an integral short Weierstrass equation. Let m be a positive integer, L/Q a supplied finite Galois extension containing E[m], and c a cocycle Gal(L/Q)→E[m]. At any finite rational prime p, the test whether the local restriction of c is in the local Kummer image E(Q_p)/mE(Q_p) is primitive recursive in the finite input. This includes p dividing the discriminant or m, and ramified L. The proof uses only finite residue tests, effective polynomial ideal arithmetic and an exact formal-group correction; there is no unbounded search for a point on a high-degree covering curve.

## 1. Local equations and the exact correction

Fix a prime w over p, K=L_w, normalized additive valuation v(π)=1, absolute ramification e=v(p), and decomposition group D=Gal(K/Q_p). The cocycle restriction is Kummer exactly when there exists Q∈E(K) such that

    σQ−Q=c(σ),  σ∈D.                 (1)

Indeed the Kummer cocycle of a division point Q' of a rational local point is σQ'−Q'. If its class agrees with c, change Q' by an m-torsion point to make the representatives agree. The kernel fixing K then fixes Q', so Q'∈E(K). Conversely (1) implies mQ fixed by D, and gives the Kummer class.

Let E_h(K) be the formal neighborhood of the origin with formal parameter t=−X/Y of valuation≥h. Choose h=e+1 (in particular h>e/(p−1)). For an integral Weierstrass model, the completed formal group at infinity has integral power-series coefficients and the usual characteristic-zero formal logarithm is an additive isomorphism E_h(K)→π^h O_K. Convergence and invertibility on this radius follow from the logarithm's integral invariant differential (coefficients of degree n divided by n), whose nonlinear terms have valuation strictly larger than the linear term on this ball. This applies equally at bad reduction, since the point at infinity is nonsingular on the integral model. The logarithm commutes with D.

Set H=h+v(|D|). Suppose Q∈E(K) only satisfies

    δσ=σQ−Q−c(σ) ∈ E_H(K) for all σ∈D.       (2)

Then δ is an E_H-valued cocycle, so aσ=log(δσ) satisfies aστ=aσ+σaτ. Put b=Στaτ/|D|∈π^h O_K. Summing gives σb−b=−aσ. Thus Q+log⁻¹(b) satisfies (1) *exactly*. This is the key distinction between a finite residue approximation and an actual solution. No formal logarithm computation is needed in the decision procedure; the convergence and averaging prove exactness.

## 2. Effective finite chart certificates

Write homogeneous F(X,Y,Z)=Y²Z−X³−AXZ²−BZ³ for the integral Weierstrass equation. Normalize a projective point in any of its three affine charts by setting one coordinate equal to1. We use the following elementary algebraic subroutine with explicit PR bounds: for a polynomial ideal over Q, membership has the classical Hermann degree bound, so a witness representation can be found by bounded rational linear algebra. See [Aschenbrenner, *Ideal membership in polynomial rings over the integers*, introduction (the field theorem)](https://arxiv.org/abs/math/0305172). Elimination generators likewise can be computed by the [Dubé Gröbner degree bound](https://epubs.siam.org/doi/abs/10.1137/0219053): enumerate monomials up to the bound for the reduced elimination-order basis, compute the vector space of elements of the ideal in that degree by bounded membership linear solves, then intersect with polynomials in the retained variables. It contains the required elimination-order basis elements, so any vector-space basis generates the elimination ideal. This avoids needing a time bound for an unrestricted Gröbner implementation. Radical membership of g is implemented by the Rabinowitsch trick: if g vanishes at all geometric zeros, the ideal (I,1−ug) contains1; find the bounded certificate and substitute u=1/g, multiplying by a suitable power of g. Clearing rational denominators gives an identity

    a g^k = Σ b_j f_j,                 (3)

with a nonzero integer a, integer polynomial b_j, and effectively bounded k. This is a literal finite certificate, including if g=1 and the system has no zeros.

First obtain a derivative valuation bound in each normalized chart: the three partial derivatives of F have no common geometric zero there (smoothness in characteristic zero and Euler's relation). Hence a certificate expresses a nonzero integer as their integer polynomial combination. Let B_f be the maximum w-adic valuation of these constants. At any primitive residue triple at least one partial has valuation≤B_f.

Second construct an integral polynomial description G of the graph of the group-difference morphism E×E→E on every triple of normalized charts. This requires no unknown group equations: on the dense ordinary affine locus with unequal x-coordinates use the usual chord formula for P−Q, with the second y-coordinate negated. Adjoin inverse variables enforcing the nonzero affine denominators and the three Z-coordinates; write the chord formulas and cubic equations with denominators cleared. Eliminate the inverse variables. In each normalized chart this computes the closure of the generic graph, which is the actual group-difference graph, because the actual morphism is regular, its graph closed and irreducible, and the generic affine locus is dense. Any empty chart is allowed. These are fixed-format polynomial operations, uniformly PR for the integral input coefficients. Clear rational denominators in the resulting equations so that all coefficients are integral. In particular G describes the graph set-theoretically over the algebraic closure; no assumption of good reduction is made for its reduction modulo π.

Third construct the following certificates for each of finitely many choices of normalized charts. Introduce points U,V,C,U',V',R,W and impose

    G(U,V,C)=0,
    G(U',V',R)=0,
    G(R,C,W)=0,
    all projective diagonal minors of (U,U') and (V,V') equal to zero.

All geometric common zeros satisfy U=U',V=V', hence R=C and W=O=[0:1:0]. In particular the normalized coordinate functions X_W,Z_W vanish. Use (3) for each of these functions. If the chosen W chart instead has X_W=1 or Z_W=1, the common zero set is empty, and the same certificate with g=1 suffices. Let B_G be the maximum valuation of the nonzero integer constants a in these certificates, and k_G the maximum exponent k (take at least1). These are computed, not assumed universal. One could replace valuation computations by the coarser integer bound e·|a|. This certifies a uniform local congruence modulus even at bad primes.

## 3. Finite decision

Choose an integer M satisfying

    M>2 B_f,   M−B_f > B_G + k_G H.

For every normalized chart of Q, enumerate its two free coordinates modulo π^M, using the finite residue ring O_K/π^M. In that chart test

    F(Q)≡0 mod π^M,
    G(σQ,Q,c(σ))≡0 mod π^M for every σ∈D,             (4)

where c(σ) is known exactly and is normalized by one w-adic unit coordinate. The chart of σQ is naturally the same as that of Q. All graph polynomials use the corresponding chart choices. The finite field extension arithmetic is effective: O_K/π^M is represented by O_L/𝔭_w^M, computed using integral bases, prime ideals, ideal multiplication and lattice reduction; the decomposition group consists of the finitely listed automorphisms preserving 𝔭_w. Standard bounded number-field arithmetic suffices (integral bases can also be found by bounded enumeration of overorders inside the inverse-discriminant power-basis lattice, and prime ideals by finite-ring enumeration). In particular all residue tests are PR.

Necessity: if (1) has a solution, normalize a primitive coordinate of Q to1. Its residues pass (4) because all equations are exact and the normalized coordinates integral.

Sufficiency: suppose a candidate passes. Its normalized chart has an affine partial of valuation≤B_f. Indeed if both free-coordinate partials had larger valuation, Euler's relation and F(Q)≡0 would imply the same for the partial of the unit coordinate, contradicting the derivative certificate. Fix the other free coordinate and apply ordinary univariate Hensel lifting to this affine chart. Because M>2B_f, obtain an exact Q₀∈E(K) congruent to the candidate modulo π^(M−B_f). This existence is enough; do not need to compute its coordinates exactly.

For each σ, let U=σQ(candidate),V=Q(candidate),C=c(σ), and U'=σQ₀,V'=Q₀,R=σQ₀−Q₀,W=R−c(σ), all normalized by a coordinate of valuation0. The first graph equations vanish mod π^M by (4); the next two vanish exactly; input diagonal minors vanish mod π^(M−B_f). Evaluate the third-stage certificate (3). All its coefficients are integral, so

    k v(X_W) ≥ M−B_f−v(a) > k H,
    k' v(Z_W) ≥ M−B_f−v(a') > k' H,

or an immediate contradiction if the W chart normalized one of these coordinates to1. Thus Y_W is a unit and v(−X_W/Y_W)≥H. This proves (2) for every σ. Section1 then provides an exact correction, proving local Kummer membership. All loops are bounded by the computed integer precision M and field size. The procedure avoids needing to compute a whole finite quotient or a point of a high-degree twist.

## 4. Global applicability and limitation

For m=3^n, the archimedean Kummer test presents no obstruction: any H¹ of the order-two real Galois group on odd-primary E[m] vanishes by averaging. Away from m and bad reduction, the unramified classes are exactly the local Kummer image (finite-field Lang theorem for a connected elliptic curve and smooth reduction, or the standard unramified Kummer exact sequence); all globally enumerated unramified cocycles need be tested only at the finite bad/m primes. The finite global cocycle superlist can be constructed at arbitrary m by the same discriminant/Minkowski method as the earlier m=3 theorem, using [L:Q]≤m²·|GL₂(Z/m)|≤m⁶. Thus the ordinary Selmer set at each supplied 3^n is computable by a primitive-recursive algorithm.

This supplies local/finite membership at a prescribed depth. It does not give a uniform depth at which images of higher Selmer groups stabilize to the rational Kummer image. That is the separate arithmetic input in the bounded-Sha reduction.
