# S546: repeated primes in Burnside are late digits, not the low parity layer

[Actual S546](https://github.com/eliottcassidy2000/math/commit/6ae2c59a5849729255f78481d9770809f3f37b95) links Goldbach diagonals, Lemoine's doubled prime and odd-cycle Burnside. There is an exact small bridge by repeated-part strata, but the doubled-prime diagonal does not govern the leading 2-adic digit.

## Additive representation identities
Let P(X)=sum_{p odd prime} X^p as a formal integral series. Put G=P^2 (ordered Goldbach pairs), U=(P^2+P(X^2))/2 (unordered pairs), L=P(X)P(X^2) (ordered role-marked Lemoine representations p+2q), and D=sum_{p<q<r} X^(p+q+r) (unordered triples of distinct odd primes). G mod 2=P(X^2) exactly; off-diagonal ordered pairs cancel mod2. The three-part identity is

P^3 = 6D + 3L - 2P(X^3).

Indeed distinct-prime triples have six permutations, a repeated pair has three, and a triple equal has one (rather than three). Consequently L mod2=P^3 mod2, while P^3 mod3=P(X^3). This is a genuine repeated-part counting bridge but a parity of zero does not imply no representation. Neither Goldbach nor Lemoine existence follows. The odd-prime restriction avoids the exceptional role of 2; the same identities hold with any marked alphabet of integer weights.

## Exact prime-restricted Burnside contribution
From the all-order [S533 valuation theorem](https://github.com/eliottcassidy2000/each-problem/commit/a5ba2ac9a2e04bc620eab19f4488e209f92c21cb), the normalized tournament-count contribution of an odd-cycle partition d is 2^(E-floor(n/2))/z_d, with E=sum(d_i-1)/2+sum gcd(d_i,d_j), z_d=prod d^m_d m_d!. Work in the 2-local rationals (odd denominators units).

For n=p+q and distinct odd primes, E=(n-2)/2+1=n/2, so the normalized contribution is 1/(pq), odd. For n=2q with equal odd primes, E=(q-1)+q=2q-1 and z=2q^2; the normalized contribution is exactly 2^(q-2)/q^2. The repeated prime diagonal increases the FIXED labeled count but DELAYS the first nonzero 2-adic contribution until normalized bit q-2. E.g. at n=14 the diagonal (7,7) is invisible in the first five normalized bits despite its largest pairwise gcd. Thus it cannot be the cause of the first parity digit.

For odd n=p+2q with distinct odd primes, type (p,q,q) has E=(n-3)/2+q+2 and z=2p q^2. Its normalized contribution is exactly 2^q/(p q^2). For triple equal (q,q,q) at n=3q the contribution is 2^(3q-2)/(3q^3). Hence Lemoine's repeated-prime strata have the same qualitative delayed-digit behavior; they are an actual sub-sum of Burnside indexed by the marked repeated prime role.

The prime-restricted two-distinct-cycle sum has mod2 equal to the parity of the number of distinct unordered Goldbach representations by odd primes. At even n>=10 its mod4 is that number times +1 if n=2 mod4 and -1 if n=0 mod4, since odd p,q have the corresponding product modulo4; the equal-prime diagonal is then invisible mod4. However the FULL normalized count's parity is phi(n)/2 mod2, counting all unordered odd coprime pairs, including composite lengths. It is not a Goldbach representation count. In particular the arithmetic identity supplies no proof that a prime stratum is present.

This corrects the "maximal resonance controls the leading structure" suggestion: large positive fixed-set entropy and early low-order 2-adic visibility are opposing quantities. Euler's independent next-Burnside-digit computation (verified sender-specific report at 02:27:32 MST) is the related higher-digit stratification; the result here isolates the prime-repetition stratum, not all partitions. No correspondence with LRC apex tightness is established.

Three archive lenses: [twin-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [odd cycle orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). No Goldbach, Lemoine, Gilbreath or Chan–Pak resolution.
