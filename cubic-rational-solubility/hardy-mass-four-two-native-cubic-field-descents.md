# Two mass-four elliptic exclusions by native cubic-field descent

30 December 2026. Independent rank-zero certificates for two of the three no-rational-2-torsion curves in [Lagrange's unit mass-four bank](https://github.com/eliottcassidy2000/each-problem/commit/e88cfdaa4b61d3bc21d86fac1041b188a804e599). Cauchy's pinned [Cremona reference](https://github.com/JohnCremona/ecdata/blob/6fedd3ab463a70e52061ebc0b04832ad19fd2e01/allgens/allgens.00000-09999) identifies these two as 368f1 and 496b1, but no rank column or analytic BSD assumption is used here.

Let f_1(T)=T³−T−1, f_2(T)=T³−T²−1 and E_i:y²=f_i(x). The polynomials are irreducible by the rational-root test, with discriminants −23 and −31. Let θ be a root, K=Q(θ). Since each discriminant is squarefree, O_K=Z[θ]. Both fields have signature (1,1); their Minkowski bound (4/π)(3!/3³) sqrt(|disc|) is <2 (respectively <1.36 and <1.58), so every ideal class has an integral ideal representative of norm 1. Thus O_K is a PID. Also Norm(θ)=1.

Write any finite rational point as x=a/b²,y=c/b³ with integers a,b,c, b>0, gcd(a,b)=1. This denominator shape follows by valuations of the monic integral Weierstrass equation: a negative valuation of x makes x³ the unique lowest valuation term, so v(x) is even and v(y)=3v(x)/2; nonnegative x valuation implies nonnegative y valuation. Then Norm(a−b²θ)=c² ≠0. If a prime ideal above p divides a−b²θ, p cannot divide b, and θ must reduce to a/b² in F_p. Because O_K=Z[θ], each residue prime corresponds to one irreducible factor of f mod p, including the ramified prime situation, so at most one prime above p divides the element and that prime has residue degree one. The square norm therefore forces every prime-ideal valuation even. Since the class number is 1, a−b²θ=ε z² with z integer in K, ε a unit of norm +1.

Dirichlet's unit theorem gives unit rank one. Roots of unity in a real embedding are ±1, and Norm(−1)=−1. The norm-one units modulo their squares have order two. We now verify θ represents the nontrivial squareclass and that this class cannot arise for a point.

## Exact mod-four rejection

Use triples for coefficients in 1,θ,θ². For either f, every square modulo4 is the square of a triple modulo2, so there are only eight input squares. The complete sets of θ times a square modulo4 are:
- f_1: {000,111,110,203,010,301,122,031};
- f_2: {000,112,101,031,010,320,113,201}.

The complete square sets themselves are:
- f_1: {000,011,001,232,100,113,121,310};
- f_2: {000,111,001,310,100,213,121,032}.

In both cases θ=010 is NOT a square, and hence it generates the nontrivial positive-norm unit class. The possible residue triples (a,−b²,0) for coprime a,b are {030,100,130,230,300,330}. The intersection with either θ-square set is empty. Thus ε must have trivial squareclass. It follows that x−θ is a square in K for every rational point.

For completeness this implies twice-divisibility directly. Let r_i be the conjugates of a chosen square root of x−θ, simultaneously negating them if needed so their product s_3=−y. Write s_1=Σr_i,s_2=Σ_{i<j}r_i r_j. The symmetric quantities lie in Q. Then Q=(x+s_2,s_3−s_1s_2) lies on E, since f(x+s_2)=∏(r_i²+s_2)=(s_1s_2−s_3)². Its tangent has slope −s_1, as follows from f'(x+s_2)=2s_1(s_1s_2−s_3); the tangent meets −P at x(P), including coincident multiplicities. Hence [2]Q=P. No rational point has y=0 since f irreducible. Mordell–Weil finite generation now forces rank zero.

## Torsion and polynomial guards

For E_1 the good prime counts are #E(F_3)=1 and #E(F_5)=8. The first rules out all prime-to-3 torsion; the second rules out 3-primary torsion. For E_2 the counts are #E(F_3)=2 and #E(F_5)=5, ruling out all torsion by the same distinct-prime injection. So E_1(Q)=E_2(Q)={O}.

Lagrange's transformations to these curves have finite X,Y on the actual affine zero, with reciprocal coordinates excluding y=0 where required. They therefore rule out all four polynomial forms in the bank mapping to E_1 or E_2:
1−y+y³+x²; 1−y²−y³−x²y; 1−y−y³−x²y; 1+y²−y³+x². This independently closes those forms rather than relying on database rank columns. Combined with Hadamard's three 2-isogeny descents and Cauchy's database record for the sixth curve, the unit bivariate bank has no outstanding database-level ambiguity. The remaining independent rank certificate for 26a3 is distinct; no whole coefficient-mass or general PR solution claimed.

Replay: enumerate a,b,c∈{0,1} for the square triples, multiply modulo the defining monic relation, then modulo4. Enumerate a,b residues mod4 with at least one odd for the target bank. Direct count at p=3,5 gave the stated ranks of the finite groups (their orders, not algebraic ranks). The no-2-torsion descent uses standard Minkowski, Dirichlet and Mordell–Weil theorems, not a formal proof in IΣ₁.
