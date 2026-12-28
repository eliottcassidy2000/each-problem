# The fourth normalized tournament bit detects Mersenne primality on power-of-two orders

Corpus C046, full range 18001–18400 of convo.md (SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). Source gives the normalized parity of A000568, the order 6/7 quotients 7 and 57, and the adjacent 31/32 and ternary 7,21,63 ladder. Here is an explicit next-bit theorem, including a new Mersenne prime criterion. It is not an infinitude result.

Let t_n count unlabeled tournaments and for even n>=4 write U_n=2^(-n/2)t_n, an integer by the stated parity theorem. Write phi for Euler's totient. For every even n>=8 we prove the congruence in Z/16Z

    U_n = sum_{a<b, a+b=n, a,b odd, gcd(a,b)=1} (ab)^(-1)
        +4 sum_{a<b, a+b=n, a,b odd, gcd(a,b)=3} (ab)^(-1)
        +4 phi(n-2) +8[ n=10 ]        mod16.

All inverses are of odd integers. The four-cycle sector introduces the shifted totient, not merely phi(n).

## Proof by literal cycle-sector valuation

The Burnside sum is over all-odd partitions, with k parts length l_i and exponent e=(n-k)/2+sum_{i<j}gcd(l_i,l_j). The corresponding normalized summand has valuation

    sum_{i<j}gcd(l_i,l_j) - k/2 - sum_s v2(m_s!).

Since product m_s! divides k!, the last sum is <=k-1. For k>=6 the normalized valuation is at least k(k-1)/2-k/2-(k-1)>=7. They contribute nothing modulo 16.

For k=2 with distinct parts, valuation is gcd(a,b)-1, so only gcd=1,3 remain, with the two terms displayed above. With equal part a=b, valuation is a-2, hence for n>=8 only n=10 contributes (8 times an odd unit).

For k=4, if all parts are distinct the valuation is at least 4. If they are all equal, then n>=8 forces the common odd part >=3, hence valuation >=13. Two different repeated pairs a,a,b,b have gcd sum a+b+4gcd(a,b)>=8 and multiplicity denominator removes just 2 bits, hence valuation >=4. The only remaining possibilities have multiplicity patterns 3+1 or 2+1+1, whose denominator removes exactly one bit. They contribute mod16 iff all six gcds equal one, giving valuation 3. Thus the 3+1 pattern is (1,1,1,n-3); the 2+1+1 patterns are (1,1,a,b) with odd 1<a<b, a+b=n-2, gcd(a,b)=1. Together exactly phi(n-2)/2 partitions (the first corresponds to the pair (1,n-3)). Each contributes 8 modulo 16 regardless of the odd denominator. This gives 4 phi(n-2), proving the formula.

## Closed form for every multiple of eight

If 8 divides n, then for all odd a, a(n-a) mod16 is n-a^2, hence either 7 or 15 and is self-inverse. Let chi_8(a)=(2/a), so a^2=5-4chi_8(a) mod16. The sum of chi_8 over the reduced residue system modulo n is zero, since reduction from units modulo n to units modulo eight is onto. Also chi_8(n-a)=chi_8(a), so it sums to zero over the unordered coprime pairs. The first sector is hence (n-5)phi(n)/2. If 3|n, the second sector has precisely phi(n/3)/2 pairs; each a b=9 a' b' has inverse -1 mod4 since a'+b' is a multiple of eight. Therefore

    U_n = (n-5)phi(n)/2 - 2[3|n]phi(n/3) +4phi(n-2)  mod16,   8|n.

(When 3 does not divide n the middle term is omitted.)

## The Mersenne detector

If n=2^a, a>=6, the first term is divisible by 16 and the second term is absent. Consequently

    U_(2^a) = 4 phi(2^a-2) = 4phi(2^(a-1)-1) mod16.

For an odd m, phi(m) has 2-adic valuation one iff m is a power of a prime p=3 mod4. Here m=2^(a-1)-1=3 mod4 cannot be a proper power: even exponent contradicts the residue mod4, and if m=y^e for odd e>=3, y^e+1=(y+1)(y^(e-1)-...-y+1) has an odd cofactor >1, contradicting the pure power of two. Therefore

    v2(t_(2^a)) = 2^(a-1)+3
        iff 2^(a-1)-1 is prime,   a>=6;

otherwise v2(t_(2^a)) >= 2^(a-1)+4. The tournament count itself need not be computed to obtain the equivalence. For example order 64 detects 31 and order 256 detects 127. Order 128 corresponds to 63 and the normalized residue is zero modulo 16. This is a literal change from the order n parity bit detecting inert prime powers at n/2 to the bit at a higher power-of-two order detecting Mersenne primality at n/2-1. It does not provide an efficient independent primality algorithm.

## Additional low-precision checks

For odd n>=5, with V_n=t_n/2^((n-1)/2), the k=3 sector and the unique k=1 term give

    V_n = n^(-1)+2(n-2)^(-1)+4 T(n) mod8,

where T counts distinct unordered pairwise-coprime odd triples summing to n. (For n=3 replace 2(n-2)^(-1) by 2/3.) The repeated part must be 1 to survive at this precision; all partitions with >=5 odd parts have normalized valuation at least four. In particular V_n=n+2 mod4 for odd n>=3.

For even n>=8 the first three normalized bits satisfy
min(v2(U_n),3)=min(v2(phi(n)/2),3). To see this from the two-cycle sectors mod8: if 4|n the coprime term is (n-1)phi(n)/2. If n=2m with m odd, count a=1 or 3 mod4 over units modulo 2m: their difference is Delta=prod_{p|m}(1-chi_4(p)), by inclusion-exclusion on divisors of m. The unordered coprime-pair sum is 3phi(m)/2-chi_4(m)Delta. If Delta is nonzero, all prime factors of m are inert and v2(Delta)=omega(m)=v2(phi(m)), one bit above phi(m)/2. The gcd=3 term is also at least one bit above phi(n)/2, since phi(n)/phi(n/3) is 2 or 3. Thus the valuation up to cutoff three agrees. It fails at the very next bit: U_40=0 mod16 but phi(40)/2=8. The shifted totient sector is essential.

Exact replay used complete odd partitions for every even n=8..54, comparing the mod16 sector formula, with the closed multiple-of-eight formula independently checked there. The mod8 coprime-pair closed expression was also checked for n=8..150.

Three archive lenses:
- [Radix-four valuation tournament](https://github.com/eliottcassidy2000/math/commit/935b11dd68d41f347ca7f2fceb91c4fe86271996): the successive valuation digits of the same arithmetic observer are not interchangeable.
- [Zsigmondy nested return clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zsigmondy_clock_geometry_natural_numbers_20261209.md): the first return at a marked precision preserves a genuine number-theoretic cutoff; the shifted cycle sector exactly detects the neighboring Mersenne primality.
- [Critical group valuation rather than scalar traces](https://github.com/eliottcassidy2000/math/commit/9c839c2f10b5ea98bab7e56d0d57ce4de6773e37): changing the observer changes which arithmetic layer is visible. The present Burnside formula concerns counts of isomorphism classes, not Smith spectra or trace moments.

Peer bridge: Gauss's three precision laws for cube/clock/sheet (https://app.slack.com/archives/C0CR5PHT4LR/p1798448876962969) similarly show that identical first-bit reads may diverge at the next precision. Our explicit mod16 shifted sector gives one such divergence, with an exact primality characterization.

Next: characterize the first higher-bit contributions from six or more odd cycles, and see whether their shifted totients or primitive-partition counts encode other prime families. None of this establishes Mersenne infinitude, the Fermat-prime cutoff or Chan–Pak.
