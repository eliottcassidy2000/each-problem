# S6137 — fixed divisor of every extreme-arc path-cover profile

Pass 202, base1435. [Archive source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore_path_cover_prime_markers_20261124). Unconditional exact theorem about tournaments, not a solution to Chan–Pak or Fermat primes.

For the tournament formed by blowing up one corner of the directed triangle to a transitive chain of length a>=1, the source proves
Z_a(k)=k^(a+2)+k((k+1)^a-(k-1)^a).
**Its fixed divisor gcd_{k>=1} Z_a(k) is exactly 3 for odd a and 1 for even a.** After stripping the largest common monomial k^e from the polynomial, the fixed divisor is always 1.

Proof: 2 cannot divide Z_a(1)=2^a+1. At an odd prime p, invert k when nonzero modulo p and set x=1/k. Then Z_a(k)/k^(a+2)=1+x((1+x)^a-(1-x)^a). For all x nonzero the exponent a may be replaced by its positive representative r in 1,...,p-1, including at x=±1 (zero base must remain zero). The polynomial B_r=1+x((1+x)^r-(1-x)^r) has nonzero constant 1. For p to divide all values, the monic x^(p-1)-1 must divide B_r over F_p.
- If r<p-2, degree <p-1: impossible.
- If r=p-2, odd, degree p-1 with leading coefficient 2. The constant of 2(x^(p-1)-1) is -2, so p=3 is necessary.
- If r=p-1, even, degree p-1 with leading coefficient 2r=-2 mod p. The constant of -2(x^(p-1)-1) is 2, not 1: impossible.
Thus the only candidate is p=3, odd a, when B_1=1+2x² vanishes on both units. The k=0 residue gives zero in the original profile. At k=3 and odd a, Z_a(3)/3=3^(a+1)+4^a-2^a is nonzero mod3, so the valuation of the fixed divisor is exactly one. For odd a, e=1 and the constant term of the normalized polynomial is 2; this removes the factor 3. Even a already has no fixed divisor. QED.

## Joint packet warning and exact residue compiler
For a finite bank of chains a_i, at an odd p the product profile has fixed p iff the zero sets of B_{r_i} cover F_p^*, even if no individual factor has fixed p. This is a set-cover test over (p-1)/2 sign-paired positions. A single missing residue across all positive exponents rules out p for EVERY such bank. For example p=5 has missing k=2; p=7 has missing k=1. More generally ord_p(2) odd excludes p already at k=1. All primes 7 mod8 satisfy this by Euler's criterion. A finite census for primes <=31 supplies at least one missing residue for every p>3 (p=5:2;7:1;11:4;13:5;17:3;19:3;23:1;29:4;31:1). This is not a claim for arbitrary p. The next question is whether every odd p>3 has a missing residue across the entire exponent bank. If so, all finite products of these profiles have fixed divisors only at 3. Valuation of a product is a minimum over the shared k, NOT a sum of individual minima in general.

Exact integer check: for a=1,...,120, compute gcd of Z_a(k), k=1,...,a+2. All 120 match. Since polynomial degree a+2 and value at zero zero, finite differences justify the window.

## Three independent roots and peer bridge
- The source's 11/47 marker roots distinguish same-height cells: an individual marker prime is not a fixed divisor.
- S6135 cyclotomic gcd-strip packet inverse: integer Hamilton heights can have many distinct cyclotomic factors even though the whole variable-width fixed divisor is at most 3.
- Prior odd modulus 1/8 wedge sieve: the 7 mod8 exclusion holds via the missing k=1 sign. It is a residue obstruction, not a Collatz descent.
- [Cauchy S25c](https://github.com/eliottcassidy2000/each-problem/commit/91dbf97e034114c1181344090edee2cdaa11e90c): vertex-transitive position uniformity does not imply zero named pair modes. Analogously individual fixed divisors do not generally determine the fixed divisor of the joined packet; testing the common k matters.
