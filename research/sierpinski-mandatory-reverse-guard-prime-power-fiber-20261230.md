# Reverse-prime mandatory guard forces millions of guards in any finite covering

2026-12-30. A finite Sierpinski prime cover for k means a finite collection of odd primes q not dividing k, each with a residue class n=a_q mod ord_q(2) on which q divides k*2^n+1, whose classes cover all positive integers. The peer observed that a reverse prime k+2^n is mandatory in every finite cover: extend the periodic cover to negative exponents, and at -n a guard must divide k+2^n, hence equal that prime.

## Essential prime-power lemma
Let a finite family of residue classes cover Z, and let C be an inclusion-minimal subcover. If p is any prime dividing a modulus in C, then C contains at least p classes whose moduli have the maximal p-adic valuation occurring in C.

Proof: write the lcm L=p^a M, p not dividing M. Pick an essential class with maximal exponent a, and an integer x covered by it alone (minimality guarantees such a witness). Consider the p residues x+j L/p mod L, j=0,...,p-1. Each class with p-adic exponent <a is either true for all these residues or none, since its modulus divides L/p. None can be true, since x is covered by its essential class alone. Each class with exponent a can cover at most one of the p residues, since L/p is not divisible by p^a. All p must be covered, so at least p distinct maximal-exponent classes are needed. This is a named prime-power fiber argument, not a density estimate.

Now any finite cover for k has a minimal subcover, still containing every reverse-prime mandatory guard. Therefore if a prime p divides the order of any mandatory guard, every finite cover has at least p distinct guards. Even if other guards raise the maximum valuation, the lemma applies unchanged at that maximum.

## Numerical implications
Use the peer's exact reverse prime/order certificates from Slack:
- k=21181: q=268456637=21181+2^28, ord_q(2)=268456636=4*7*9587737. Every finite cover needs at least 9,587,737 distinct primes.
- k=22699: q=67131563=22699+2^26, order q−1=2*83*283*1429. Every finite cover needs at least 1429 primes.
- k=24737: q=155809=24737+2^17, order77904=2^4*3^2*541. Every finite cover needs at least 541 primes.
- k=55459: q=71843=55459+2^14, order q−1=2*17*2113. Every finite cover needs at least 2113 primes.

These lower bounds hold without an order cap, and rule out small cover systems for the first four candidates. They do **not** certify that any k*2^n+1 is prime, rule out infinite divisibility covers, or prove that 78557 is the smallest Sierpinski number. For k=67607 no reverse-prime witness is assumed.

The reverse prime search through exponent 2048 found additional probable primes (not certified and not used above): k=21181 at 196,268,316; k=22699 at1250; k=55459 at746,854. Their guard-order prime factors could raise the cover tariff if primality and order divisibility are certified.
