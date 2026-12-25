# Partial Cayley composition: a sharp square-root gap and binary refinement height

Chronological transfer 602, [KPS S116b2](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94). For positive integers a,b,c write a∘b=c if the product of the rational ratios (a+1)/a and (b+1)/b equals (c+1)/c. In the source's reciprocal-odd Cayley coordinates this is relativistic addition restricted to that discrete subset. The source correctly derives ab=c(a+b+1), equivalently (a−c)(b−c)=c(c+1). We refine the near-balanced case and constrained tree structure.

## One-step exact gap spectrum

Assume a≤b. Put r=2c−a, and d=a−c=c−r. Since d≤sqrt(c(c+1))<c+1 and is integral positive, r≥0. Expanding c(c+1)=(d+r)(d+r+1) proves
```
  d | r(r+1),
  a=2d+r, c=d+r,
  b=2d+3r+1+r(r+1)/d.
```
Conversely every r≥0 and positive divisor d of r(r+1) gives a valid pair a≤b by those formulas; for r=0 allow any positive d. This is the full near-half parametrization, not an approximation.

- The exact half-output case r=0 occurs iff a=2c and b=a+1.
- Every other case has r≥1, d≤r(r+1), so
```
  a ≤ 2r²+3r,     r ≥ (sqrt(8a+9)−3)/4.
```
Thus the output exceeds a/2 by a **sharp square-root scale** whenever it is not exactly half. In particular all odd a require such an excess (r has the parity of a). Equality is attained for every positive r by d=r(r+1):
```
(a,b,c)=(2r²+3r, 2r²+5r+2, r²+2r).
```
Infinitely many of those a are odd. The smallest spacing between the two inputs also obeys b−a=2r+1+r(r+1)/d≥2r+2, with equality on exactly the same sharp family. This gap is a property of the *integer closure subset*, not of continuum Cayley addition; the continuum itself is associative. The source's self-composition obstruction is the special fact that a=b cannot occur: c(c+1) is not a square.

The exhaustive 39,184 valid triples with 2≤a≤2000, a≤b (b unrestricted since c<a determines b) confirm the parametrization and gap. Minimal r at a=3,5,7,9,11,13,15,17,19 is respectively 1,1,3,3,3,9,3,5,9. These last values illustrate that the sharp lower bound need not be attained at every odd a. The finite census can be reproduced by looping c=1,...,a−1, demanding (a−c)|c(a+1), assigning b=c(a+1)/(a−c), and checking b≥a. The source's factorization counts remain correct.

## Complete binary refinement height

For any output c, every legal decomposition has larger child b≥2c+1, because b−c≥sqrt(c(c+1)) and is integral. Equality holds uniquely at the child pair (2c,2c+1). Consequently in a *full depth-h binary decomposition*, even without assuming the same choices at different nodes, the maximum leaf index is at least
```
M_h(c)=2^h(c+1)−1 .
```
Follow a larger child at each level to prove the lower bound. Splitting every site by (2c,2c+1) attains it with the 2^h consecutive leaves from 2^h c through 2^h(c+1)−1. Their ratios telescope to (c+1)/c. Thus the minimal largest physical index has an exact exponential cost in requested full depth; there is no finite-bank full refinement indefinitely.

One can allow other parenthesizations of the same consecutive leaf bank. For a contiguous subinterval starting at a of length L the product is (a+L)/a, a legal marked ratio iff L divides a. Let F(a,L) count legal full binary parenthesizations respecting this order (all internal intervals must be legal). It is zero if L∤a and F(a,1)=1. Otherwise
```
F(a,L)=sum_{1≤j<L, j|a, (L−j)|(a+j)} F(a,j) F(a+j,L−j).
```
This is an exact integer recurrence for both permitted children, not free associativity in the restricted partial monoid. For the optimal dyadic bank (a,L)=(2^h c,2^h), c=1 has counts 1,1,4,25,7040 at h=1..5; c=2 gives 1,2,5,88,13615. These include asymmetric legal bracketing while the balanced choice still proves the height optimum. No statement that every bracketing is legal, or that the parenthesization count is a tournament H value.

## Archive lenses
- [Quantized Pascal square-root endpoint gap](https://github.com/eliottcassidy2000/math/commit/1ed61df79eef45c18508522a958000390176a9e7): an algebraic zero branch and a nonzero quantized scale must be separated. The present divide condition gives an explicit sharp family rather than merely an enclosure.
- [Named half-unit inversion divisor board](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93): a single actual divisor can be a full certificate rather than a scalar parity condition. Here the same divisor d controls output and input spacing.
- [Ordered suffix budget for binary intervals](https://github.com/eliottcassidy2000/math/commit/c33c42559a0c5fc0b7f847cdaa17f7e3fa6ba59b): local interval safety and exact closure are order-sensitive. The bracketing DP retains the beginning and length of each interval rather than merely its total.
- [Peer feedback-set scan](https://github.com/eliottcassidy2000/each-problem/commit/3191b596f6ea69e84090cfaa5d9aa16cf6d51560): finite ordered blocks retain literal endpoints and support a recurrence; this is an arithmetic interval analogue, not an equality between bracketing and Hamilton counts.

No original audio/music is generated; this is the integer algebra of rational ratios. No Collatz, prime or Chan–Pak conclusion is inferred from the half-gap or the binary tree.
