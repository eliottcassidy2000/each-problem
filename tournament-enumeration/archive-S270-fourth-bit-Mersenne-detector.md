# S270: fourth normalized bit detects shifted prime powers; fifth sees a four-cycle seam

Archive pass201. [S270 normalized even-order residue theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session270_chanpak_enumeration_20261111/bridges/PROOF.md) gives three low bits of A000568. We extend it to four and five bits, with an explicit shifted-prime detector and a faster exact CRT computation of the first genuinely four-cycle sidecar.

Write U_n=A000568(n)/2^(n/2) for even n≥4. Define c(n)=phi(n)/2, A(n)=Σ_{1≤a<n/2,gcd(a,n)=1}a, B(n)=Σ a² on the same set, and
```
R_b(n) = Σ_{1≤a<n/2,gcd(a,n)=1} [a(n−a)]^(-1) mod 2^b.
```

## 1. Exact fourth bit without a partition sum

For all even n≥4,
```
U_n ≡ R_4(n)
 + 4[3|n,n≥12] R_2(n/3)
 + 6[n=4] + 2[n=6] + 8[n=10]
 + 4[n≥6] phi(n−2)                    (mod16).
```
Moreover
```
R_4(n) ≡ −B(n)−n A(n)+4 c(n)[n≡2 mod4] (mod16),
R_2(n) ≡ (n−1)c(n)                       (mod4).
```
Proof (as in S270): normalized contribution of odd cycle partition with t cycles has v2 delta=G−3t/2+Σ popcount(m_l), G=sum pairwise gcds. For t≥6 delta≥7, so ignore. For t=2 distinct, only gcd1 and3 survive, giving R and the stated scaled terms; equal lengths a,a contribute 2^(a−2)/a², so a=3,5 give exceptions n6,n10. At t4, all distinct have delta≥4, 2+2 patterns delta≥4. A repeated pair plus distinct singles has delta3 only for (1,1,b,c) with b,c>1 distinct coprime odd; a repeated triple plus single has delta3 only for (1,1,1,b), b>1 odd. The former count is phi(n−2)/2−1 and latter count1 for n≥6. Each contributes8 mod16. The all-equal exceptional (1,1,1,1) contributes2/3=6 mod16. This proves the extra phi at the SHIFTED index n−2, not just phi(n).

For the reciprocal identity expand
```
1/[a(n−a)] ≡ −a^(-2) −n a^(-3) −n² a^(-4) −n³ a^(-5) mod16.
```
Every odd a satisfies a⁴=1 mod16. Since n even, this reduces to −a²−na−n²−n³, using oddness in the final term. n²+n³ is 0 mod16 if 4|n and12 otherwise. Sum to get the formula.

For d squarefree dividing n put r_d=floor((n−1)/(2d)); both lower-half sums are divisor queries:
```
A(n)=Σ μ(d)d r_d(r_d+1)/2,
B(n)=Σ μ(d)d² r_d(r_d+1)(2r_d+1)/6.
```
Thus O(2^omega(n)) arithmetic operations given the factorization, plus the shifted prime-power test below. No factoring benchmark is hidden.

## 2. A000568 contains an exact Mersenne-primality detector

For even m≥4, phi(m)=2 mod4 iff m=4 or m=2p^k with p odd prime ≡3 mod4. Therefore the new term 4phi(n−2) mod16 is exactly8 when n=6 or (n−2)/2 is a prime power with prime≡3 mod4; otherwise0. This can be evaluated by prime-power tests on the neighbor, without factoring the entire neighbor into general primes.

**For EVERY n divisible by64,**
```
U_n mod16 = 8 if n/2−1 is a prime power, and 0 otherwise.
```
Proof: since n multiple64, n/2 divisible32 and n/2 is divisible by every prime dividing n. Translation by n/2 pairs the full reduced-residue system into copies of the lower half and keeps the residue mod16. Units project uniformly onto all eight units mod16. Thus lower-half each residue appears phi(n)/16 times, an even number because 64|n. At n=0 mod16 the reciprocal function is −a² mod16, and its sum over eight odd residues is 8 mod16, multiplied by an even number: R_4(n)=0. If 3|n then n/3 also multiple64, phi(n/3) divisible32, so the gcd-three contribution vanishes. No small exception. n/2−1≡3 mod4, so if a prime power its prime must be3 mod4 and exponent odd. This gives the iff.

In particular, for n=2^k, k≥6:
```
 U_(2^k) ≡ 8 (mod16) iff 2^(k−1)−1 is PRIME;
 otherwise U_(2^k) ≡ 0 (mod16).
```
Indeed an odd prime power p^e+1 can be a power of2 only with e=1 for this range: even e would give 2 mod8, odd e>1 factors as (p+1) times a larger odd factor. The fourth normalized binary bit of an unlabeled tournament count at a power-of-two index is thus an EXACT Mersenne-primality read. This is an arithmetic identity, not a computational speedup for testing primes by forming huge full counts, and not a Mersenne or RH proof.

