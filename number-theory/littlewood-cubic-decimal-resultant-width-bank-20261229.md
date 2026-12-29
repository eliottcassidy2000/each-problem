# Finite width banks for the ternary decimal cubic: first extra primes 59 and 223

This extends the [23-adic invisible defect ladder](https://github.com/eliottcassidy2000/each-problem/commit/544fc4eff82ad73bf9710c92636709855d3fbae5) using a resultant filter rather than searching only a bounded list of primes. Define x_j=10^(3^j), f(X)=X³−X+1. A width multiplier h sees a prime defect at address j precisely when p divides both f(x_j) and x_j^(2h)−1.

## Finite exact candidate bank

Every such p divides R_h=|Res(f,X^(2h)−1)|. Let C be multiplication by X on Z[X]/(f) in the ordered basis (1,X,X²):

C=[[0,0,−1],[1,0,1],[0,1,0]].

Then R_h=|det(C^(2h)−I)|. It is a positive integer: the cubic is irreducible by the rational root test, and cannot be cyclotomic since its odd degree is3 and it has no ±1 root. The resultant is exactly computable by multiplying reduced polynomials using X³=X−1. Thus a finite width bank sees only primes from the finite union of these resultant factors, uniformly over all addresses and all defect valuations.

For p≠2,5 let ord_p(10)=3^a m with gcd(m,3)=1. On j≥a the WIDTH condition is equivalent to m|2h. This is just the divisibility of 2h·3^j by the order. The actual cubic-root condition is separate: iterate x→x³ in F_p starting at10 until its orbit is periodic. The eventual period is ord_m(3), with period1 if m=1; actual captured addresses are the root positions satisfying both tests. This is a finite deterministic process even if the early transient contains an additional root. At p=2 or5, x_j=0 and f(x_j)=1 modp, so there is no defect.

## Small-width census with exact coverage

Trial-factor the exact R_h for every h=1,...,40; for every prime factor run the COMPLETE cube orbit, checking the two simultaneous congruences. The only positive hits (all are eventual) are:

h=11,22,33: p=23; j≡2 mod5.
h=29: p=59; j≡9 mod28.
h=37: p=223; j≡16 mod18, with preperiod1 and no transient hits.

Hence h=29 is the smallest positive width which detects ANY prime other than23, not merely the first in a small-prime sample. R_29=12117361=59⁴. At h=37, R_37=1089280741=149·223·32783; only223 passes the full orbit/width test. A warning is h=25: R_25=1278761=11·101·1151, and 1151 itself has a cubic-root address in its orbit, but ord_1151(10)=575, which does not divide 50·3^j. Thus the resultant alone, or the orbit-root check alone, is not enough.

The extra bank {29,37} sees address density exactly 1/28+1/18=23/252, since the first class is odd j and the second is even, so they are disjoint. Including h=11 gives density 1/5+(4/5)(23/252)=86/315 because 5 is coprime to28 and18. This is a positive-density explicit bank for NON-23 defects as requested, not an assertion that every N_j has one of these other prime divisors.

## Reproducible finite calculation

For each h, reduce X^(2h) mod f, then subtract1 to obtain vector a. Multiplication by X sends (a0,a1,a2) to (−a2,a0+a2,a1). Let b=Xa, c=Xb. The absolute determinant of the three columns (a,b,c) is R_h; factor by trial division to sqrt of the remaining cofactor. For each p run:

x=10 mod p; j=0; seen={}
while x not in seen:
    seen[x]=j
    mark j iff (x³−x+1)%p=0 and pow_mod(x,2h,p)=1
    x=pow_mod(x,3,p); j=j+1
split marks at the first index of the repeated x; reduce the periodic marks modulo the final period.

All numerical steps use exact integers. Independent reviewer used companion-matrix powers rather than reduced polynomial powers and reproduced every hit over 6,767 orbit-state tests. No untested prime can enter this finite h≤40 range because a simultaneous root must divide the nonzero resultant.

## Connections

- [23-adic named address](https://github.com/eliottcassidy2000/each-problem/commit/544fc4eff82ad73bf9710c92636709855d3fbae5) supplies the indefinitely deep single-prime ladder; here the resultant names ALL eligible primes for a fixed extra width.
- [Exact format mismatch](https://github.com/eliottcassidy2000/each-problem/commit/d0be046afe9da8af40ceb8f7ce11e9c1e632713a) is the finite analogy: a candidate register must pass both the root and the actual supported grammar/width condition, not one alone.
- [Return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separate two periodic mechanisms. Here multiplicative order names the width, while the cube orbit names the address; replacing one with the other produces false positives (as at p=1151).

The bank is finite and positive-density in j, not a classification of all cubic prime divisors, composite values, Fermat primes or Chan–Pak.
