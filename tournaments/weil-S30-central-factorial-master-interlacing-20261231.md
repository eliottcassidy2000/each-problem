# Master polynomial recurrence, central-factorial basis, and exact root interlacing

Transfer 854, frozen manifest index 86. Read actual [opus S30 report](https://github.com/eliottcassidy2000/math/commit/cfe21cea5c3659e904d7d59753e550aa94f47f46), whose handoff asks for an algebraic proof of the central factorial recurrence, the meaning of u=r²-1/4, and the tangent-number connection. We prove all three via the marked resolvent plus a first-order differential identity, and obtain a sharp real-root/interlacing statement for the universal master polynomials.

## Differential recurrence

Write F_m(r) for the scalar weighted Hamilton polynomial on the transitive m-tournament, source normalization A-(J-I)/2; the archive's F_f has f=m-1. From [852](https://github.com/eliottcassidy2000/proven-conjectures/commit/6dcab7e6a6121f500df7a23bdcd5e3dc1de909f3),
```
f(r,z)=sum_(m>=1) F_m(r) z^m/m! = G(z)/(1-rG(z)), G=2 tanh(z/2).
```
The identity G'=1-G²/4 gives exactly
```
partial_z f = 1+2r f +(r²-1/4) partial_r f.
```
Indeed partial_r f=f², and on expressing G=f/(1+rf), partial_z f=(1+rf)^2-f²/4. Hence
```
F_1=1,
F_(m+1) = (2r+(r²-1/4) d/dr) F_m
        = d/dr [(r²-1/4) F_m].
```
This is all-order over Q[r], no inference from fitted finite hierarchies.

Set u=r²-1/4. If D denotes this differential operator, then D(u^j)=2(j+1)r u^j and D(r u^j)=(j+1)u^j/2+(2j+3)u^(j+1). Therefore
```
D²(u^j) = (j+1)² u^j + 2(j+1)(2j+3) u^(j+1).
```
It follows immediately that
```
F_(2k+1)(r)=sum_(j=0)^k (2j+1)! b_(k,j) u^j,
F_(2k+2)(r)=r sum_(j=0)^k (2j+2)! b_(k,j) u^j,
b_(0,0)=1, b_(k+1,j)=(j+1)² b_(k,j)+b_(k,j-1).
```
With index j starting at 1 instead of 0 this is precisely the archived central-factorial recurrence. It is exact for both parities.

## Meaning of the central-factorial triangle

Define C_j(x)=product_(i=1)^j(x-i²), C_0=1. Then
```
x^k = sum_(j=0)^k b_(k,j) C_j(x).
```
Proof: x C_j=C_(j+1)+(j+1)² C_j, so coefficient recurrence and initial value coincide. Thus b is literally the central-factorial connection matrix, not a numerical identification. Equivalently b_(k,j)=h_(k-j)(1²,2²,...,(j+1)²), because the fixed-column generating function is t^j/product_(i=1)^(j+1)(1-i²t). The coefficients are positive for every admissible j and have a weighted lattice-path count: at state j retain a step with (j+1)² choices or increase j by 1 with one choice. The variable u carries the distance to the uniform positive-arc threshold, while x is the abstract central-factorial argument; they play different roles in the transform. At r=0 the odd master constant equals (-1)^k tangent_(2k+1)/4^k immediately from G; even constants vanish. At r=1/2, u=0 gives F_m=1 (also at -1/2 with parity).

## All-order real roots of the universal master polynomials

Every F_m has degree m-1, leading coefficient m!, and all m-1 roots are simple in (-1/2,1/2). In fact successive polynomials strictly interlace. Induct: multiply F_m by r²-1/4, which adds two distinct endpoints to its simple interior roots. Rolle's theorem gives one root of its derivative in every interval between consecutive roots. This derivative is F_(m+1) of exactly the right degree, so there are no other roots and none multiple. The two outer intervals are also included. This is a statement about the universal TRANSITIVE master bank, not the scalar polynomial of every tournament; the cyclic triangle gives 6r²+3/2, already nonreal.

In the variable u, F_(2k+1) has k simple roots in (-1/4,0), and F_(2k+2)/r has k simple roots in the same interval. The interlacing in r translates to strict alternation of the corresponding positive-root squares for adjacent parities, except for the extra zero root divided out. This also proves all roots of the factorial-scaled central factorial polynomial in this basis are real. All tournament polynomials are positive combinations of these master functions with weights J_d, but arbitrary such combinations need not be real-rooted. On r>=1/2 every coefficient in u is nonnegative (divide by r for even order), hence W(r) admits an exact completely monotone derivative-sign *positive* expansion in the increasing variable u: all derivatives of the resulting polynomial are nonnegative on u>=0. This is absolute monotonicity, not complete monotonicity.

## Exact replay

In sign normalization set R=2r and v=R²-1. The two formulas become sum_j 4^(k-j)(2j+1)! b_(k,j) v^j at odd size; R times sum_j 4^(k-j)(2j+2)! b_(k,j) v^j at even size. Independently generate integer polynomials by the differential recurrence D_s=2R+(R²-1) d/dR and compare with the expanded central-factorial series. All 1830 coefficients through order60 agree exactly using BigInt. Algebra proves every order.

Three archive lenses: [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Hardy's [sharp integral lattice](https://github.com/eliottcassidy2000/each-problem/commit/9945bbd2c8d98d16a9c567a5d540460040a1ae2c) and Heraclitus's coefficientwise valuation tariff likewise distinguish a unimodular triangular transformation from retaining only one scalar. Here a positive central-factorial triangle and a strict Rolle interlacing arise from the same differential operator. No global Hamilton extremum or Chan-Pak claim.