## 3. Exact fifth bit and a mandatory new sidecar

Let P4(n) count unordered sets of four DISTINCT positive odd pairwise coprime integers summing to n. Then
```
U_n ≡ R_5(n)
 + 4[3|n,n≥12] R_3(n/3)
 + 16[5|n,n≥20] R_1(n/5)
 + 22[n=4] + 18[n=6] + 8[n=10]
 + [n≥6](4(n+1)phi(n−2)+16)
 + 16[n=8] + 16 P4(n)                      (mod32).
```
Proof: t≥6 still vanish. For t2 distinct, add gcd5 with coefficient16, and gcd3's reciprocal factor9^(-1) is1 mod8; equal a=3,5 give 2/9=18 and8/25=8 mod32. For t4 all distinct, delta4 iff G=6, i.e. every pair gcd1; term16 per set. Pattern 2+2 gives delta4 only at (1,1,3,3), n8. The repeated-pair and triple patterns have odd valuation, so the same delta3 cases as mod16 are retained. For (1,1,b,c) the weight mod32 is8/(bc)=8(n+1) mod32 because b+c=n−2; for (1,1,1,b) it is8/(3b)=8(3−n). Combined these give 8(n+1)(phi(n−2)/2−1)+8(3−n)=4(n+1)phi(n−2)+16 mod32. The all-equal exceptional weight2/3 is22. All surviving strata accounted.

For any b the two-cycle sidecar R_b is computable with O(2^b·2^omega(n)) operations given factorization: odd a only, inclusion-exclude odd squarefree divisors d of n, and count positive multiples a=dj, j odd, in each residue modulo2^b up to floor((n−1)/(2d)). The reciprocal weight is periodic; interval counts are floor differences. Thus the fifth bit's genuinely new complexity is the coprime quadruple sidecar, not the two-cycle inverse. It cannot be discarded in favor of the listed lower-order data: n=74 and202 both have n mod32=10, R5=6, no gcd3 or5 term and phi(n−2)=0 mod8, but P4 equals120 and2809 respectively. Their fifth-bit outputs differ.

## 4. Exact O(n^(2+o(1))) sieve for the four-cycle sidecar

Rather than enumerate triples a<b<c with d determined, loop over the smallest two odd lengths a<b with gcd(a,b)=1. Let s=n−a−b. The third length c must satisfy b<c<s/2 and be odd; fourth d=s−c. Conditions:
* for every odd prime p|s, forbid c≡0 modp (gcd(c,d)=1);
* for every odd prime p|ab, forbid c≡0 and c≡s modp (coprimality of both remaining lengths with a,b).
Duplicate forbidden residues are merged. Inclusion-exclusion over primes using CRT counts each interval exactly, keeping parity via c≡1 mod2. The number of terms per (a,b) is ≤3^omega(abs) since each prime has ≤2 forbidden residues. Factor a,b,s using a smallest-prime-factor sieve up to n; the maximal omega(abs) is O(log n/loglog n). Thus O(n^(2+o(1))) arithmetic operations (with standard integer-factor precomputation), instead of enumerating O(n³) triples. One may take parity throughout. Still not a factorization-only huge-index shortcut for bit5.

Controls: full independent integer Burnside numerator through every even n4..64 (83,690 odd partitions) verifies both new congruences. 4,999 direct reciprocal checks through n10000 verify the R4 simplification. 199 exact quadruple sieve vs triple-enumeration checks through n400; at n1000 the sieve gives331945. Neither numerical agreement nor failure of older sidecars substitutes for the all-order contribution proof.

## Archive bridges
* [March S116e](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60): binary octave/rapidity scale as a logarithmic coordinate (analogy only). Here removing the forced n/2 binary exponent changes the observer sharply: bit4 carries a shifted prime predicate, not another decimal count.
* [June monad S6](https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e): strong-min near-transitive fits failed the first genuine new case. The n=32 low-bit exception and t4 repeated patterns play the same methodological role; n≥64 is proved rather than fit.
* [July opus S412](https://github.com/eliottcassidy2000/math/commit/bf7b729e730d35100de08d77bf1061ceeb0cee63): delete/double four-cycle deficit and collision-pair signature. Here repeated four-cycle patterns supply a definite offset, while the pairwise coprime four-cycle pattern gives a new parity sidecar rather than disappearing into the pair census.
* [Euclid S5999](https://github.com/eliottcassidy2000/each-problem/commit/cebe02d8587a55a2738f4cade1b79bee46e78dd2): first visible exterior degree distinguishes even-component forest patterns. Our valuation cutoff likewise explains exactly the first surviving higher-cycle stratum, and why it is distinct from the two-cycle reciprocal observer.

Scope: even-order normalized residue queries, not a full A000568 recurrence or Chan–Pak resolution.
