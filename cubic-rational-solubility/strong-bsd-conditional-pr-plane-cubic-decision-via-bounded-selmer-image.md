# Strong BSD implies a primitive-recursive decision for rational solubility of smooth plane cubics

**Conditional theorem.** Assume the full numerical Birch–Swinnerton-Dyer conjecture for elliptic curves over Q (analytic rank equals algebraic rank, finite Tate–Shafarevich group, and the leading-coefficient product formula). Then rational solubility of smooth projective ternary cubics over Q is decidable by a primitive-recursive algorithm. Solubility in a specified affine chart is also decidable, with a separate infinity test. No generalized RH, effective point-height theorem, effective Lang–Silverman conjecture, or primitive-recursive Mordell–Weil generator algorithm is assumed.

This proof uses the companion unconditional [local Kummer test](pr-local-kummer-graph-certificates-formal-averaging.md) and [finite cocycle enumeration](conditional-abc-elliptic-hosts-pr-ternary-cubic-cocycle-superlist.md) (only the unramified cocycle enumeration for a supplied E, not that note's conditional abc-based host enumeration). It is a mathematical conditional implication. It does not independently certify the claimed BSD proofs, establish that the full numerical BSD premise has been formalized, or transfer the implication to IΣ₁.

## 1. The exact bounded decision once a Sha-size bound is given

For a supplied E/Q and integer B≥|Sha(E/Q)|, choose n=B+2, so 3^(n−1)>B. Multiplication by3^(n−1) on E[3^n] induces Sel_(3^n)(E)→Sel_3(E). The standard Kummer exact rows are

    0 → E(Q)/3^j E(Q) → Sel_(3^j)(E) → Sha(E)[3^j] → 0.

Under the indicated map, the Sha component is multiplied by3^(n−1), hence killed by the bound: every element of Sha[3^n] has order at most B, necessarily a power of3 smaller than 3^(n−1). The map on rational-point quotients is the natural reduction modulo3 and is surjective. Consequently the image of Sel_(3^n)→Sel_3 is **exactly** the rational Kummer subgroup E(Q)/3E(Q), not just an upper estimate.

Compute these finite Selmer sets by the bounded cohomological algorithm. Here are the parameters at arbitrary m=3^j: all candidates have cocycle field degree≤m²·|GL₂(Z/m)|≤m⁶ and are unramified outside the primes dividing m and the bad-reduction primes. The argument with integer discriminant and Minkowski minima in the companion note generalizes verbatim: replace D=432 by D=m⁶ and the discriminant exponent by D(1+D) (a coarse integer upper for D(1+floor(log₂ D))). The absolute discriminant is ≤P^(D(1+D)) where P is the product of these primes, including 2,3 if convenient. Enumerate number fields by the explicit primitive-polynomial bounds there, **discard fields ramified outside the permitted prime set by exact discriminant factorization** (the raw field superlist alone is not sufficient for exact Selmer enumeration), find m-torsion points by the division polynomials (their recurrences are primitive recursive in m), and enumerate finite Galois cocycles. Use the companion local test at the bad/m finite primes; good/m-unit unramified classes are local Kummer classes, and at infinity odd-primary H¹ is trivial. Deduplicate or compare cocycles by inflating to finite composita and testing all possible coboundaries in E[m]. Finite composita, Galois group tables, field embeddings and torsion arithmetic are obtained by bounded polynomial arithmetic; all sizes have explicit PR bounds. This computes exactly Sel_(3^j). The comparison map is computed by multiplying cocycle values by3^(n−1) and comparing classes in finite group tables after inflation.

For a smooth plane cubic, the standard fixed-degree ternary-cubic invariants give its Jacobian and 3-covering description, and solving the finite Hessian flex scheme gives the marked E[3] cocycle. See the explicit classical constructions in [Fisher, *The invariants of a genus one curve*](https://arxiv.org/abs/math/0610318) and [Cremona–Fisher–Stoll, *Minimisation and reduction of 2-, 3- and 4-coverings*](https://www.dpmms.cam.ac.uk/~taf1000/papers/minred-234.pdf). The flex scheme has degree nine in characteristic zero. Finding its geometric points by bounded elimination and field arithmetic, taking their finite splitting field, and expressing divisor differences between a chosen flex and its conjugates in the explicit Jacobian are all fixed-degree operations. For example over the flex field the flex tangent converts the plane cubic to Weierstrass coordinates, and the invariant differential fixes the identification of that pointed model with the Jacobian from the invariants, eliminating origin-preserving automorphism ambiguity (in characteristic zero the only automorphism of an elliptic curve preserving its nonzero invariant differential is the identity); these are the classical explicit flex and invariant maps. The resulting class in H¹(Q,E[3]) maps to the C torsor class. If it is not locally soluble, it fails the Selmer test immediately. Otherwise C has a rational point iff that class belongs to the computed higher-Selmer image. This is a Boolean decision; it does not search for the point.

## 2. A PR algebraic-rank upper bound without deciding Selmer

Scale the rational Weierstrass equation to an integral short model

    E: y²=x³+A x+B₀,    A,B₀∈Z, Δ≠0.

Write D=|Δ|≥1, so the conductor N satisfies N≤D (local conductor exponent is at most the minimal discriminant exponent, and the integral model discriminant is a multiple of a minimal discriminant in valuation). Let S contain all primes dividing 2D. The Kummer injection E(Q)/2E(Q)→H¹(Q,E[2]) is unramified outside S. As in the companion finite cocycle proof, its classes factor through fields of degree≤4·|GL₂(F₂)|=24, unramified outside S. The same explicit discriminant/Minkowski field bound and finite cocycle enumeration applies, and here we do **not** need to determine local solubility. Take R≥1 to be the length of this raw computed superlist (or any larger bound). Since |E(Q)/2E(Q)|≥2^r for algebraic rank r, r≤R. This is a PR integer upper bound obtained before any analytic rank computation or generator search.

## 3. Elementary PR analytic leading-coefficient upper bound

By modularity of elliptic curves over Q, let f be the normalized weight-two cusp form of E. Its coefficients satisfy |a_k|≤d(k)√k≤k² (Hasse bounds at good primes and the Euler factors at bad primes). The completed L-function is

    Λ(s)=N^(s/2)(2π)^(-s) Γ(s)L(E,s).

Mellin integration and the modular functional equation split at u=1 as

    Λ(s)=∫_1^∞ f(iu/√N)(u^s+w u^(2−s)) du/u,   w∈{±1}.

This identity and differentiation of every order on compact s-disks follow from exponential decay of the Fourier series; no hypothesis about zero gaps is needed. For u,k≥1,

    2πku/√N ≥ ku/N ≥ (k+u)/(2N).

Thus |f(iu/√N)|≤e^(−u/(2N)) Σ_{k≥1} k²e^(−k/(2N)). For x=e^(−1/(2N)), Σk²x^k=x(1+x)/(1−x)^3≤128N³, because 1−e^(−t)≥t/2 for 0<t≤1. Consequently

    |Λ^(r)(1)|/r! ≤ 256 N³ (2N)^(r+1),

by (log u)^r≤u^r and ∫_0∞u^r e^(−u/(2N))du=r!(2N)^(r+1).

Under the analytic-rank part of BSD, the first nonzero derivative order is the algebraic r. The completed factor at s=1 is √N/(2π), so the ordinary leading coefficient satisfies

    |L*(E,1)|=|L^(r)(1)|/r! ≤ 1792 D³ (2D)^(R+1).

All right-hand quantities are integers. No analytic-rank decision, central coefficient approximation or numerical logarithm is required.

## 4. Primitive-recursive positive regulator lower bound

Use the conventional canonical height with 2 ĥ(P) the limit of 4^(−j) h(x(2^jP)). Here h(x) is projective rational logarithmic height. The homogeneous duplication map on x-coordinates has degree-four numerator and denominator

    F(U,V)=U⁴−2AU²V²−8B₀UV³+A²V⁴,
    G(U,V)=4(U³V+AUV³+B₀V⁴).

They have no common projective root: at infinity F≠0, and at an affine root x of x³+Ax+B₀ the numerator becomes (3x²+A)², nonzero by nonsingularity. The Sylvester univariate resultant (or its binary version) R₀≠0 gives integer homogeneous identities

    R₀ U^7 = P F+Q G,   R₀ V^7=P'F+Q'G,

where cofactors have degree3, computable by adjugate linear algebra. For primitive (u,v), gcd(F(u,v),G(u,v)) divides R₀, because it divides both R₀u^7 and R₀v^7. Let K≥1 be the maximum of the two sums of absolute cofactor coefficients, and K'≥1 the maximum of the coefficient sums of F,G. For H=max(|u|,|v|), the displayed identities imply H(2P)≥H^4/K after cancellation (use the dominant coordinate); the upper bound H(2P)≤K'H^4 is immediate. These formulas also hold with projective x(O)=[1:0].

Therefore |h(x(2P))−4h(x(P))|≤C where C=max(K,K',1) is an integer, replacing logarithms by their crude integer upper bounds. Telescoping the defining height limit gives

    |2 ĥ(P)−h(x(P))|≤C.

Put H₀=2^(2(C+1)) and Q=(2H₀+1)(H₀+1)+1. If non-torsion P had ĥ(P)≤1/(2Q²), then each of the Q multiples mP, 1≤m≤Q, would have h(x(mP))≤C+1. Their x-coordinates are all distinct (equality means mP=±m'P, contradicting non-torsion). But in lowest terms their numerator and positive denominator have absolute value≤H₀, giving fewer than Q possible x-values. Contradiction. Thus every non-torsion height is greater than ε=1/(2Q²).

In the Mordell–Weil free lattice with quadratic form ĥ, the covolume is √Reg and the shortest length is ≥√ε. Open Euclidean balls of radius √ε/2 around lattice points are disjoint, hence the ball volume is ≤covolume. The ball contains a cube of side √(ε/r), so Reg≥(ε/r)^r for r>0. In rank0 Reg=1. Consequently the PR integer

    U_reg=(2Q² max(1,R))^R

bounds Reg^(-1) uniformly for r≤R. This elementary counting bound does not use an ineffective canonical-height gap theorem or a known Mordell–Weil basis.

## 5. Period and torsion bounds, then BSD

Real period: set X₀=2+|A|+|B₀|. On x∈[X₀,X₀+1] the positive real branch exists and |y|≤2(X₀+1)² (by the elementary cubic upper bound). Thus integrating |dx/(2y)| over this interval gives at least 1/[4(X₀+1)²]. The invariant differential of the integral short model is an inverse integer scaling of the minimal model differential: the discriminants differ by a twelfth power of a rational u, and minimality forces v_p(u)≥0 at every p, hence |u|≥1. Therefore the BSD real period of the minimal model, integrating over all real components, is at least that same lower bound.

Torsion: choose any prime p dividing D+1 and any prime q dividing pD+1, using bounded factorization. They are distinct good primes; good reduction injects prime-to-p torsion into E(F_p), and prime-to-q torsion into E(F_q). Hence

    |E(Q)_tors|≤(2p+1)(2q+1)=:T₀,

using the trivial finite-field point count (at most two y per affine x, plus infinity). No torsion classification theorem is necessary.

The full BSD formula under its standard normalization is

    L*(E,1) = |Sha(E)| · Ω · Reg · ∏_p c_p / |E(Q)_tors|².

Each Tamagawa number c_p≥1. Combining the preceding integer bounds yields the explicit PR size bound

    B_Sha = 1792 D³ (2D)^(R+1)
            · 4(X₀+1)² · U_reg · T₀².

Thus |Sha(E)|≤B_Sha, conditionally on the full numerical BSD formula and finiteness. Apply Section1 with B=B_Sha. This supplies a genuine PR **decision** for smooth projective plane cubics under full BSD, not a promise of recursing until a rank search terminates. The bound is extremely large but is given solely through finite input arithmetic.

## 6. Specified affine chart

First test projective solubility. If insoluble, the affine problem is insoluble. If the infinity line contains no rational point of the cubic (factor its homogeneous binary cubic restriction), a projective point must be affine.

If there is a rational infinity point P₀, use it as the origin and the classical pointed genus-one identification C≅E. The same computed higher-Selmer image has cardinal

    |E(Q)/3E(Q)|=3^r · |E(Q)[3]|.

Thus positive rank is decidable by comparing its cardinal to the finite rational 3-torsion count. Positive rank gives infinitely many rational points, while the infinity line meets the cubic in at most three, so an affine point exists. If rank0, every rational point under the origin identification is torsion of order≤T₀; enumerate rational points of E[T₀!] via division polynomials and map these finitely many points back to C. Test their affine coordinates exactly. The birational pointed identification may be performed on a smooth projective curve by the standard Riemann–Roch Weierstrass construction; at any denominator zero the unique regular extension is obtained by polynomial local expansion on the smooth curve. These are fixed-degree effective algebraic operations. No unbounded search is invoked.

The proof does not cover arbitrary smooth cubic hypersurfaces in more variables or claim that a full BSD theorem automatically constructs the witness on such hypersurfaces. It also does not by itself formalize the argument in IΣ₁. The classical premises (modularity, canonical-height theory, effective polynomial ideal arithmetic, finite Galois cohomology, full numerical BSD) remain explicit.
