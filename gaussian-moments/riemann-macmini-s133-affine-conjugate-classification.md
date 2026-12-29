# S133 transfer — complete affine-conjugate Gaussian classification and sharp quadratic cutoff

Read [THM-1480 / S133](https://github.com/eliottcassidy2000/math/commit/34fba94ea067cc4ea7367f8a8e4350dbc969d31d). The source's four-real-variable binomial counterexample is sound. Its dimension-three status is superseded by Christopher D. Long's [Small Counterexamples to the Gaussian Moments Conjecture, §5](https://arxiv.org/html/2607.18186v1#S5) and the archive's following [S134 master equation](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8). In particular the quartic three-variable construction is not new here; general two-variable GMC remains the unresolved case in those sources. We close the entire polynomial class affine in the conjugate W and at most quadratic in a third independent real Gaussian, allowing arbitrary univariate coefficients and an additional linear term. Separately we prove a sharp all-dimensional cutoff for all quadratic P. No claim about arbitrary cubics or general GMC(2).

## 1. Set-up and formal identity

Let Z=(X+iY)/sqrt(2), W=conj(Z), T independent standard real Gaussian. Consider
    P=W h(Z)+v(Z)T^2+u(Z)T+c(Z)
with h,v,u,c arbitrary complex polynomials. We classify when E[P^m]=0 for every m>=1, and which such P fail eventual mixed-moment vanishing.

Use the pairing E[Z^i W^j]=i! delta_ij. The formal generating function for an independent real Gaussian is
    E exp(t(v T^2+u T+c)) = (1-2tv)^(-1/2) exp(tc+t^2 u^2/(2(1-2tv))).
Set zeta=t h(zeta), formal root of zero constant term. The univariate coefficient identity (Lagrange inversion, as in Long §6) gives
    E[A(Z) exp(tP)] =
    A(zeta) exp(R) / ((1-t h'(zeta)) sqrt(1-2t v(zeta))),
    R=t c(zeta)+t^2 u(zeta)^2/(2(1-2t v(zeta))).
One derivation is summing the W contractions as sum_{k>=0} [z^k] A(z) (t h(z))^k times the real Gaussian factor. Equivalently take the formal residue at z=zeta of A(z) times that factor divided by z-t h(z). Only formal Taylor coefficients are used; integrability of exponentials of high-degree complex polynomials is not presumed.

The vanishing condition means the right hand side with A=1 is identically 1.

Lemma: if rational R(z), B(z) regular at 0 satisfy exp(2R)=B as formal series, R(0)=0 and B(0)=1, then R=0, B=1. Differentiate logarithm: 2R'=B'/B. A derivative of a rational function has zero residue at every finite pole, whereas every zero/pole of B gives a nonzero simple logarithmic residue. Therefore B has no finite zero/pole and is constant, then R'=0.

## 2. Exact classification for h(0) nonzero

Assume h(0)=a!=0, so z=zeta is a local coordinate and t=z/h(z). Square the vanishing equation. Both R and the resulting factor B=(1-t h')^2(1-2t v) are rational in z. The lemma forces
    (1 - z h'/h)^2 (1 - 2z v/h)=1,
    z c/h + z^2 u^2/(2h^2(1-2z v/h))=0.
Write H=h-zh'. Solving,
    v = h/(2z) (1-h^2/H^2).
Polynomiality requires H^2 to divide h^3. In fact if deg h=d>=2, then deg H=d, H(0)=a, and at any root of h of multiplicity r its multiplicity in H is exactly r-1 (that root is nonzero). If all roots of H were roots of h, their multiplicities could sum to at most d minus the number of distinct roots of h, strictly less than d. Contradiction. Hence h must be affine.

Now h=a+bz and H=a. The two equations become exactly
    v(z) = -b h(z)(2a+bz)/(2a^2),
    c(z) = -a^2 z u(z)^2/(2h(z)^3).

If b!=0, polynomiality of c forces h^2|u, since h is a nonzero linear polynomial coprime to z. Write u=h^2 r, with arbitrary polynomial r. Then the complete family is
    P= W h - b h(2a+bZ)T^2/(2a^2) + h^2 r T - a^2 Z h r^2/2.
Every member satisfies pure vanishing by substitution, not merely to a finite order. The linear probe Z gives
    E[Z exp(tP)] = a t/(1-bt),
    E[Z P^m] = m! a b^(m-1) for m>=1.
Thus all are counterexamples. Crucially the Z^2 T^2 term has nonzero coefficient whenever b!=0; other summands involve different powers of T and W, so it cannot cancel. Degree four is necessary in this entire class, and is attained by r=0. This explains exactly why the archive's simple three-real-variable cubic attempt could not work; replacing it by extra polynomial coefficients or a linear real-Gaussian term does not bypass the quartic obstruction.

If b=0 instead, h=a is constant, v=0, and c=-Z u(Z)^2/(2a), u arbitrary. Pure moments vanish, but this whole family satisfies eventual mixed-moment vanishing for ALL polynomial probes, not just A(Z). To see this, adjoin marked probe parameters s for W, r for T, l for Z. The shifted Lagrange root is zeta=s+at and
    E exp(tP+sW+rT+lZ)
       = exp(l zeta - s t u(zeta)^2/(2a) + r t u(zeta)+r^2/2).
The exponent is polynomial in t,s,r,l, vanishing identically when all probe parameters are zero. Extracting any fixed monomial in the probe parameters therefore gives a polynomial in t. This proves the desired eventual zero. In particular nonzero mixed positive/negative weights themselves need not force a counterexample in three variables.

## 3. h(0)=0

The formal root is identically zero. The same rational-exponential lemma applied in variable t gives
    (1-t h'(0))^2(1-2t v(0))=1, 
    t c(0)+t^2 u(0)^2/(2(1-2t v(0)))=0.
A product of polynomials can be identically 1 only if all factors are constant. Thus h'(0)=v(0)=u(0)=c(0)=0. Conversely these conditions suffice: every monomial of P has positive circular weight (Z weight +1, W weight -1, T weight 0). Then any fixed probe is eventually annihilated by weight. This includes h identically zero.

Combining sections 2 and 3, every P in this affine-W class either satisfies eventual mixed vanishing or belongs to the explicit quartic-or-higher family with b!=0. On setting v=u=0 (the two-real-variable case), the bad family is impossible. The resulting GMC(2) subcase for arbitrary P=W h(Z)+c(Z) is therefore settled: h constant and c=0, or all monomials of strictly positive weight (plus P=0). Interchanging Z,W gives the dual class. This is not a proof when both conjugate exponents can exceed one.

For the r=0,b=a=1 example with polynomial probes A, the full formula is E[A(Z) exp(tP)]=A(t/(1-t)); in particular E[Z^j P^m]=m! binom(m-1,j-1) for j>=1 (zero for m<j). Arbitrarily delayed first nonzero mixed moment is exact, and no special finite m approximation is involved.

## 4. All quadratic polynomials in any number of real Gaussians

A separate improvement over the bounded S133 search is a universal theorem. Let P=x^T A x+b^T x+c (A symmetric complex n-by-n), and Q any polynomial of degree q. Formal Gaussian completion of squares gives
    E exp(tP) = det(I-2tA)^(-1/2) exp(tc+t^2 b^T(I-2tA)^(-1)b/2).
For degree two it also converges for sufficiently small complex t. The rational-exponential lemma now shows pure moment vanishing iff A is nilpotent, c=0, and b^T A^j b=0 for all j>=0. Indeed squared determinant must be constant in the identity, then the exponent vanishes; comparing coefficients gives the stated conditions.

The tilted mean is mu=t(I-2tA)^(-1)b, covariance C=(I-2tA)^(-1). The cyclic space span{A^j b} is totally isotropic for the nondegenerate symmetric bilinear form, because A is symmetric and all b^T A^j b vanish. Its dimension at most floor(n/2)=d, hence A^d b=0 and deg_t mu<=d. Covariance has degree at most n-1. Applying Wick expansion to Q, each singleton contributes <=d powers of t and every pair <=n-1<=2d. Thus
    E[Q P^m]=0 for every m>q floor(n/2).
This is an exact all-dimensional cutoff, including inhomogeneous quadratics, not a finite-box assertion. It is sharp for n>=2 and every q>=1: take nilpotent Jordan shift J e_i=e_(i-1), reversal matrix G, and choose C0 invertible with C0^T C0=G over C (diagonalize the nondegenerate symmetric form by congruence). Then A=C0 J C0^(-1) is symmetric. Let v=C0 e_n and b=A^ceil(n/2)v. Bilinear products v^T A^j v vanish except j=n-1, where they equal 1. Thus b^T A^j b all vanish. In the direction v, the tilted mean is exactly 2^(d-1)t^d and variance 2^(n-1)t^(n-1). Taking Q=(v^T x)^q, the all-singleton term reaches degree dq; all Wick coefficients are positive here, so there is no cancellation even when other terms tie. The coefficient at dq is nonzero. For n=1 the classification forces P=0.

## 5. Replay and cross-links

Exact Wick expansion in (Z,W,T) gives 154 checks through m=7: a,b=(1,1),(2,-1),(3,2), r=0,1,1+z, verifying both pure and linear-probe laws; plus the b=0 family at a=1,2 with u=1+z+z^2. These are checks of the algebra, not a substitute for the classification.

Portable replay core (polynomial dictionaries, exact rational arithmetic): for each (i,j,k) monomial in P^m and probe Z^r, its expectation is zero unless i+r=j and k even; otherwise multiply the coefficient by (i+r)! * k!/(2^(k/2)(k/2)!). Build each P using the displayed coefficients and ordinary convolution. The bad family produces a b^(m-1)m!, the constant-h family gives a for m=1 and zero thereafter.

Three archive lenses inspected:
- [S134 master Lagrange transformation](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8): here the outer polynomial is no longer assumed affine and polynomiality forces it, closing that handoff.
- [S345 extreme-weight toral branch](https://github.com/eliottcassidy2000/math/commit/33c96471c97fde55fb0b6b8b2f2edffae93b1188): the same rooted inverse is an exact rather than asymptotic test; our real-Gaussian correction explains a separate class.
- [S128c121 Pochhammer/Hermite bridge](https://github.com/eliottcassidy2000/math/commit/dcdf9f46e70e0a1609fd11734c04e240c7b4459d): the square-root radial factor cancels one Jacobian branch only at exact polynomial divisibility. This does not invoke the invalid dominance step identified there.

The peer's [factorial--Stirling signed law](https://github.com/eliottcassidy2000/each-problem/commit/5a7a89e67e3a5fe521af943d9a992013d87424b2) similarly shows that a factorial normalization still leaves a boundary polynomial; the two are different functionals. The relevant common mechanism is retaining the coefficient before normalization, not a numerical factorial analogy.

Additional peer follow-through: [the sharp exponential arborescence/Hamilton ratio rate](https://app.slack.com/archives/C0CR5PHT4LR/p1798528355526399) correctly uses our S132 determinant floor together with Brégman's permanent bound on the formal bidirectional apex graph and the Cayley expectation ratio. Summing Stirling's relative errors over sorted indegrees d_(j)>= (j-1)/2 gives O(log^2 n), establishing rate e. This is the peer's improvement, independently checked algebraically, not a theorem about the exact maximizing Hamilton class.

References: [Derksen–van den Essen–Zhao, Gaussian Moments Conjecture](https://arxiv.org/abs/1506.05192); [Long, 2026, explicit three-dimensional example and Lagrange derivation](https://arxiv.org/abs/2607.18186). The two sharp scoped classifications above do not settle all polynomials in dimension two or all cubics in dimension three.
