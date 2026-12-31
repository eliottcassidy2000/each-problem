# S653: integer recurrence for every repeated-even Basel family

The [actual S653 period carrier](https://github.com/eliottcassidy2000/math/commit/f93477091486c02ba244ce88eb2148f7fa92d459) uses sine-product elementary coefficients and Newton identities for even zeta. There is a stronger finite algebraic register for ALL repeated-even multiple zeta families. Let
```
A_s(m) = (2sm+s)! * zeta({2s}^m) / pi^(2sm),    m>=0, s>=1.
```
Then A_s(m) is an integer and satisfies a constant-coefficient MONIC INTEGER recurrence of order at most 2^(s-1), uniformly in m. The recurrence is constructed by a cyclotomic trace rather than guessed from samples.

## Proof
Set w=exp(pi i/s). Multiply the Euler sine products at w^j x, j=0,...,s-1. Since w² is a primitive s-th root, the result is
```
prod_{j=0}^{s-1} sin(w^j x)/(w^j x)
  = prod_{n>=1}(1-x^(2s)/(pi*n)^(2s))
  = sum_{m>=0} (-1)^m zeta({2s}^m)/pi^(2sm) * x^(2sm).
```
The left coefficients are in Q(w) and invariant under every Galois automorphism w->w^u, since exponents j are permuted mod s up to sign and sin(z)/z is even. They are rational. Multiplying the product of sine factors (before division by x^s) by the factorial of coefficient degree clears all power-series factorials. Each coefficient is now an integer combination of powers of w, so an algebraic integer, even after division by the unit prod_j w^j. Thus A_s(m) is an ordinary integer.

For each vector eps in {+1,-1}^s put S_eps=sum_j eps_j w^j. Expanding every sine as a difference of exponentials gives
```
A_s(m) = 1/(2^s prod_j w^j)
         * sum_eps (prod_j eps_j) S_eps^s [(-1)^(s+1) S_eps^(2s)]^m .
```
At m=0 the usual 0^0 convention is harmless; for zero S_eps the outside S_eps^s is zero. Thus A_s is a linear combination of powers of the FINITE algebraic numbers lambda_eps=(-1)^(s+1) S_eps^(2s). Opposite sign vectors give the same root, so there are at most 2^(s-1) distinct roots. Galois permutes them, because w^u maps the s roots to a permutation up to signs. Their distinct-root characteristic polynomial is monic and has rational algebraic-integer coefficients, hence integer coefficients. It annihilates the sequence under the forward shift. This is an exact all-order constant-coefficient recurrence; a zero coefficient or duplicated eigenmode may permit a smaller minimal recurrence.

## Explicit examples
```
s=1 : X-1
s=2 : X-4
s=3 : X(X-64), with zero-root coefficient actually absent
s=4 : X²-2176X+4096
s=5 : X(X-1024)(X²-125952X+1048576).
```
For s=4, A_4(0..3)=(24,50688,110198784,239584935936). Thus the normalized repeated-eight zeta family has an order-two integer recurrence, though the individual untreated weights are different.
For s=5 A_5(0..3)=(120,13977600,1759112069120,221547727526297600).
The listed characteristic polynomials were independently computed by reducing each lambda modulo cyclotomic Phi_(2s)(w), deduping, then multiplying (X-lambda) in the same field. Bernoulli recursion and Newton identities independently verified every recurrence and integer value for m=0..9, s=1..5. No rational approximation to pi was used.

Three lenses: [separate zero modes](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [cyclotomic path-conflict factors](https://github.com/eliottcassidy2000/each-problem/commit/de9da34386471e4304f5e663caccb5055873f566). The factorial normalization and actual signed cyclotomic sums are essential, not a parallel numerical sequence. No claim of a new value of pi, RH or general unequal-weight multiple zeta rationality.
