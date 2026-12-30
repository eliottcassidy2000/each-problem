# Short strong-BSD conditional proof: bounded coset representatives give actual rational points on smooth plane cubics

This is a stronger and simpler companion to [the reviewed bounded-Selmer-image decision](https://github.com/eliottcassidy2000/proven-conjectures/commit/54c1cc7c4d2e3aceeeac65f9709bc58b1b53717b). Unlike that proof, it gives a primitive-recursive **witness-producing** algorithm, and uses neither higher Selmer enumeration, a p-adic local test, nor a cohomological rank bound. The only unproved arithmetic premise is full numerical BSD over Q; all remaining ingredients are classical effective algebra or explicit elementary estimates.

**Theorem.** Assuming full numerical BSD (finite Sha, rank equality, and the leading-coefficient formula) for elliptic curves over Q, there is a primitive-recursive function which, on input a nonsingular homogeneous ternary cubic over Q, decides whether it has a Q-point and produces such a point if it has one. The same holds for a Q-point outside a specified rational projective line (in particular the affine chart of a bivariate cubic). In conjunction with [the unconditional singular/reducible branch](strong-bsd-conditional-pr-all-bivariate-cubics.md), this gives a conditional witness algorithm for arbitrary bivariate total degree≤3. It does NOT address arbitrary-arity cubics.

## 1. Explicit analytic rank and leading-coefficient upper bounds

Take the Jacobian E of the plane cubic using the classical ternary invariants. Write an integral short Weierstrass model

    E: y²=x³+A x+B₀,

with D=|Δ|≥1, conductor N≤D. Modularity gives a weight-two normalized cusp form f and the entire completed function

    Λ(s)=N^(s/2)(2π)^(-s) Γ(s)L(E,s)
         =∫_1^∞ f(iu/√N)(u^s+w u^(2−s)) du/u,

where w∈{±1}. The last identity follows by splitting the usual Mellin integral using the modular functional equation. Hasse/Euler factor bounds give |a_k|≤d(k)√k≤k². For u,k≥1, 2πku/√N≥ku/N≥(k+u)/(2N); the sum of k²e^(−k/(2N)) is ≤128N³ by the geometric-series second derivative and 1−e^(−1/(2N))≥1/(4N). Therefore

    |f(iu/√N)| ≤ 128 N³ e^(−u/(2N)).

On the entire disk |s−2|≤2, Re(s)∈[0,4], and both powers in the integrand divided by u have magnitude ≤u³. This gives

    max_|s−2|≤2 |Λ(s)| ≤ 256N³·3!·(2N)^4 = 24576N⁷.

There is also a definite lower bound at the center s=2. The Euler product there is positive; each local denominator has absolute value at most (1+p^(-3/2))² (the missing factors at bad primes only help). Thus L(E,2)≥exp(−2Σ_(k≥2)k^(-3/2))≥e^(−4), using the integral comparison. Since Γ(2)=1,

    |Λ(2)| ≥ 1/(4π² e⁴) > 2^(-16).

Now apply Jensen's formula on a circle centered at2 of radius in [3/2,2] avoiding boundary zeros. A zero at s=1, of analytic multiplicity r, has distance1 from the center and contributes at least r·log(3/2)≥r/3. Thus

    r ≤ 3(log(24576N⁷)+16 log2) ≤ 3(24576D⁷+16).

Choose the integer R=3(24576D⁷+16)+1. This is a PR rank upper bound by weak BSD equality, without any 2-Selmer computation or zero-order decision.

Differentiating the Mellin split r times at1, and using (log u)^r≤u^r, gives

    |Λ^(r)(1)|/r! ≤ 256N³(2N)^(r+1).

At the first nonzero derivative, the completed factor at1 is √N/(2π), so

    L*(E,1) = |L^(r)(1)|/r! ≤ 1792D³(2D)^(R+1).

This explicit integer upper bound does not assume GRH, zero separation, effective nonvanishing or an oracle computing analytic rank.

## 2. BSD gives an explicit upper bound for the regulator

Set X₀=2+|A|+|B₀|. On x∈[X₀,X₀+1] the positive real branch exists and |y|≤2(X₀+1)². Integrating |dx/(2y)| along this interval gives a lower bound 1/[4(X₀+1)²] on the real period of the integral short model. Minimal-model differential scales this by |u|≥1 for the rational model scaling u (discriminants scale by u^12 and minimality forces all v_p(u)≥0). Hence the same lower bound holds for the BSD period.

Choose any primes p|D+1 and q|pD+1, found by bounded trial division. They are distinct good primes, so prime-to-p and prime-to-q reduction injectivity bounds |E(Q)_tors|≤(2p+1)(2q+1)=T₀.

The full BSD formula and positive integer values |Sha|,c_p≥1 therefore imply

    Reg_BSD ≤ U :=
       1792D³(2D)^(R+1) · 4(X₀+1)² · T₀².

The Mordell–Weil lattice with squared norm the usual half-x canonical height ĥ (defined by 2ĥ=lim 4^(-n)h(x(2^nP))) has Gram determinant at most Reg_BSD, whether BSD uses this height or twice it. No separate Sha upper bound is needed.

## 3. Explicit shortest-vector lower bound and short spanning vectors

For clarity reproduce the elementary height gap, avoiding a Lang–Silverman assumption. The projective x-duplication pair is

    F(U,V)=U⁴−2AU²V²−8B₀UV³+A²V⁴,
    G(U,V)=4(U³V+AUV³+B₀V⁴).

It has no common projective root: at infinity F≠0, at a finite root of x³+Ax+B₀ the numerator reduces to (3x²+A)²≠0. The invertible binary resultant matrix yields integer degree-three cofactor identities expressing a nonzero resultant times U⁷ and V⁷ as combinations of F,G. On a primitive integer pair (u,v), their output gcd divides the resultant; cofactor and coefficient sums therefore give a computable integer C≥1 such that

    |h(x(2P))−4h(x(P))|≤C,
    |2ĥ(P)−h(x(P))|≤C

by telescoping (enlarging C harmlessly). This includes x(O)=[1:0].

Let H₀=2^(2(C+1)), Q=(2H₀+1)(H₀+1)+1. A non-torsion vector with ĥ≤1/(2Q²) would give Q distinct x-values of positive multiples 1,...,Q, all of height≤C+1, hence numerators and denominators bounded by H₀. The stated count is too small, a contradiction. Thus every nonzero vector of the free Mordell–Weil lattice has norm greater than 1/(2Q).

Let the unknown rank r≥1 be ≤R. Its Euclidean covolume is at most √U. Minkowski's second theorem on the unit ball gives ∏λ_i≤r^(r/2)√U, since the unit ball contains a cube of side 2/√r. All λ_i≥1/(2Q); therefore

    λ_r ≤ r^(r/2)√U (2Q)^(r−1) ≤ M,
    M=2 R^R max(1,U) (2Q)^R.

Choose r linearly independent lattice points e_i of norm≤M; the last successive minimum is attained. They need not be a Z-basis, and the algorithm need not find them. Their real span is the full lattice space, which is all our existence estimate requires.

## 4. A short representative in every coset, with an affine guarantee

For any P∈E(Q), express its free vector as Σ a_i e_i over R. Subtract 3 Σ floor(a_i/3)e_i; the resulting rational point P' belongs to P+3E(Q), and each coefficient of its free vector lies in [0,3). Hence

    ||P'|| ≤ 3rM ≤ 3RM.

In rank zero all rational points are torsion and have canonical height zero.

For rank positive and a chosen coset, the four points

    P', P'+3e₁, P'+6e₁, P'+9e₁

are distinct in that coset and each has norm≤3(R+3)M. Therefore every coset has a bounded-height representative, and in positive rank four such representatives, with the uniform explicit x-height bound

    B_x = 18(R+3)² M² + C.

The bound also covers rank-zero torsion. The entire finite enumeration required below is: x=a/b in lowest terms, |a|, b≤2^(2B_x), b>0, and solve y²=x³+Ax+B₀ by rational square testing. Include O. This is primitive recursive and does not require knowing the rank or finding independent points first. It covers the short coset representatives which existence of the lattice guarantees.

## 5. Return an actual point on the native cubic

For the original smooth plane cubic C, let H be its rational hyperplane divisor class of degree3 and E its Jacobian. The canonical covering

    π:C→E,  P↦[3P−H]

is a morphism defined over Q. Over the algebraic closure, choose any flex as origin (no rational flex is assumed); H is linearly equivalent to three copies of that flex, so π becomes multiplication by3. In characteristic zero this is an étale finite morphism of degree9. Explicit ternary-invariant polynomial formulas for its Jacobian and 3-covering map are provided by [Fisher–Sills, *Local solubility and height bounds for coverings of elliptic curves*, Lemma 3.3](https://arxiv.org/abs/1103.4944) (cf. its definition of π=P↦[nP−D] in the introduction). Compose with any rational model scaling used to give the integral short equation above.

For each enumerated P∈E(Q), compute the finite degree-nine fiber π⁻¹(P), and enumerate its rational points. This is a fixed-format bounded algebraic operation: form the projective graph of the given rational formulas by taking the closure of its generic graph (saturation by the denominators and elimination, just as in the [local graph certificate note](pr-local-kummer-graph-certificates-formal-averaging.md)). The closure is the actual graph of the everywhere-defined degree-nine morphism, including over O and all possible apparent denominator zeros. On each of the three normalized affine C charts and an adequate target chart for P, intersect with the target point. The resulting scheme is zero dimensional, and effective elimination via Dubé/Hermann produces nonzero univariate eliminants for the free coordinates (or 1 for an empty chart). The rational-root test gives a finite list, whose pairs are checked against the exact equations. Thus the procedure enumerates **actual** Q-rational fiber points, not zero-cycles or approximate points.

If C(Q) is nonempty, it is a torsor translated by E(Q) and π(C(Q)) is exactly a coset of 3E(Q); indeed π(P+T)=π(P)+3T. Section4 shows one representative of that coset is in our finite list. Its fiber has a rational point, so the algorithm produces one. Conversely any produced rational point proves solubility, and exhaustion without one proves insolubility under the hypothesis.

For a specified affine chart, keep only points outside its infinity line. If rank>0 and C soluble, the four distinct image values from Section4 have disjoint fibers, each containing a rational point. At most three points of the smooth cubic lie on the given line, so one of these four fibers contains a rational point outside it. If rank0, every rational target point is torsion and has height zero, so the bounded enumeration covers **all** possible rational image values and therefore all rational points of C. Thus the same uniform algorithm decides and produces an affine witness whenever one exists, without a separate rank or infinity computation.

## 6. Relation to the published strong-BSD comparator and scope

The numerical premise used is precisely the claimed theorem in [openai/math StrongBSD.lean at commit 0364b3e06d1c, lines 153–174](https://github.com/openai/math/blob/0364b3e06d1c/lean/ComparatorChallenges/StrongBSD.lean#L153-L174): finite locally trivial classes, rank equality, positive Tamagawa numbers, global minimal model, height pairing, and the leading derivative/factorial product. Its pairing is normalized by the full x-height limit, i.e. twice the ĥ used above, so the regulator upper bound indeed bounds our lattice determinant. [MIT's independent kernel-check report](https://math.mit.edu/~drew/full-bsd/) reports all 88 checks passed, with its stated author patches for nine challenges. This identifies the upstream premise; we have not independently audited the large proof's complete dependencies or asserted classical Lean kernel checking implies an IΣ₁ proof. The result is stated as a rigorous conditional mathematical implication of full numerical BSD.

Unlike the previous bounded-Selmer-image proof, this proof also gives a PR *witness* function and does not use either the finite cocycle or local averaging algorithms. Its broadening is still only smooth plane cubics (and by elementary singular branches all bivariate cubic polynomials), not arbitrary multivariate cubic rational solubility.
