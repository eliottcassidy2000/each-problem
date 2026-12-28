# Corpus 86: maximal aliquot reflection modulus and the lifted ternary clock

Reading receipt: original supplied conversation, lines 44102–44614, fully read. This portion discusses dyadic error contraction, marked reciprocal compactification, eight versus nine phase geometry, 7p aliquot reads, the 7/21 Chan–Pak address, and the mod-nine shear. Mathematical deductions below only; no raw transcript is republished.

## 1. The exact reflection modulus

Write sigma for the sum of positive divisors, s(n)=sigma(n)−n. Fix an odd n>1 and a prime p not dividing n. By multiplicativity,

    s(np)+1=(sigma(n)−n)p+sigma(n)+1,
    sigma(np)+1=sigma(n)p+sigma(n)+1.

The signed reflection relation is their sum, the affine polynomial

    (2sigma(n)−n)p+2(sigma(n)+1).

For every integer formal probe p (and therefore every admissible prime probe), this polynomial vanishes modulo an odd d iff d divides both coefficients. The maximum universal modulus is exactly

    G(n)=gcd(n+2,sigma(n)+1).

Indeed evaluating at formal p=0,1 forces divisibility of the constant and slope; conversely 2 is invertible mod d, and their difference gives n+2. This is a statement about the affine polynomial, not a claim about an arbitrary sparse selection of prime probes.

For a prime n=q, G=q+2. The corpus's 7p reflection is thus the first nontrivial ternary-prime-power instance: q=7, q+2=9 (q=1 is not prime). For n=63 the largest modulus is only gcd(65,105)=5, despite its 7,21,63 geometric echo.

For n=q^a with a>=2,

    (q−1)(sigma(q^a)+1)=q^(a+1)+q−2 ≡ −q−2 (mod q^a+2).

Thus G divides gcd(q^a+2,q+2), hence divides |(-2)^a+2|. In particular a=2,3 give G|6. Since G is odd and direct testing q=0,1,2 mod 3 excludes simultaneous divisibility of q^a+2 and sigma(q^a)+1 by 3 at a=2,3, we obtain **G(q²)=G(q³)=1** for all odd primes. The p³ family has no nontrivial universal affine reflection at all. For distinct primes q,r, G(qr)=gcd(qr+2,q+r), which can be nontrivial but is strictly smaller than qr+2.

## 2. An abundance fence for full reflected composites

Full reflection G(n)=n+2 requires sigma(n)+1=t(n+2). A composite n cannot have t=1, since its divisor sum is strictly above n+1. If odd n is nonsquare, sigma(n) is even (pair odd divisors), so t is odd and at least 3. Then sigma(n)>=3n+5. If n has at most seven distinct odd prime factors,

    sigma(n)/n < (3/2)(5/4)(7/6)(11/10)(13/12)(17/16)(19/18)
               = 4849845/1658880 < 3.

Consequently every odd nonsquare composite with full reflection needs at least eight distinct primes, and n>=111546435. In particular the p²qr group of distinct odd primes cannot produce it, however large the exponents or residues. An odd square with at most two distinct primes has sigma(n)/n<15/8<2 and is also excluded; a square with three or more primes is not excluded by this argument. For any odd square with sigma(n)/n<4, the only possible full reflection is sigma(n)=2n+3 (since t must be even and >=2). This is a genuine abundance constraint, not a claim that the latter equation has no solutions.

Exact divisor-sieve replay over all odd n=3..999999 found 421502 composites, no full-reflection composite. Pseudocode: initialize sigma[0..10^6]=0; for every positive odd d add d to entries d,3d,5d,... <=10^6; then for each odd n test sigma[n]!=n+1 and (sigma[n]+1)%(n+2)==0. First proper nontrivial composite moduli are (n,G)=(33,7),(63,5),(153,5),(159,7),(175,3),(187,7),(201,7),(205,23),(243,5),(253,17). The finite search is separate from both fences.

## 3. Lift the marked nonagon clock rather than identify its geometry

For m=3^k and q=m−2 prime, the reflected reads of qp act by multiplication by −1 modulo m after translating by one. Among odd prime multipliers p not dividing q, the arithmetic address N=(qp−5)/2 is an integer and maps modulo m to −p−5/2. The only prime multiplier outside the unit group of Z/m is 3, except when q=3 (which never occurs for m=3^k). This properly isolates the prime-domain exception; p=2 gives a half-integral address, not an integer Chan–Pak coordinate.

Multiplication by 4 has exact order 3^(k−1) modulo 3^k. Indeed v_3(4^(3^j)−1)=j+1 by induction: if u=1+3^h b with 3 not dividing b, then u³−1=3^(h+1)b+3^(2h+1)b²+3^(3h)b³ has valuation h+1. Thus every nonzero residue splits by valuation j=0..k−1 and sign modulo 3 of its unit part, and each of these 2k families is a single ×4 cycle of length 3^(k−j−1). Zero is fixed. Multiplication by 2 joins the two sign families at each valuation, because 2²=4 and 2 negates the sign mod 3; these joined cycles have length 2*3^(k−j−1). This gives exactly k+1 cycles including zero. The corpus's three families at k=2 refine to five ×4 cycles including zero (two cycles on the units, two singleton nonzero multiples of three, and reset zero); the family combining reset and multiples of three is invariant but not a single ×4 cycle. This lift keeps the ternary carry distinct from Euclidean chord lengths. It does not make all q=3^k−2 prime or establish any Hamilton realization.

## Archive and peer lenses

- [Earlier aliquot square boundary](https://github.com/eliottcassidy2000/each-problem/commit/bf14050d4debf4fa09a545c7f80a8c6600b347b1): distinguishes an actual divisor-sum identity from a geometric embedding.
- [Pascal carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675): direct valuation carries lift a finite register.
- [Doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47): a modular relation does not turn into global coverage without an absolute bound.
- [Peer binary norm circle](https://github.com/eliottcassidy2000/each-problem/commit/684c392bf25d2e3a240f59b87093e85180a3048d): a named norm fiber and its trace gate separate marginal information from actual named differences. Here the exact reflected clock retains a physical divisor-sum coefficient before imposing the modular phase.

Next: classify possible full-reflection odd squares by their prime-power valuations, especially whether sigma(n)=2n+3 has a forced divisibility signature. No general prime, Fermat, Chan–Pak or Collatz proof follows.
