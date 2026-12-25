# Transfer 829 — circular Rule 90: nilpotent height and the 27/125 period split

Historical source: opus S90ea (f2f972fca0b88dbb9431c1edcc7eb427807c3a02); its checkpoint changes only session metadata, but the commit message proposes circular F2 periodic orbits and chromatic height. Here is a literal operator with exact nilpotent depth and odd-field periods. No equivalence to elliptic formal-group height is assumed.

On a circular n-cell binary tape, Rule 90 acts as multiplication by u=x+x^(-1) in R=F2[x]/(x^n−1). Write n=2^a m, m odd. In characteristic two, x^n−1=(x^m−1)^(2^a), and x^m−1 is squarefree. By CRT the factor at x=1 is the nilpotent part, with u=x^(-1)(x+1)^2; every other component is invertible. Thus the eventual periodic subspace has dimension n−2^a and every tape enters it within ceil(2^a/2) steps. The entry bound is sharp on the nilpotent factor (including a=0 giving one step); if m=1 the entire system is nilpotent.

## All period counts

For a nontrivial m-th root of unity zeta over the algebraic closure, put b(zeta)=ord(zeta+zeta^(-1)), an odd multiplicative order. For t≥1, the number of states fixed by Rule90^t is precisely

2^[ 2^min(a,v2(t)) · #{zeta : zeta^m=1, zeta≠1, b(zeta) divides oddpart(t)} ].

Indeed v_(x−zeta)(u^b−1)=1 for b odd with u(zeta)^b=1, because u'=1+x^(-2) is nonzero except at zeta=1. Passing to t=2^v·oddpart(t) raises that multiplicity to 2^v, truncated by 2^a in R. The x=1 component contributes no nonzero fixed vector. Sum local kernel dimensions over all roots, or equivalently over irreducible factors weighted by their degrees. Möbius inversion over divisors of t counts exact periods. If m>1, the maximum eventual period is exactly 2^a lcm_zeta b(zeta): choose unit initial state simultaneously in the nontrivial local factors. No such factor is present at m=1, where only period 1 occurs.

If zeta has exact order d>1, the minimal field degree of zeta+zeta^(-1) is the first positive r with 2^r≡±1 mod d. Indeed equality of zeta^(2^r)+zeta^(−2^r) and zeta+zeta^(-1) means the two elements are roots of the same quadratic with product 1, giving zeta^(2^r)=zeta or zeta^(-1). Hence b divides 2^r−1. This is a genuine inversion quotient, not the field degree of zeta itself.

## Exact small and prime-power clocks

For d=3,5,7,9 the respective (r,b) are (1,1),(2,3),(3,7),(3,7). For the user's 27 versus 125 theme, both use primitive-root powers of 2 at the full cyclotomic level. For d=27, r=9 and b=511=7·73. For d=25, r=10 and b=1023=3·11·31. For d=125, r=50 and b=2^50−1=1125899906842623. This gives maximum periods:
- n=27: 511, with stable dimension 26.
- n=125: 1125899906842623, with stable dimension 124.
- multiplying either ring size by 2^a multiplies its maximal period by 2^a and gives a nilpotent component of dimension 2^a; nilpotent height is ceil(2^a/2).

The lower d=3,9 periods divide 511, and lower d=5,25 periods divide 2^50−1. The calculations do not assert primality of either Mersenne number or a general formula for b on every prime-power order.

## Exact replay of the orders

For d=p^e use polynomial Phi_d(x)=sum_{j=0}^{p-1} x^(j p^(e−1)) over F2. For the listed powers of 3 and 5, 2 has multiplicative order phi(d) mod d (check elementary modular powers), so the polynomial is irreducible; it suffices to check one primitive root. For d=7 the cyclotomic polynomial splits into two irreducibles of degree three; either root has nonzero u other than 1, since u=1 would force zeta^2+zeta+1=0 and order three. Therefore b=7 for both factors. The quotient-ring replay modulo the full Phi_7 also confirms this. Polynomial long division and binary powering establish u^B=1 for B=2^r−1 and u^(B/l) != 1 for each prime l dividing B. The following bitmask hexadecimal residues specify the certificate (bit i is coefficient of x^i). For d=27, l=7,73 yield 8048,2a9fe. For d=125:
- 3: 8000004000000000001
- 11: 42008000084210840100021
- 31: 802000000000010040000000
- 251: 1fa975eaaab3475a8d567ff9a
- 601: e5a402619e762d09621e8005e
- 1801: 3a9db303c7c890f1cb51cfce3
- 4051: 2324cd53a922ad8f1900a3140
The prime factors and residues can be replayed without using a floating-point eigenvalue or enumerating 2^125 states. All factors of the displayed B were verified by trial division.

Three archive lenses: Zeckendorf activity jet (97515b351557658eb505969130dba85fed8e9cea), binary cut/cycle charts (tournaments-and-even-graphs.md at 484e61c81f70e3a2a9fbfed08d68f6807c394ff5), and path-versus-cycle recurrence (b84afeba39c2e1176522ec348463ce1393e2ee13). Fermat's short-gap Collatz follower (Slack 1798222546.338009) is a different valuation/finite-address mechanism: both have a literal periodicity gate, but Rule90 is linear over F2 and the Collatz macro follower is not. This establishes a finite-field dynamical connection to 27 and 125, not a solution of Rule30, Pollock, or elliptic formal-group classification.
