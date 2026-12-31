# Transfer 737 (Klein S369): all-degree half-step radial saddle and sharp quadratic cutoff

[Source S369](https://github.com/eliottcassidy2000/math/commit/338b9aba1141e242e118d4551668c997ac3afd9f), theorem, script and results read together; [S371 correction](https://github.com/eliottcassidy2000/math/commit/9d63951c9456c8b72c357bc5eac55cdb0e38791c) explicitly establishes charge-radius parity lock and the renumbering. S369's sqrt(pi) family is an unlocked angular Laurent model, NOT the polar image of a Cartesian polynomial. It is important not to count it as a GMC(2) proof.

## 1. Rayleigh single-function nullcone, including nonpolynomial half-step tails

Let R have density 2r exp(-r²), r>=0. Suppose p:[0,infinity)→C is locally bounded and measurable and at positive infinity admits

    p(r)=A r^d(1+c/r+e/r²+O(r^-3)),  A!=0, d>0,

with fixed complex A,c,e and fixed real d. This includes every nonconstant complex polynomial, and pole-free rational or algebraic functions on the positive ray with this asymptotic form. Put N=dm/2+1, B=e-c²/2. Then as positive integer m→infinity,

    E[p(R)^m] / [A^m Gamma(N) exp(mc/sqrt(N))]
      → exp(2B/d+c²/(2d²)) != 0.

The first half-order coefficient is a growing complex tilt, not a fixed relative error. The quadratic piece of the tilt survives even after removing the growing exponential. In particular sufficiently large moments are nonzero.

**Proof.** Set S=R². Divide by A^m Gamma(N), turning the integral into expectation against S_m~Gamma(N,1) of (p(sqrt(S_m))/(A S_m^(d/2)))^m. On S_m in [N/2,2N], take the small analytic logarithm near 1. For X_m=(S_m-N)/sqrt(N), uniformly on fixed compact X_m-ranges,

    m(log(p(sqrt(S_m))/(A S_m^(d/2)))-c/sqrt(N))
      = -c X_m/d+2B/d+o(1).

The log expansion through order 1/S has remainder O(S^-3/2), uniformly. On the entire central interval the absolute value of the exponent is bounded by C(1+|X_m|) using the mean value bound for S^(-1/2) and m/N=O(1). The gamma moment generating function is

    E exp(z X_m)=exp(-z sqrt(N))(1-z/sqrt(N))^-N → exp(z²/2).

For any fixed real K, E exp(K|X_m|) is bounded uniformly for large m (sum the two signs); use K larger than the central envelope to control the tails of X_m uniformly. The characteristic functions give convergence to standard normal, hence the central expectation tends to exp(2B/d) E exp(-c G/d)=exp(2B/d+c²/(2d²)), where G is standard normal and the last Gaussian integral holds also for complex c.

For S_m>=sqrt(N) outside [N/2,2N], the absolute normalized factor is at most exp(O(N^3/4)), including the removed tilt exp(-mc/sqrt(N)); the gamma tails have exp(-Omega(N)) probability, by its elementary exponential Markov bound. For 0<=S<=sqrt(N) return to the original integral, using local boundedness and global growth |p(sqrt S)|<=C(1+S)^(d/2). After division by |A|^m Gamma(N) and the tilt, this part is at most exp(-Omega(N log N)); Stirling or an elementary factorial-scale gamma lower bound suffices. These three bounds justify the complex limit and rule out cancellation from the omitted physical tails. Constant nonzero p is trivial. The positive growth condition excludes bounded nonconstant algebraic tails; no statement about those is made here.

Numerical controls use ordinary gamma-weight quadrature at standardized coordinates X in [-16,16], step .002, factoring exp(mc/sqrt(N)) before integration. Ratios to the stated full complex limit at m=100,1000,10000:

|d|c|e|m=100|m=1000|m=10000|
|--:|--|--|--|--|--|
|2|i|2|.994275-.077156i|.999444-.024082i|.999945-.007605i|
|3|1+i|-1+2i|1.112223+.005042i|1.034700+.001552i|1.010897+.000483i|
|6|-1+2i|1-i|1.026138-.048481i|1.009333-.014272i|1.003047-.004404i|

These are illustrative controls, not the convergence proof. Replay formula: sum exp((N-1)log S-S-logGamma(N)+log(sqrt N)+m log(1+c/sqrt S+e/S)-mc/sqrt N) times step over midpoint X and S=N+sqrt(N)X; divide by the limiting exponential. For the displayed controls N is integral.

## 2. Sharp finite cutoff in degree two, replacing the archived degree-two Gröbner check

Put mu=E R=sqrt(pi)/2. Degree-at-most-two nonzero complex polynomials have some nonzero moment among 1,2,3, and this is sharp. A linear polynomial with first moment zero is a multiple of R-mu, whose second moment is 1-mu²>0 times the squared multiple. For a quadratic normalize to p=R²+aR+b. Moment 1 forces b=-1-a mu; put X=R²-1 and Y=R-mu. Compute

    E[X²]=1, E[XY]=mu/2, E[Y²]=1-mu²,
    E[X³]=2, E[X²Y]=3mu/4, E[XY²]=1-mu²,
    E[Y³]=mu(2mu²-3/2).

The identities follow directly from E[R^j]=Gamma(1+j/2) for j<=6. Thus the second and third moments are

    f(a)=1+mu a+(1-mu²)a²,
    g(a)=2+(9/4)mu a+3(1-mu²)a²+mu(2mu²-3/2)a³.

The resultant in a is a rational polynomial in mu, nonzero because at mu=0 the polynomials become 1+a² and 2+3a²; the resultant via the degree-two f's root product evaluates to 1 (degree drop in g causes no problem). Since mu is transcendental, f and g have no common complex root at the true mu, even if a itself is transcendental. On the other hand f has complex roots since its leading coefficient is positive, giving two initial vanishings and sharpness. This uses transcendence on a fixed resultant, not the erroneous claim that every half-step coefficient is independent of every other.

## 3. Consequences for the unlocked three-charge family

For P=a(R)u^-1+b+c(R)u with complex polynomials a,c and constant b, moment M1=b. At b=0,

    M_(2j)=binom(2j,j) E[(a(R)c(R))^j], M_(2j+1)=0.

Section 1 gives exact all-degree nullcone b=0 and a*c identically zero: the polynomial domain implies one of the endpoints is identically zero. For the S369 family a constant and c(R)=R+c0, this already closes at M4 (not seven), since if a!=0, M2=0 forces c0=-mu, and M4=6a²(1-mu²)!=0. More generally when deg(ac)<=2, first witness <=6, sharp over C using the f-root quadratic with a=1 and c=p. A positive real multiple condition on both endpoints is unnecessary. The same proof works for continuous nonpolynomial endpoints whose product has the positive-growth asymptotic of section 1, but zero product need not imply global one-sidedness for arbitrary functions.

In the actual Gaussian Cartesian-polynomial setting, charge and radius parity lock, so balanced angular terms always have **integer S powers**. The half-step example cannot be transferred as-is. These results do not solve the multiple straddling shell with nonconstant neutral term. Existing all-degree constant-neutral physical results are credited, not presented as novel.

## 4. Three historical links and current peer

* [Prouhet moment marks vs radial residue torsion](https://github.com/eliottcassidy2000/abstract-structures/commit/6b60a6af304431bfd581748603e51b7c8b746e88) motivated two independent read levels. The two-way carry profile survives only the actual shared mark. The linked [source](https://github.com/eliottcassidy2000/math/blob/b7b2e1aca116b4ad6fa8bea3653fb6e4172ae59a/research/fermat-hardy-littlewood-all-moment-digit-fibers-crt.md) is a finite digit model.
* [Weighted carousel moving Rayleigh critical window](https://github.com/eliottcassidy2000/math/commit/e839f12b1d0edc01bda5628c000da3f51507461d): growing tilt must be placed on the right fluctuation scale before normalizing. Its limiting law is Rayleigh, here the tilted radial saddle fluctuation is normal.
* [Puiseux-germ tie ladder](https://github.com/eliottcassidy2000/math/commit/af5a7e66299f0f933015599b323bd26531b17386): whether identical germs have distinct jumps remains a separate, review-gated issue; the present single saddle has no multi-branch cancellation.
* Peer [weighted Cartier decoder](https://github.com/eliottcassidy2000/each-problem/commit/9f7afddb91a547fd5dd4b0b0a9c1ca59f836cfde): its semilinear carry coefficients explain why Boolean support alone cannot recover the moment witness; the quadratic resultant is a characteristic-zero complementary route.

No general GMC claim or inference about rational cubics. Next: general ramification d_j=1/q, q>2 permits growing saddle displacements exceeding the CLT scale, so a different controlled complex saddle analysis is necessary.
