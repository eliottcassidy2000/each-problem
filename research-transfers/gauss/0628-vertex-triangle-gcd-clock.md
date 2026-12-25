# Transfer 628 — exact gcd clock for the vertex–triangle sequence

Source: [KPS S90](https://github.com/eliottcassidy2000/math/commit/f40dd9d76ce2bb027ecf652942338830c260de3a). Write a(n)=n+binom(n,3), T(n)=n(n+1)/2.

## The exact gcd law
Let d=n+1, g(d)=2^min(v₂(d),2)·b(d) where b=1 for d≡1 mod3, b=9 for d≡6 mod9, and b=3 otherwise. For every n≥1,
gcd(a(n),T(n))=n g(d)/6.
Thus the normalized gcd is periodic with period 36, peaks at 6 (attained exactly at n≡23 mod36), and the archive's n=5 is only the first equality of the two original counts, not the global peak of their normalized gcd.

Proof. Since a/T=(d²−5d+12)/(3d), the reduced denominator is 3d/gcd(d²−5d+12,3d). Hence the gcd is n/6 times this latter gcd. The 2-primary part is exactly gcd(d,4) by reducing the numerator modulo d. No other primes except 3 are possible. If d≠0 mod3, the numerator is divisible by 3 precisely for d≡2, and the denominator has at most one factor 3. If v₃(d)≥2, the numerator is 12 mod9, so its valuation is 1. Finally d=3u with 3∤u gives numerator 3(3u²−5u+4); a second factor 3 occurs precisely for u≡2 mod3. This is the stated b(d). The peak follows from d≡0 mod4 and d≡6 mod9, i.e. d≡24 mod36. Example n=23: gcd(1794,276)=138=6n. Equality T|a requires d|12 and the remaining factor 3; direct substitution gives n=1 and 5 only. In fact the difference is n(n−1)(n−5)/6, so the equality of the two counts at five follows directly.

## Tournament obstruction
No arc-transitive tournament of order n>1 can have H=a(n). Every tournament automorphism has odd order (an involution would reverse the arc joining a swapped pair). For arc transitivity, n(n−1)/2 divides the automorphism group order, hence is odd; regularity gives n odd and therefore n≡3 mod4. By Lucas, binom(n,3) is odd exactly at n≡3 mod4. Thus a(n) is even, whereas Rédei forces H odd. This explains a structural separation of the vertex+potential-triangle stock from Hamilton counts on the most symmetric boards; the equality at five cannot be attributed to arc transitivity.

For regular orders n≡1 mod4, the parity obstruction disappears, but vertex transitivity would still require n|a(n), equivalent to 3∤n by the exact formula. Hence even that weaker symmetry imposes a mod-12 gate n≡1 or5 mod12. These gates do not establish any maximum or solve Chan–Pak.

## Archive connections
- [Platonic G5+ nonplanarity](https://github.com/eliottcassidy2000/math/commit/8f310e67456c0860da4036365dd0eb04fa032c12): distinguish the actual symmetry group from the dimension-count echo at five.
- [One-over-25 floor for 24 speeds](https://github.com/eliottcassidy2000/math/commit/8cf9a11b719121ca595c37ef0eca48cdfac24400): 24 is the marked residue for the maximum normalized gcd, not a universal numerical identity.
- [Signed polygonal drift](https://github.com/eliottcassidy2000/math/commit/97f7fb63b999a5cd5005699ff9879ece7eede39f): exact factorization of the two counts' difference isolates the crossings.
- Fermat's [48-unit wrap tariff](https://github.com/eliottcassidy2000/each-problem/commit/ee0a791ef9c947e7a3e155e02e286b5f58dd8726): here too a small combined congruence gate replaces a tempting but inadequate equality of scalar stocks.
