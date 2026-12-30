# All-conductor analytic rank at most one: PR rank recognition, MW height and plane-cubic decision

2026-12-30. This is an integration of established unconditional theorems with the finite compilers in this repository. It does **not** decide higher analytic rank, prove BSD beyond rank ≤1, or solve general cubic rational solubility. It removes the additional semistability, Atkin–Lehner, supplied-discriminant, optimal-model and Manin-constant guards from the rank-one generator-height route.

Sources and credit: [Krir bounded-twist transfer](https://github.com/eliottcassidy2000/each-problem/commit/226dbdfec50791e68020e06d16f32987df511a30), [Euler's Heegner upper bound](https://github.com/eliottcassidy2000/each-problem/commit/82565689944ca15baaa66c2f97132cee5b143af1), [supplied-d derivative gap](https://github.com/eliottcassidy2000/each-problem/commit/f5865667daa16d45b756a0d4d642bbe9d837f6bf), [duplication-height saturation](https://github.com/eliottcassidy2000/each-problem/commit/efb90466f1f3743f65d314b4d3e99f8ba286615c), and our [marked nine-sheet plane-cubic compiler](https://github.com/eliottcassidy2000/each-problem/commit/e18546be0743d8fb332da98d350afbb4de62affc). Independent source checks below use Krir 1993, Cai–Shu–Tian 2014 and von Känel's explicit modular-degree bound. The principal new integration is that the height estimate can be made on the input elliptic curve with no computation or bound of its Manin constant, no identification of its optimal curve, and no numerical search for a suitable Heegner field.

**Theorem.** There is a uniform primitive-recursive procedure on a rational elliptic curve E which returns its rank 0 or 1 when its analytic rank is respectively 0 or 1, and returns OTHER otherwise. In the first two cases it can enumerate a finite list containing representatives of a Mordell–Weil basis modulo torsion, and compute a complete finite presentation of E(Q)/3E(Q) or merely enumerate all its representatives. Consequently smooth plane cubics over Q whose Jacobian has analytic rank ≤1 admit a uniform PR rational-point decision and positive-witness extractor, including existence off a prescribed rational line. The procedure on all smooth plane cubics returns OTHER outside this recognized subclass; it never interprets OTHER as insolubility.

## 1. Verified all-conductor discriminant and modular degree bounds

Mohamed Krir, [Une version effective d’un théorème de Waldspurger, 1993, pp.21–24](https://www.persee.fr/doc/cras_0764-4442_1993_num_317_1_57262), theorem and corollary on p.21, applies to the normalized weight-2 newform f of trivial character and sign −1, without conductor restrictions. Put R=product of odd primes dividing N. Krir supplies a nonzero half-integral-weight form of level dividing 2^11 N R² whose supported negative integer indices −n yield a nonvanishing central twist and all primes dividing N split in Q(sqrt(−n)). The sharper numerical corollary is not needed. Raising the form to a multiple of four times its finite character order and applying the usual valence bound gives n≤(2^11 N R²)². Passing from integer field parameter to fundamental discriminant multiplies magnitude by at most four. Thus there is a negative fundamental discriminant D with

    |D|≤D_max=2^24 N^6,
    L(E^D,1)≠0,
    every p|N splits in Q(sqrt(D)).

No assertion about an individual half-integral test vector, nor a half-integral coefficient algorithm, is used.

Raphael von Känel, [arXiv:1310.7263, Lemma 5.1(i), p.27](https://arxiv.org/pdf/1310.7263), proves log(m_f)≤N(log N)²/2 for the modular degree of a weight-two newform of integral rational Fourier coefficients. This directly applies to the optimal elliptic curve of a rational E. In particular m_f≤2^(N³) for N≥2. By the Mazur–Kenku classification every rational cyclic isogeny has degree ≤163. Between any two rational curves in the same rational isogeny class a minimum-degree isogeny has cyclic kernel: otherwise its kernel contains E[m] for some m>1 and it factors through [m] over Q, contradicting minimality. Composing the optimal modular parametrization with such an isogeny to the actual input E yields a modular parametrization phi:X₀(N)→E, normalized by phi(∞)=O, of degree at most

    B_deg(N)=163·2^(N³).

We need only the existence of this parametrization of bounded degree; there is no search for it and no Manin constant. The bound is valid at every conductor, including wild primes.

## 2. Exact central-value zero test in weight two

We recall an explicit modular-symbol test so that the finite discriminant bank is usable without an analytic nonvanishing threshold. The weight-two rational modular-symbol algorithms of [Cremona, Algorithms for Modular Elliptic Curves, Ch. II §§2.1–2.5](https://wstein.org/edu/Fall2003/252/references/cremona-algs/Cremona-Algorithms_for_modular_elliptic_curves.pdf) compute relative cusp homology, absolute homology H=H₁(X₀(N),Q), and their Hecke matrices by cosets, the two- and three-term relations, boundary matrices, and continued fractions. The cosets are indexed by primitive pairs modulo N modulo units (at most N²). Representatives can be enumerated by a bounded breadth-first traversal of the modular generators on this finite set, of word length ≤N². Products and Euclidean reduction of transformed rational endpoints have PR bounds. The T_n matrices are computed from determinant-n upper triangular representatives (or products of the prime operators and standard Hecke recurrences); at bad primes include U_p. All resulting matrix operations are rational Gaussian elimination on PR-bounded lists. These classical explicit algorithms therefore have PR implementations.

Let f correspond to E, a_n its integral coefficients. They are computed by finite point counts at good primes and the usual local Euler-factor recurrences (Tate's algorithm at the bad primes). Take a weight-two Sturm/valence cutoff B≥[SL₂(Z):Γ₀(N)]/6, for example B=N². Form

    U = sum_{1≤n≤B} im(T_n−a_n) in H.

By the holomorphic/antiholomorphic decomposition, its annihilator in H¹(X₀(N),C) consists exactly of the two period functionals associated with f and its complex conjugate. Indeed any common holomorphic eigenvector g satisfies a_n(g)=a_n(f)a_1(g) through the cutoff by the first coefficient of T_n g, and hence g=a_1(g)f by Sturm's bound. The antiholomorphic statement is conjugate. This argument does not require diagonalizing possibly nonsemisimple bad-prime operators.

To place the winding symbol {0,∞} in absolute rather than only relative homology, choose p≡1 mod N. One PR construction is a prime divisor of Φ_N(N): N≥11 for an elliptic conductor, Φ_N(N)>1 and is coprime to N (constant term 1); since p∤N and the cyclotomic factors of x^N−1 are separable modulo p, the order of N modulo p is N. Thus p≡1 mod N. For this prime T_p acts by p+1 on cusp divisors: each upper triangular determinant-p representative maps a rational cusp to its same Γ₀(N)-class when p≡1 mod N. This follows also from the standard cusp equivalence test in Cremona §2.2; dividing the transformed numerator and denominator by p when necessary does not change their class modulo N. Consequently

    w=(T_p−(p+1)){0,∞} ∈ H.

Pairing with f gives (a_p−p−1) times the winding integral. The factor is nonzero by |a_p|≤2sqrt(p)<p+1. Integration of the q-series (or the weight-two Mellin transform) identifies the winding integral with a nonzero constant times L(E,1). Since w is rational, its f and conjugate periods vanish simultaneously. Hence the exact test is w∈U, a rational rank calculation. Equivalently one may use the standard rational winding modular-symbol algorithm with any exact implementation of the same projection. There is no appeal to a floating-point zero test.

**Exact root number (Fricke implementation, following the Fermat–Weber audit).** The same Hecke quotient H/U provides the sign without a local root-number algorithm. The Fricke involution W_N is the map z↦−1/(Nz) on X₀(N). Compute it on cusp-to-cusp symbols by applying its matrix to both rational endpoints and reducing by the same bounded continued-fraction algorithm; restrict to absolute homology. The two-dimensional quotient H/U is invariant under W_N because its dual is the span of the f and conjugate period functionals, and the level-N newform satisfies f|₂W_N=ε f for ε∈{−1,+1}. Both functionals have this real eigenvalue. Hence W_N on H/U is exactly the scalar ε, reproducible by rational matrix arithmetic. This does not assume that W_N commutes with bad-prime Hecke operators on the entire oldspace; invariance follows on the specific quotient. The standard weight-two split Mellin functional equation then has sign −ε: at z=iy, f(i/(Ny))=−ε N y² f(iy). Thus conductor and sign are PR-computable using Tate reduction for the conductor and an exact Fricke calculation for the sign, including wild primes, with no numerical sign detection.

For the sign-minus branch enumerate the bounded fundamental discriminant bank from §1, test the splitting symbols (including 2 by Kronecker), and run this exact test on E^D. Krir guarantees one success. The bank can be exhausted, so no extra search depth is involved.

## 3. Gross–Zagier height bound without the Manin constant

The primary formula [Cai–Shu–Tian, Explicit Gross–Zagier and Waldspurger formulae, 2014, Theorem 1.1, p.2525](https://msp.org/ant/2014/8-10/ant-v8-n10-p05-p.pdf) applies to arbitrary imaginary quadratic discriminant D, with conductor c=1 for the trivial ring-class character. Their hypotheses are (c,N)=1, no p|N inert, split if p²|N, and a separate condition at ramified p|N,D; our condition all p|N split satisfies everything and gcd(N,D)=1. In particular even D is allowed. With Y=Tr_{H_K/K} phi(P_CM), u=|O_K^×|/2≤3, the theorem gives

    hhat_K(Y) =
      deg(phi) · u² sqrt(|D|) / (8π² (f,f)) · L'(E,1)L(E^D,1).

This is the modular-degree version of the formula, not a Manin-constant or conjectural BSD identity. Here their Petersson norm is the integral of |f(z)|² dxdy. Integrating just −1/2≤x≤1/2 and y≥1 inside a fundamental region for Γ₀(N) gives by a_1=1 and Fourier orthogonality

    (f,f) ≥ ∫_1^∞ e^(−4πy)dy = e^(−4π)/(4π) > 2^(−30).

The last loose numerical inequality can be replaced by any smaller explicit rational, e.g. use π<4, e<3, denominator<16, so e^(−4π)/(4π)>1/(16·3^16)>2^(−30). No computation of Petersson periods is needed.

The split Mellin transform gives elementary upper bounds for the relevant L-values. The good/bad Euler factors and Hasse–Deligne imply |a_n|≤d(n)sqrt(n)≤n². For conductor M, sign+ central value is 2 sum a_n/n exp(−2πn/sqrt(M)), so its absolute value is ≤8M² (bound exp(−1/M)≤1−1/(2M)). For conductor N, sign− derivative is

    L'(E,1)=2 sum_{n≥1} a_n/n · ∫_{2πn/sqrt(N)}^∞ exp(−t)dt/t.

This follows by splitting the completed Mellin integral at y=1/sqrt(N); sign− makes the central value zero, and differentiation gives the displayed integral by integration by parts. Since the kernel is ≤exp(−x)/x at x>0, the derivative magnitude is ≤2N² by the same geometric estimate (use exp(−2πn/sqrt(N))≤exp(−n/N)). For the Heegner-split coprime twist the conductor M=N D². The following much larger integer is sufficient to avoid all constants:

    G=2^40 B_deg(N) D_max (N D_max²)^2.

If L'(E,1)≠0, Gross–Zagier–Kolyvagin provides rank E(Q)=1 and rank E^D(Q)=0. Then conjugation acts trivially on the free rank-one part of E(K), and P=Y+Y^conj is a nontorsion rational point. The canonical height over Q of this trace is four times the absolute canonical height of Y; a height normalized by sum rather than average over K only increases the latter in the Gross–Zagier formula. Allowing either of these standard conventions, the conservative inequality

    hhat_Q(P) ≤ G · |L'(E,1)| ≤ 2N² G

holds. The factor 2^40 far exceeds the necessary factors for u, trace, and the norm lower bound. No certificate for the actual Heegner point has to be computed in order to bound the rational generator.

## 4. Elementary canonical-height gap and bounded generator register

Write E in a short integral model y²=x³+Ax+B. On P¹ the x-duplication rational map is represented by coprime homogeneous degree-four polynomials

    U(s,t)=s^4−2A s²t²−8B st³+A²t^4,
    V(s,t)=4(s³t+A st³+B t^4).

They have no projective common zero since Δ≠0. At t=0 the first is nonzero; at a finite root of x³+Ax+B its value is (3x²+A)², nonzero by squarefreeness.

The degree-seven Sylvester coefficient map for U,V has nonzero determinant R. Cramer's rule gives integral degree-three multipliers whose combinations equal R s^7 and R t^7. Use an explicit integer K bounding their coefficient sums and |R|, obtained by finite determinant arithmetic. For a primitive pair (s,t) with H=max(|s|,|t|), gcd(U(s,t),V(s,t)) divides R; one resultant identity gives the lower bound H^4/K on the reduced output height, while the coefficient sums of U,V give an upper bound K' H^4. Enlarging to an integer C≥2 bounding K,K', one has

    |h_x(2P)−4h_x(P)|≤log C,
    |2 hhat_Q(P)−h_x(P)|≤(log C)/3

by telescoping the duplication iteration. This also holds at infinity with height zero. All constants here are PR in A,B.

Put B₀=3C and J=(2B₀+1)B₀+1. A nontorsion rational point of canonical height ≤1/(2J²) would have its first J positive multiples' x-heights bounded by 1+(log C)/3<log B₀. Their x-coordinates are pairwise distinct, since equality means mP=±nP. But at most (2B₀+1)B₀ rationals have multiplicative height ≤B₀, a contradiction. Therefore

    hhat_Q(P)>1/(2J²) for every nontorsion P.

In the rank-one case the rational trace from §3 is nontorsion. Thus every nonzero derivative on the sign− branch satisfies

    |L'(E,1)| > δ = 1/(2J² G).

This is an explicit PR separation from zero. Compute the derivative series by rational certified approximation to error <δ/4. For concreteness, truncate geometrically using the bound in §3, bound each kernel integral tail by exp(−T)/T, and integrate on the bounded interval [x,T] by monotone Riemann sums whose upper/lower difference is at most mesh length times the endpoint maximum; use rational exp and square-root/π interval calculations of sufficient bounded precision. All cutoffs can be chosen using positive rational lower bound x≥n/N and the target δ. The finite number of terms and the required Taylor truncation lengths are PR functions. Comparing with δ/2 now recognizes exact derivative zero; no negative answer comes from a failed point search. Sign− zero derivative means analytic rank≥3, so return OTHER.

For derivative nonzero, a free generator Q has canonical height ≤hhat_Q(P)≤2N² G, since P=mQ+torsion with m nonzero. Hence h_x(Q)≤4N²G+(log C)/3, and for example the integer multiplicative height bound

    H_max=2^(8N²G+2C)

is sufficient. Enumerate every rational abscissa in that box, testing the ordinate by rational squares, and enumerate the entire torsion subgroup by two good primes and division-polynomial tests as in the prior plane-cubic note. The finite list contains a basis modulo torsion; no rank/saturation computation or basis selection is required to generate the quotient E(Q)/3E(Q). If the sign is +, the exact nonzero central-value test in §2 certifies rank zero by Gross–Zagier–Kolyvagin, and only the torsion enumeration is necessary. Otherwise return OTHER (analytic rank≥2).

## 5. Plane cubic compiler

Given a smooth plane cubic, compute its Jacobian by the fixed-degree flex construction and differential normalization in [the bounded Mordell–Weil compiler](https://github.com/eliottcassidy2000/each-problem/commit/e18546be0743d8fb332da98d350afbb4de62affc). Conductor and coefficients of the modular form are PR computable by finite bad-prime local reductions (Tate's algorithm, whose local loops decrease discriminant valuations) and point counts/recurrences; the sign is computed by the exact Fricke quotient in §2.

If the rank recognition returns 0 or 1, enumerate E(Q)/3E(Q) representatives from the bounded list. For each representative P solve the actual nine-sheet geometric division fibre [3]R=P, translate back using a chosen flex origin and test rationality. This finds a rational C-point whenever one exists: if Q∈C(Q), its flex-coordinate R obeys R^σ−R∈E[3], hence 3R∈E(Q). Adjust R by a rational E-point to one tabulated fibre. Conversely every rational output is checked directly. The same finite table handles a prescribed line exclusion: rank zero gives the finite torsion translate; rank one supplies four distinct rational translates, at least one off a line of intersection degree three. These are actual bounded positive witnesses, not a negative conclusion from finite descent failing.

Thus all curves in this analytic rank ≤1 subclass are decided unconditionally (by established modularity, Krir, explicit Gross–Zagier and Kolyvagin). The rank≥2 branch and general cubic surfaces retain their own open termination gates. The proof utilizes the primitive-recursive nature of the explicit bounds and does not assume a formal IΣ1 proof of these number-theoretic theorems.
