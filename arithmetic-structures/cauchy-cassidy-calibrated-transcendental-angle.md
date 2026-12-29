# A provably transcendental calibrated Cassidy constant; exact-angle distinction

The proposed scale is epsilon=1-rho approximately 0.00306086045. Use the existing angular coordinate Theta(r)=2*pi*r/arccos(r), and the candidate Cassidy scale C(r)=Theta(r)/26149. The integer 26149 is the nearest integer to Theta(r)/(1-r) at the reported precision, not an established exact identity.

## A rigorous calibrated definition
Set r0=19938782791/20000000000 exactly, and define
`
C_cal = (2*pi*r0)/(26149*arccos(r0)).
`
Numerically Theta(r0) = 80.038863588654... and C_cal = 0.003060876652593..., just 1.62026e-8 above 1-r0. These are approximations to the proposed angle and epsilon; the exact tournament-derived rho need not equal r0.

**Theorem.** For every rational r in (0,1) except 1/2, C(r) is transcendental.

Proof: put alpha=arccos(r)/pi. Its exponential z=exp(i*pi*alpha)=r+i sqrt(1-r^2) is algebraic. If alpha were algebraic irrational, Gelfond–Schneider applied to (-1)^alpha would make z transcendental, a contradiction. If alpha were rational, z would be a root of unity and 2r=z+z^(-1) a rational algebraic integer, hence integer. The only such r strictly between 0 and 1 is 1/2. Thus alpha is transcendental, and C(r)=2r/(26149 alpha) is transcendental since its nonzero numerator is rational. The exact exception r=1/2 yields alpha=1/3 and C=3/26149.

More generally if r is nonzero algebraic and 2r is not an algebraic integer, the same proof applies. For exact tournament rho, the statement is conditional on this arithmetic property of rho. Algebraic approximants to rho, even with superfactorial accuracy, do not prove that C(rho) or rho is transcendental.

## Geometric and exponential dictionary
Put a=arccos(r). Circular chord/radius has squared ratio 2(1-r); hyperbolic distance b=arcosh(1+(1-r)) gives 2(cosh b-1)=2(1-r). Thus the SAME epsilon is the Euclidean half squared chord, the spherical cosine defect, and the hyperbolic cosh defect. As epsilon goes to zero, a and b have expansions sqrt(2 epsilon)(1+epsilon/12+O(epsilon²)) and sqrt(2 epsilon)(1-epsilon/12+O(epsilon²)). The signs are the curvature distinction, not a coincidence. On the circular exponential side, r=(z+z^-1)/2; the rational-cosine approximation is algebraic after exponentiation despite having transcendental normalized angle. This gives a defined family of calibrated constants, not a proof that the particular combinatorial seed is algebraic or transcendental.

A lattice point (x,y) with x>=0, norm <=R, is strictly on the angle-a0 side of the positive x-axis iff x²/(x²+y²)>r0² in the first quadrant. In rational coordinates r0=u/v in lowest terms, unequal comparisons are separated by >=1/(v² R²). Consequently a perturbation of the squared cosine by less than this margin certifies all such non-boundary membership decisions. This is a finite precision criterion, not a signed discrepancy estimate. At fixed perturbation the angular sector has area error on the scale R²; the Gauss circle and divisor problems require asymptotic control after the area terms, not just a small fixed epsilon. A Hardy-type conjecture remains untouched without the extra oscillatory/lattice cancellation estimate.

Archive lenses: [Bloch–Wigner real-zero audit](https://github.com/eliottcassidy2000/math/commit/ac6accfb60037a302384a81b32ce427321e63c8a), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [finite spectral-to-Omega chart](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). Compare [the prime-by-prime exponential compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798520635342299) and its later projection obstruction: the compiler treats the exact combinatorial seed, whereas this proof treats exact rational cosines. Neither direction conflates those two.
