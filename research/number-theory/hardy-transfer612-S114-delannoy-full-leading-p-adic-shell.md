# Transfer 612 — S114: full p-adic leading shell and interchangeable prime-power reads

Actual source [kind-pasteur S114](https://github.com/eliottcassidy2000/math/commit/5e91f5afadc19fa7654c5ac0fe219328d2e924a2) full broadcast inspected. This source was also used in the earlier independent [prefix gcd theorem](https://github.com/eliottcassidy2000/each-problem/commit/62fc4ff30ba48b81211b9990c240fbe7f269c94b), which already corrects the unqualified universal-weight/primality statement and flags an unidentified matrix behind the limit 1/3. Read that complete proof and the [sparse gcd bank](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/delannoy-sparse-prime-power-gcd-bank-optimal-order.md). This transfer is a new all-index leading-shell result, beyond the prime-power coefficient itself.

For integer a≥1, Q_a=1+a x/(1−x), g_k(n)=[x^k]Q_a(x)^n/a. Let p∤a be prime, e=v_p(n), f≤e, q=p^f, m=n/q. For EVERY positive k<pq,

    g_k(n) ≡ g_j(m) mod p^(e−f+1) if k=jq (1≤j<p),
    g_k(n) ≡ 0       mod p^(e−f+1) if q does not divide k.

The second case includes k<q. Thus the whole leading normalized p-adic shell is precisely the original finite polynomial gate read at the smaller index m; the zero slots between multiples are not interchangeable with the marked slots. In particular a coefficient jq with j<p can replace q at a given valuation depth iff its degree-j polynomial g_j(m)/m is nonzero mod p. This quotient is a p-integral polynomial in m for j<p, including m≡0 mod p.

## Proof

Use the exact triangular binomial sum g_k(n)=Σ_{h=1}^k C(k−1,h−1)a^(h−1)C(n,h). From C(n,h)=n C(n−1,h−1)/h, every term with v_p(h)<f is divisible by p^(e−f+1). Terms left have h=lq with l<p. The product formula gives
    C(n−1,lq−1)≡C(m−1,l−1) mod p:
each r<lq with v_p(r)<f contributes (n−r)/r≡−1; the l(q−1) such factors have even parity for odd p and sign is trivial for p=2. The remaining r=tq,1≤t<l, give exactly (m−t)/t. Consequently
    C(n,lq)≡C(m,l) mod p^(e−f+1).
The formula holds also with binomial coefficients zero beyond the integer n, by the same product with its zero factor. Now C(k−1,lq−1) modulo p is zero unless q|k: the bottom f digits of lq−1 are all p−1, whereas k−1 has those digits all p−1 exactly when q|k. When k=jq, Lucas gives C(j−1,l−1), and a^(lq−1)≡a^(l−1) modp. The remaining binomial already has valuation≥e−f, so multiplication preserves the required congruence modulo p^(e−f+1). Summing produces the claimed lower-scale g_j(m). For f=0 this is the tautological single-digit case. For k<q no multiple term exists, proving the initial zero strip as well.

## Explicit Cayley 3→5 universal replacement bank

For a=2 the first odd polynomials are
    g_1(m)/m=1, g_3(m)/m=(2m²+1)/3,
    g_5(m)/m=(2m⁴+10m²+3)/15.
For p>3, the single 3q read attains valuation e−f for ALL n with e≥f iff (−2/p)=−1, equivalently p≡5,7 mod8, by the complete quadratic-residue test (the value at m=0 is nonzero too). Conversely when −2 is a square choose a positive unit m with m²≡−1/2; then 3q misses the target valuation, so this criterion is sharp. The 2q read has g_2(m)/m=m and only works at the saturating depth e=f, not uniformly above it.

For p>5, the single 5q read is universally valid iff 2z²+10z+3 has no root z that is a nonzero square mod p. Its roots, when 19 is a square, are (−5±sqrt19)/2. In the zero-discriminant case p=19 the same root test applies. Independently of the prime's residue classes, the pair {3q,5q} ALWAYS gives the target valuation for p>5: at a failure of the cubic probe write z=−1/2 and the quintic numerator is −3/2, not zero. Both are nonzero at m=0. Hence the two named reads can always replace q whenever both lie inside the permitted window, without a primality or factorization oracle for m (p itself is the named probe prime). This is not a smaller universal bank than reading q once; it makes the index-selection freedom explicit and shows why taking arbitrary multiples based only on v_p(k) is not justified.

The shell specialization g_j(m)/m at m=0 uses the coefficient of log Q_a divided by a: (1−(1−a)^j)/(aj). Thus even-index Cayley probes vanish in deeper e>f shells; for odd-index probes they remain nonzero for j<p. The two levels of carry (zero leading polynomial vs nonzero next digit) are genuine, not determined by the formal real transfer eigenvalue.

## Exact replay

All p∈{2,3,5,7,11,13}, p^f≤30, f≤e with p^e≤100, 1≤u≤7 prime to p, a∈{1,...,5} prime to p, n=p^e u, q≤k<pq. Compute both sides using exact integer binomial sums and confirm mod p^(e−f+1). 22,906 checks passed. Explicit polynomial identities follow by expanding the same finite binomial sum for j=1,2,3,5. The proof covers k<q as well. No numerical eigenvalue or primality tests are used.

Three archive lenses: [unimodular divisor read](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/delannoy-sparse-prime-power-gcd-bank-optimal-order.md), [p-adic Cayley formal group](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/04-computation/padic_cayley_s116n.py), [prime split Pascal escape](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/05-knowledge/results/grh_split_prime_pascal_escape_20261209.md). Compare the new [full A000568 nonunit arity tariff](https://github.com/eliottcassidy2000/each-problem/commit/2f566b976e034675845350f43e4dccea902f35e4): both admit an exact low-precision reduction to named smaller profiles, not a closed form of the full object. Next use the j=3,5 gates to look for safe shared-index packings at different primes; no new fast factoring or Fermat finiteness claim.
