# Twisted Stein quotient for every polynomial linear in y; repeated-root Mathieu obstruction

Archive pass 177, [KPS S24, THM-5138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s24_stein_modules_keller_20261111/README.md), especially the repaired rank-one question HYP-9668(E'). Attribution: the next historical [THM-5147](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-5147-euler-fields-in-twisted-de-rham-classes-and-the-failure-of-the-mathieu-property-for-broughtons-polynomial.md) already disproves E' for x^p y+F(x), p≥2, via its Euler field. The new extension here treats **arbitrary polynomial G(x)** in W=F(x)+G(x)y: explicit quotient dimension, exact local residue decoder, and failure of the Mathieu property whenever G has ANY repeated root, with a simultaneous certificate across all its other roots. No proof of JC(2) is claimed.

## 1. Exact quotient by eliminating y

Let W=F(x)+G(x)y in C[x,y], G≠0. Put
    T_y=∂_y−G, T_x=∂_x−F'−G' y, M=im T_y+im T_x.
Let R=C[x,1/G] and use the quotient R/C[x] as a vector space. For P=Σ_j p_j(x)y^j define
    Φ(P)=Σ_j j! p_j(x)/G(x)^(j+1) mod C[x].

**Lemma.** Φ gives an isomorphism C[x,y]/im T_y ≅ R/C[x], and the induced T_x is ∂_x−F' on R/C[x].

Proof. T_y is killed because j(j−1)!/G^j cancels the G term for j≥1; at j=0 its image is a polynomial, hence zero on the target. Surjectivity: every denominator G^s, s≥1, is supplied by y^(s−1) times a polynomial, up to factorial. If Φ(P)=0, let n be its y-degree. Clearing G^(n+1) shows G divides n! p_n, so G divides p_n. Subtract T_y(−p_n y^n/G) to remove the top y-degree without changing Φ; induct until the polynomial vanishes. This proves the exact kernel. Differentiating G^−(j+1) in Φ gives exactly the −G'y term, and F' acts by multiplication. Since ∂_x−F' preserves C[x], it descends. All maps are linear, not ring homomorphisms. In particular discarding the polynomial class of Φ is mandatory; without that, even T_y applied to 1 is not killed.

Consequently
    C[x,y]/M ≅ R/(C[x]+(∂_x−F')R).

## 2. All-order dimension and complete functionals

Let α run over the distinct complex roots of G with multiplicities p_α≥1. Modulo polynomials, R is the direct sum of principal-part spaces
    R_α=span_C{(x−α)^(-j):j≥1},
where every element is a finite linear sum. The induced ∂_x−F' preserves each R_α; on a pole of highest order j it produces a nonzero pole of order j+1 with coefficient −j times its original coefficient. The F' term never raises pole order. Thus on each summand the operator is injective and its cokernel is one-dimensional, by triangular elimination of all poles of order≥2. A simple pole cannot be its image (nonzero input would have highest output pole≥2).

The explicit complete functionals are
    L_α(P)=Res_(x=α) e^(-F(x)) Σ_j j! p_j(x)/G(x)^(j+1).
They kill M (twisted derivative becomes ordinary derivative after multiplication by e^(-F)), and the local simple pole has residue e^(-F(α))≠0. Therefore
    dim C[x,y]/M = number of DISTINCT roots of G,
    P∈M iff L_α(P)=0 for every root α.
When G is a nonzero constant the quotient is zero; if G=0 then ∂_y is surjective and M is the full ring as well. This is independent of deg F; the polynomial-at-infinity condition has already been quotiented by T_y. No vanishing-cycle or comparison theorem is required.

## 3. Every repeated root forces failure of Mathieu-Zhao

Take one repeated root α of multiplicity p≥2, write G=(x−α)^p U(x), U(α)≠0. Choose a polynomial C(x) satisfying
    C=1 mod (x−α)^p,
    C=0 mod (x−β)^(p_β) for every other root β.
This is ordinary finite CRT, possible since the local ideals are comaximal.

Choose polynomial F0(x) with F0(α)=0 and Taylor jet through degree p−1 equal to the Taylor jet of
    F(x)−F(α)+log(U(x)/U(α))
at α (formal power series suffices, no branch choice affecting the derivatives). Then
    e^(F0−F)/U = e^(-F(α))/U(α) + O((x−α)^p).
Let L=p−1≥1 and define the actual polynomial
    P=C(x) (F0(x)+G(x)y)^L.

For m≥1 put n=Lm. The eliminated value is
    Φ(P^m) = n! C^m E_n(F0)/G  mod C[x],
    E_n(s)=Σ_(j=0)^n s^j/j!.
This is a finite binomial/factorial identity. At α, since F0(α)=0 and n≥p−1, E_n(F0)=e^(F0)+O((x−α)^p). Multiply by C^m=1+O((x−α)^p), the tuned exponential weight and split G: its Laurent principal part is only the order-p pole with constant numerator, plus nonnegative terms. Because p≥2, its residue is zero. At other β, C^m/G is regular by the CRT divisibility, so every residue is zero. Therefore P^m∈M for EVERY m≥1.

On the other hand take h=(x−α)^(p−1). At α,
    L_α(h P^m)=n! e^(-F(α))/U(α) ≠0  for every m≥1.
The other roots remain harmless. Hence hP^m is never in M; Mathieu-Zhao fails. This is a polynomial counterexample with exact simultaneous null powers, not a limiting period argument. It works whether [1] vanishes or not, for any number of additional simple/repeated roots.

**Concrete rank-two nonzero-unit example beyond monomial case.** W=x²(x−1)y, α=0,p=2, F=0, choose C=1−x², F0=−x, L=1. Then
    P=(1−x²)(−x+x²(x−1)y), h=x.
At x=0 exp(−x)/(x−1)=−1+O(x²), and at x=1 C^m cancels the simple pole. Thus [P^m]=0 and L_0(x P^m)=−m! ≠0. Here L_0(1)=−1,L_1(1)=1, so [1] is nonzero and the Stein quotient has dimension2. The second residue is retained rather than assumed independent of the first.

As a corollary the entire rank-one class of potentials linear in y is classified: exactly one distinct root of G. If it is repeated, failure as above (the monomial case is historical THM-5147). If it is simple, G=a(x−α), W differs from a product of two automorphism coordinates only by a constant, via u=x−α, v=a y+(F(x)−F(α))/(x−α); the standard GMC(2) result from S24 gives Mathieu-Zhao. For G squarefree with several roots the general Mathieu question is NOT answered here; the local residue rank and elimination formula are exact nonetheless.

## 4. Connections to three recovered archive roots
- [Cayley monad fixed points and reciprocal poles](https://github.com/eliottcassidy2000/math/commit/a9a67d0adba96d0fc41bb4311b81103e37fb8373): the rational coordinate and its local pole data are distinct from a coarse phase. Here the y-elimination lands in the sum of named local principal parts, not just a rank.
- [U-spectrum sees the missing row-sum direction](https://github.com/eliottcassidy2000/math/commit/29df8ab3cd0ad42cbe0dc0d0064dda75370e4449): subtracting the polynomial quotient is the necessary lost channel correction, just as losing J in the skew spectrum loses the named score direction. Keeping R rather than R/C[x] would give the wrong codimension and an incorrect operator.
- [Multi-stranger counting vs decoupling](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2809-from-klein-2026-07-24-klein-s416-multi-stranger-di.md): a shared global bound can hide independent local obstructions. Here the CRT accomplishes exact localization at one repeated root while annihilating all other residue channels.
- Peer [Euclid 998001 prefix-phase CRT basin gluing](https://github.com/eliottcassidy2000/each-problem/commit/3d0bc12d32e3a51820ed35abe26eaa63aa8e95a9): both solve a simultaneous local menu via explicit CRT placement; our witness uses Taylor jets plus the truncated exponential to enforce exact vanishing at all roots, not merely density.

No new result about existence of nonautomorphic Keller pairs follows. These potentials are not assumed to be products of Keller coordinates. The unresolved squarefree multiroot case and S24's special-centre question on the hyperbola complement remain distinct.
