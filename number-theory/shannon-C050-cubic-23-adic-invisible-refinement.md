# Arbitrarily deep invisible 23-adic defects in the ternary decimal tower

Conversation chunk 50 (lines 20765–21189), independent read. The source connects the decimal three-coordinate CRT, ternary multiplicity/cyclotomic profile, the polynomial f(X)=X³−X+1, discriminant −23, and the Chan–Pak seed 23. The latter is an analogy, not a proof transfer.

**Theorem.** Let x_j=10^(3^j), N_j=f(x_j), j≥0. For every r≥1 there is exactly one congruence class of j with 23^r | N_j. For r=1 the class is 2 mod5; for r≥2 it has period H_r=55·23^(r−2). The classes are nested. In particular every finite positive valuation occurs infinitely often and the valuations are unbounded. Nevertheless gcd(N_j,x_j(x_j−1)(x_j+1))=1 at every rung, and the prime 23 is absent from all those moduli. The least positive width multiplier h for which 23^r | 10^(2h·3^j)−1 is exactly 11·23^(r−1), independently of j.

Proof. Mod23, f(X)=(X+10)^2(X+3), and 10 has order22. The roots 20,13 have discrete logarithms9,12 respectively. Every exponent 3^j is odd, so only the simple root 20 occurs, iff 3^j=9 mod22, i.e. j=2 mod5. Its derivative is 3·20²−1≡3 mod23 (indeed 1199≡3). For the next rung, ord_(23²)(10)=506 because 10^22≡185 mod529. On j=2+5t, the exponent mod23 runs through 11 distinct values because 3^5 has order11 mod23. The unique lift of the simple root modulo529 is hit exactly at t=5 mod11, as direct modular exponentiation of the 11 options shows. Hence j=27 mod55.

For r≥2, ord_(23^r)(10)=22·23^(r−1) by LTE, and ord_(23^(r−1))(3) on the factor 3^5 is 11·23^(r−2), because 3^55≡185 mod529. Thus x_j is periodic modulo23^r on the original class, with period H_r. If j is a solution at rung r then for a=0,...,22, the exponent difference
    3^(j+aH_r)−3^j
is divisible by 22·23^(r−1) and its quotient modulo23 is a times a fixed unit, by the binomial expansion and v23(3^H_r−1)=r−1. Raising 10 gives x_(j+aH_r)−x_j divisible by 23^r with quotient ranging over all residues mod23. The nonzero derivative of f makes exactly one of these 23 lifts a solution at rung r+1. Induction proves the theorem. The exact derivative congruence can equally be read at −3: 3·9−1=26≡3.

Every N_j≡1 mod x_j³−x_j; and 23 cannot divide x_j(x_j²−1), since 22 does not divide 2·3^j. The multiplier result follows directly from the order of 10 modulo 23^r. Thus the invisible defect can require arbitrarily high precision; a single new eleven-fold width sees the prime but only its first power. Additional 23-adic width is genuinely required.

Exact lifting replay (r, least nonnegative address, period):
1,2,5
2,27,55
3,1072,1265
4,13722,29095
5,159197,669185
6,10196972,15391255
7,25588227,353998865
8,3211578012,8141973895
9,109057238647,187265399585
10,1794445834912,4307104190455
Use repeated squaring to reduce 3^j modulo 22·23^(r−1), then 10 to that exponent modulo23^r. Eleven initial candidates plus 23 candidates per subsequent lift. Also checked first 100 addresses directly.

Consequences: the density of j with valuation at least r is 1/H_r, defining H_1=5; exact valuation density differences follow. The original CRT encoding is injective modulo its own modulus, but its prime-admissibility observer is blind to these arbitrarily deep defects. This connects to the named overflow bit repair and signed Collatz physical-word lattice. The argument does not show all sufficiently large N_j composite, nor prove Chan–Pak.