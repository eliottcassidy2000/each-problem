# S72 transfer: complete rational-root rails and the moving weighted-nacci transition

Source [Opus March 14 S72](https://github.com/eliottcassidy2000/math/commit/742afc7817d84c5148b7c3fc4773c257fe63020e), chronological index 343, transfer 607. The archived master-polynomial factorization is correct, but the fixed-root collision and convergence remainder require correction. Here we prove exact integer-root classifications, a full analytic expansion at fixed weight, and the joint large-order/large-weight transition.

## 1. Fixed root and the actual radius separation

For k≥1, x>0, define Q_k(z)=z^k−Σ_(i=0)^(k−1) x^i z^(k−1−i). Then
(z−x)Q_k(z)=z^(k+1)−(1+x)z^k+x^k.
For the positive Q-root R (unique since x=Σ_(j=1)^k (R/x)^(-j) is strictly decreasing in R), R>x iff x<k; R=x iff x=k; R<x iff x>k. The companion matrix is nonnegative irreducible and, for k≥2, primitive because it has a loop, so R is its simple dominant root. Hence mode merging occurs at **every x=k**, not uniquely at (2,2). At x=k the master has a double root and no higher multiplicity, since its second derivative there is (k+1)k^(k−1)≠0.

Stronger radius assertion: every other Q-root satisfies |z|<x, regardless of x and k. Set w=z/x. The master equation becomes w^k(x+1−xw)=1. On |w|=1 equality in |xw^(k+1)+1|≤x+1 forces w^(k+1)=w^k=1, so w=1 is the sole possible unit-circle root. At radius r≈1, (x+1)r^k−x r^(k+1)−1 has derivative k−x at 1. If x<k choose r>1 sufficiently close to 1; if x>k choose r<1 sufficiently close to 1; in either case this expression is positive. Rouché on the scaled master gives k roots inside that circle. For x<k the k roots include w=1, and the positive R/x>1 is outside if r is close enough; sending r↓1 and excluding all other boundary roots proves the assertion. For x>k the fixed w=1 lies outside, and all Q-roots lie strictly inside. For x=k use continuity and the fact w=1 is simple as a Q-root. This proof distinguishes the physical growing mode from the extra fixed mode introduced by multiplication by z−x.

## 2. Complete rational-root census for integer weights

Let x be a positive integer. A rational Q-root is an integer because Q is monic. A nonzero integer root z obeys
(x/z)^k=x+1−z.
The right side is integral, so x/z is integral (reduce the rational to lowest terms). If z>0, write a=x/z≥1. For a>1,
z=(a^k−1)/(a−1)=1+a+...+a^(k−1), x=a z.
For a=1 the original Q(k)=0 condition gives z=x=k, exactly the same geometric sum with a=1. Conversely these formulas give a Q-root, including that limiting case. Thus the positive rational-root rail is precisely the shifted repunit family, not a single Fibonacci integer root.

If z<0 the right side is positive, so k is even. Write a=x/|z|≥1; then
|z|=(a^k−1)/(a+1), x=a(a^k−1)/(a+1), a≥2.
a=1 would give zero, not a root. All such values are integral for even k, and each yields a Q-root. For k=2 both branches coexist for every x=b(b−1), b≥2, giving z=b and z=1−b. For even k≥4 no positive and negative integer root coexist. In fact for each a≥2 let P_b=bΣ_(i=0)^(k−1)b^i and M_a=a(a^k−1)/(a+1). Factoring even k gives
P_(a−1)=a(a−1)Σ_(j=0)^(k/2−1)(a−1)^(2j) < M_a=a(a−1)Σ a^(2j) < P_a.
The positive rail is strictly increasing, so M_a lies strictly between consecutive entries. For odd k there is no negative root. This supplies an exact arithmetic direction tying together repunits, the alternating rail and the mode-collision boundary.

For k=4, the positive x rail starts 4,30,120,340,... and the negative x rail starts 10,60,204,... . For k=3 the positive rail starts 3,14,39,84,... . These are exact, not claims of prime coverage or Hamilton-height realization.

## 3. Correct fixed-weight convergence: every coefficient and a sharp error scale

Fix x>0 and let k→∞; set s=1+x, q=x/s, ε=s−R. From the master, ε=q^k(1−ε/s)^(-k). Let u=ε/s and A=q^k/s. For u near zero the equation u=A(1−u)^(-k) has the real small branch. The fixed root x corresponds to u=1/s; for k>x the Q-root R>x is the small branch u<1/(k+1). Indeed u(1−u)^k increases to u=1/(k+1) then decreases, and 1/s lies on the decreasing branch.

Lagrange inversion gives the exact convergent series
ε=s Σ_(j≥1) (1/j) binom((k+1)j−2,j−1) (q^k/s)^j.
The series has radius A_c=k^k/(k+1)^(k+1): its positive inverse has a simple quadratic critical point there, and the explicit positive coefficients give this radius by Stirling. At k=x the two branches meet there; for k<x the small branch corresponds instead to the fixed root. This guardrail matters when the weight grows with k.

In particular at fixed x, expanding the first three terms yields
s−R=q^k + (k/s) q^(2k) + k(3k+1)/(2s²) q^(3k) + O_x(k³ q^(4k)).
A direct tail bound uses (1/j) binom((k+1)j−2,j−1)≤[2e(k+1)]^(j−1) for j≥2, so once 2e(k+1)q^k/s<1/2 the omitted j≥4 terms are dominated by a geometric series. The archived O_x(q^(2k)) remainder after the leading term is false: its actual ratio to q^(2k) grows like k/s. The correction is positive for the gap ε; equivalently R approaches s from below.

## 4. Moving-weight critical window and all near-radius roots

Let x_k=c k+d+o(1) with c>0 fixed, d fixed; let v_k=k log(R/x_k). Then
x_k/k=(1/k)Σ_(j=1)^k exp(−j v_k/k).
The right side converges locally uniformly in real or complex v to F(v)=∫₀¹ exp(−vt)dt=(1−e^(−v))/v, continuously F(0)=1. F decreases strictly from infinity to zero on the real line, so the positive root selects the unique real u with F(u)=c. Monotonicity and a bounded bracketing interval imply v_k→u. Euler–Maclaurin (or Taylor on each subinterval) gives uniformly on compact sets
(1/k)Σ exp(−jv/k)=F(v)+(e^(−v)−1)/(2k)+O(k^(−2)).
As F'(u)≠0, v_k=u+β/k+o(1/k), where β=[d+(1−e^(−u))/2]/F'(u). Therefore
R−x_k=c u+[d u+c(β+u²/2)]/k+o(1/k).
At c=1, u=0 and F'(0)=−1/2: R−x_k=−2d/k+o(1/k). For example x=k+2, the gap is −4/k+o(1/k), not an exponentially small fixed-weight gap.

The real solution can be written u=1/c+W(−e^(−1/c)/c); use W₀ when c<1 and W_−1 when c>1. The other real branch gives u=0 which solves the multiplied equation e^(−u)=1−cu but is spurious unless c=1. Hence there is a literal Lambert-W branch switch at the collision, while the actual positive Q-root is smooth across it.

For complex roots whose radial ratio satisfies |z/x_k|≥e^(−C/k) for fixed C, the scaled master equation bounds |1+x_k−x_k w|≤e^C with w=z/x_k. Hence |w−1|≤(1+e^C)/x_k=O(1/k). They all have bounded v=k log w (principal logarithm near 1). The locally uniform holomorphic Riemann sums above show every convergent subsequence of such v solves F(v)=c, and every zero of F(v)−c is approximated with multiplicity by these roots (Rouché on a sufficiently small contour around that zero). The fixed master mode w=1 is not included unless it is an actual Q-root. Thus the near-radius spectral window has a complete limiting equation, not merely a leading Perron estimate. No claim about arbitrary branch ordering beyond this window is needed.

## 5. Arithmetic guardrails and replay

Integral shifts preserve polynomial values mod their shift: I(10)−I(2) is divisible by 8, as is I(11)−I(3). This is ordinary reduction in Z[x], not Galois conjugacy. No Galois automorphism sends the rational number 2 to −1. For an odd-cycle conflict graph's independence complex K, ordinary Euler characteristic is χ(K)=1−I(−1), and reduced χ=−I(−1), not generally b₀ or I(−1). For instance one triangle yields I=1+x and χ=1. H and Pfaffian are odd integers in the usual even/bordered convention, so H²−Pf²≡0 mod8; congruence does not establish its sign or provide a combinatorial witness. The [radius-two signed witness obstruction](https://github.com/eliottcassidy2000/math/blob/a5d7e19c25941965a94799fd43b830d8158850e7/research/lagrange-pfaffian-radius-two-path-witness-obstruction.md) is a distinct unresolved Pfaffian route.

Exact BigInt census: for k=1..10, x=1..500 scan z from −x−1 to x+1 and compute Q by powers; agree with both rails in all 5,000 polynomials. The scan includes every possible rational root since Q has positive dominant radius <x+1 (from the master at positive R) and all roots are bounded by it. For fixed x=1,2,3,7,10 and k=16,32,64, retain cases k q^k<0.05 and iterate ε←q^k exp(−k log1p(−ε/s)); the relative difference from the three-term formula decreases as predicted (e.g. x=2,k=16 gap .00153495655736, relative residual 1.51e−6). For c=.25,.5,1,2,4 with d=2, k=32,128,512,2048, solve the real sum by bisection in v; the two-term moving transition error behaves as O(k^−2) for these exact affine weights. At c=1,k=2048 the computed gap is −.00195280644 vs −.001953125. These numerical checks are not the analytic proof.

## Three archive lenses and peer bridge

- [Weighted spine/tribonacci criticality](https://github.com/eliottcassidy2000/math/blob/a5d7e19c25941965a94799fd43b830d8158850e7/research/nemenyi-crypto026-weighted-spine-tribonacci-criticality.md): critical parameters change which branch controls the expansion. Here the branch switch is literally x=k.
- [Littlewood weighted Fibonacci covariance nonsplit Smith case](https://github.com/eliottcassidy2000/math/blob/a5d7e19c25941965a94799fd43b830d8158850e7/05-knowledge/results/lagrange_fibonacci_covariance_discriminant_length_smith_20261212.md): a coinciding mode/prime regime must be treated separately, rather than substituting a generic formula.
- [K-nacci simplex bridge](https://github.com/eliottcassidy2000/math/blob/a5d7e19c25941965a94799fd43b830d8158850e7/04-computation/knacci_simplex_bridge.py): the positive fixed-weight limit is inherited, while the moving-weight asymptotics and all-order integer root rail are the extension.

The peer [binary inversion clock modular selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798227210776999) uses a genuine collision-energy argument rather than an accidental arithmetic echo. Here repunit rails solve an exact polynomial root problem; neither modular coverage nor these integer roots yields absolute Hamilton-height coverage. A natural next test: which of the near-radius nonreal modes have the largest real part uniformly through the critical curve, and can the gap be read from a finite recurrence without numerical roots?
