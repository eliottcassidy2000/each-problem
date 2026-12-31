# Transfer 577: S106h, rational–irrational symbiosis via a literal norm

Source: https://github.com/eliottcassidy2000/math/commit/7efc72804827a3543d584a44b4cccd61e20338fa (actual two-file diff read). The striking partial quotient 305 after 103/56 is not a mystical numerical coincidence. It is explained exactly by a unit of the cubic order.

Let tau be the real root of f=X³−X²−X−1. For integers p,q>0,
F(p,q)=p³−p²q−pq²−q³=N(p−q tau).
Writing the other roots as sigma,bar sigma yields the exact rational approximation formula
|tau−p/q|=|F(p,q)|/[q³ |(p/q−sigma)(p/q−bar sigma)|].
The denominator quadratic equals (p/q)²+(tau−1)(p/q)+1/tau and tends to f'(tau)>0. Hence when the binary cubic norm is ±1, the approximation is order q^−3, and the next continued fraction digit is of order q, not arbitrary. More precisely, for any convergent p_j/q_j of tau,
a_{j+1}=floor(q_j G(p_j/q_j)/|F(p_j,q_j)| − q_{j−1}/q_j),
where G(x)=x²+(tau−1)x+1/tau. This follows from the standard exact convergent error identity 1/(q_j² |tau−p_j/q_j|)=tail_{j+1}+q_{j−1}/q_j. It makes the integer norm a direct observable for the next digit.

In the exceptional source case, F(103,56)=−1. In fact 56 tau−103=tau^−16 exactly: multiplication by tau^−1 in basis (1,tau,tau²) maps (a,b,c) to (b−a,c−a,a). Starting with (1,0,0) yields (−103,56,0) on its 16th iteration. Thus tau−103/56=tau^−16/56 and a_5=floor(56 tau^16/56²−25/56)=floor(tau^16/56−25/56)=305. A dyadic bisection with 180-bit denominator, checking f at both endpoints and interval inversion, certifies the first 25 continued-fraction digits: [1;1,5,4,2,305,1,8,2,1,4,6,14,3,1,13,5,1,7,23,1,16,4,1,1]. This is a unit-norm certificate, not an approximation inferred from double precision.

Second exact rational–irrational bridge. For any distinct positive rational endpoints u,v, log_tau(u/v) is transcendental. A nonzero rational value m/n would imply tau^m=(u/v)^n, taking cubic norm gives (u/v)^(3n)=1, impossible. A nonrational algebraic value is impossible by the classical Gelfond–Schneider theorem, since tau is algebraic and neither 0 nor 1. More generally for distinct primes p_i the numbers 1, log_tau p_i are linearly independent over the algebraic numbers by Baker's linear-independence theorem for logarithms of algebraic numbers: rational independence follows from the same field norm and unique prime factorization. This gives the exact rank of the logarithmic projection of any multiplicative height lattice, not algebraic independence of these logarithm ratios. Divisibility of heights is still read from the named prime coordinates; taking logs gives an order-preserving *total* real order, not the divisibility partial order.

An elementary effective rational separation follows without Baker bounds: for r=a/b>1 in lowest terms and m>=0,n>=1, |m−n log_tau r|<=1, norm of a^n−b^n tau^m is a nonzero integer; its other conjugate factors have absolute value <=a^n+b^n. Thus
|log_tau r−m/n| >= 1/[n log(tau) tau a^n(a^n+b^n)^2].
Use the mean-value inequality for exp between n log r and m log tau. For r<1 negate and invert. This weak exponential separation is entirely explicit; it does not constrain arbitrary integer sequences outside these rational endpoint registers.

The archived Szele limit statement max/mean->e is not justified; the recent Divoux–Wang result (as reported in earlier verified source pass) distinguishes regular quasirandom e from the asymptotic extremal cosh(1)/cos(1). Also finite Fourier roots of unity are algebraic, not transcendental; products by nonzero rational factors do not turn an irrational into a rational. The norm identity replaces those loose analogies with a precise mechanism. No claim of the forbidden-H classification beyond independently established ranges, Gilbreath, or Collatz convergence.
