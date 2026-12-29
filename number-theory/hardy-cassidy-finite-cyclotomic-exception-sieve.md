# Cassidy calibration: finite exception sieve without global positivity, and a sharp golden counterexample

Follow-up to Shannon's [multiplicative calibration](https://github.com/eliottcassidy2000/proven-conjectures/commit/16e0f2c8d66b712c86e4f932e9e68075cd5608d1) and Ramanujan/Shannon's [addition/power rational-function theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/509d65bd3ba3cefb6a67f5eee0d67dedea2bdb8f). Those theorems retain the positivity of R over the full candidate conjugate interval [0,2]. This note replaces that assumption by a finite cyclotomic exception sieve and shows the full-range positivity cannot simply be dropped.

Define Theta(C)=2pi(1−C)/arccos(1−C), 0<C<1. Let R=P/Q with rational polynomials, no pole on [0,1], positive on [0,1] and nondecreasing there. Then exactly one C satisfies Theta(C)=R(C), as Theta decreases continuously from infinity to zero. Write d=max(deg P,deg Q+1) for a reduced rational expression.

**Finite exception sieve.** The unique C is algebraic iff it equals one of the explicit finite list
 C_(a,m)=1−cos(2pi a/m), gcd(a,m)=1, 0<a<m/4, phi(m)≤2d, m≤8d²,
for which
 aP(C_(a,m))−m(1−C_(a,m))Q(C_(a,m))=0.
This is an effective exact field computation of finitely many exceptions, not a numeric root-matching heuristic. The equality can be tested by reducing the polynomial modulo the minimal polynomial of 1−(zeta_m^a+zeta_m^(−a))/2.

Proof. If C is algebraic, beta=2(1−C)/R(C) is algebraic. The principal identity arccos(1−C)=pi beta implies exp(i pi beta) is algebraic (root of a quadratic with algebraic coefficients), and Gelfond–Schneider forces beta rational. Therefore beta=2a/m with the constraints above. Conversely every such candidate passing the displayed equation is the calibrated root by uniqueness. Its degree is phi(m)/2. The equation is a rational polynomial of degree at most d, not identically zero: an identity would force R(X)=m(1−X)/a, decreasing, contrary to the premise. Hence phi(m)≤2d. The elementary bound phi(m)≥sqrt(m/2) follows by multiplying p^(e−1)(p−1)≥p^(e/2) at odd prime factors and at 2^e, e≥2; only the single factor 2¹ can incur the loss sqrt 2. Thus m≤8d².

For d=2 the complete possible turn list is 1/5,1/6,1/8,1/10,1/12, recovering the possible real quadratics and unique rational case; for d=3 the extra denominators are 7,9,14,18, with the allowed coprime a<m/4. If R happens to be positive on [0,2] with no poles there the earlier conjugate positivity proof eliminates all except C=1/2. The sieve covers even a pole or sign change outside [0,1] without pretending all algebraic cases disappear.

## A sharp quartic golden exception under only local positivity

Let g=(5−sqrt5)/4=1−cos(2pi/5). The polynomial
 R(X)=(15+32X³−24X⁴)/13
is strictly positive on [0,1], and its derivative is (96/13)X²(1−X)≥0 there. Its unique calibrated root is the algebraic g, not 1/2. Indeed the minimal polynomial g²−(5/2)g+5/4=0 gives g³=5g−25/8 and g⁴=75g/8−25/4, so R(g)=5(1−g)=Theta(g). Its conjugate g'=(5+sqrt5)/4 in (1,2) gives R(g')=5(1−g')<0, exactly the failure of global conjugate positivity.

This exception has smallest possible polynomial degree under strict positivity on [0,1] and monotonicity for this particular golden root. Suppose a rational polynomial of degree at most 3 fulfills R(g)=5(1−g). Then
 R(X)=5(1−X)+(X²−(5/2)X+5/4)(a+bX)
for rational a,b (this includes degrees below three). R(0)>0 forces a>−4. Monotonicity at 0 and 1 requires R'(0)≥0 and R'(1)≥0, i.e.
 b ≥ 4+2a,   2a+3b ≤ −20.
Together these give a≤−4, contradiction. At the non-strict boundary R(0)=0 the cubic R=6X²−4X³ realizes g; strict positivity makes degree four sharp. All checks here are polynomial identities and rational inequalities, not floating point.

The theorem thus isolates a precise role of the missing conjugate interval: pure local monotonicity guarantees a unique real calibration, but the global sign condition is what makes its transcendence uniform across all rational functions. For a fixed admissible R, the finite sieve is an alternative exact decision. It makes no claim about the conjectured original epsilon's transcendence or Hardy's lattice-point estimate.

Three archive lenses: [golden trace fiber](https://github.com/eliottcassidy2000/each-problem/commit/256fbeee0db22b0e1b3de4c4f260477c78e93b2f), [conductor-resolved variance](https://github.com/eliottcassidy2000/math/commit/6cf22981bdf4921415879ff07afa87ef82c81aeb), [denominator census margin](https://github.com/eliottcassidy2000/math/commit/6dda1ccd2e8499246ba24527d334fe6c012f1e4e). The [marked Gauss prime-power fiber](https://github.com/eliottcassidy2000/each-problem/commit/a5345e6449e94de5023f3faee564d3ab8269c2c1) highlights the same necessity of preserving individual conjugate/phase positions rather than one scalar read; here a missing sign at one conjugate is enough to invalidate the uniform transcendence claim.
