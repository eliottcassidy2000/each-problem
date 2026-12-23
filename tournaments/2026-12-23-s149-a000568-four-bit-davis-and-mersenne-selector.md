# S149: four normalized binary digits of A000568 and a Mersenne-prime selector

**Proved from the Davis/Burnside formula used in archival S149.** The [first two bits](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103/divisibility_extension/PROOF.md) were known in the archive. Here is a four-bit exact readout without enumerating all partitions. No full A000568 classification or Chan–Pak proof follows.

Write A(n) for the number of unlabeled tournaments, B_n=A(n)/2^floor(n/2) for n≥3 (integrality inherited). For odd-cycle multiplicities m_i, Davis gives a term 2^E/z with
`E=(n-c)/2 + sum_{unordered cycle pairs C,D} gcd(|C|,|D|)`,
`z=product i^m_i m_i!, c=sum m_i`.
The normalized 2-adic exponent of this term is
`q= sum gcd - floor(c/2) - sum v2(m_i!)`
because n and c have the same parity. This expression treats repeated cycles as distinct elements of the multiset. Each term's odd denominator is invertible modulo 16. The lower bound using sum gcd≥C(c,2) and sum v2(m_i!)≤v2(c!) shows q≥4 for every odd c≥5 or even c≥6. Therefore only tiny orbit types matter to four digits.

## 1. Even n ≥8: exact mod16 formula

Let
`S(n)=sum_{1≤i<j, i+j=n, gcd(i,j)=1} (ij)^(-1) mod16`.
Here and below i,j are positive odd integers; negatives and inverses are read in the residue ring specified.

Then
`B_n = S(n) + 4·1[3|n]·ε(n/3)·φ(n/3)/2 + 8·1[n=10] + 8·φ(n−2)/2 (mod16)`,
where ε(k)=+1 for k≡2 mod4 and −1 for k≡0 mod4.

Proof. For two distinct cycles, q=gcd(i,j)−1. Only gcd1 and3 survive mod16; when gcd3, write i=3a,j=3b and use the archived coprime-pair mod4 sum (ab)^(-1)=ε(n/3)φ(n/3)/2 mod4, since 9 is 1 mod4. Here n/3≥4 whenever 3 divides even n≥8. For two equal odd cycles i=j the exponent is i−2; n≥8 implies i≥5, so only i=5 (n10) contributes, with residue 8.

For four cycles, the baseline exponent is 4−sum v2(m_i!) plus the nonnegative extra gcd increments. All distinct gives at least4. Two pairs have baseline2 but at least one repeated length≥3 adds at least2; all equal at n≥8 has length≥3 and exponent≥13. A triple plus one has baseline3, as does a double plus two singletons. Only repetitions of length1 can survive (else the repeated gcd adds ≥2), and remaining distinct lengths must be coprime. The survivors are {1,1,1,n−3} and {1,1,a,b} with 1<a<b, a+b=n−2 and gcd(a,b)=1. All have q=3 and contribute 8 regardless of odd denominator. Their count is 1+(φ(n−2)/2−1), exactly φ(n−2)/2. This proves the formula, including all repeated cases.

S(n) itself can be read in O(16 τ(m)) residue operations, m the odd part of n, rather than by looping up to n: count units i=1,...,n−1 in each odd residue r modulo32 by inclusion-exclusion over d|m. For each d, write i=dj and count j≡r d^(-1) mod32 in 1≤j≤floor((n−1)/d), weighted by μ(d). Multiply the resulting N_r by (r(n−r))^(-1) mod32. Sum mod32 to obtain 2S(n), and divide its even representative by2 to read S(n) modulo16. Counting ordered pairs and working mod32 *before division* is essential.

## 2. A third-bit simplification and exact valuation

Modulo8 the even formula reduces to coprime pairs plus 4·1[3|n] φ(n/3)/2. For coprime pairs inverse of an odd product is the product itself mod8. If 4|n, S(n)≡(n−1)φ(n)/2 mod8. If n=2m with m odd, then
`S(n) ≡ (2n−1)φ(n)/2 − n D/2 (mod8)`,
`D=product_{p|m}(1−χ_4(p))`,
where χ_4=+1 on1 mod4 and −1 on3 mod4. Indeed i(n−i)≡ni−1 mod8, paired i,j are congruent mod4; write i≡2−χ_4(i) mod4. The difference between the numbers of units congruent1 and3 mod4 in 1..2m−1 is D, by inclusion-exclusion over odd d|m: the sum of χ_4 on odd indices up to 2m/d is 1 for odd m/d. Dividing by2 gives the pair count difference.

For v2(φ(n))≥3, D is either zero or divisible by 8 (if all p|m are3 mod4, the valuation of φ is exactly their number). Also v2(φ(n/3))≥2 whenever 3|n, because removal of one 3 reduces that valuation by at most one. Hence if v2φ(n)=3, B_n≡4 mod8, and **v2(A(n))=n/2+2**. If v2φ(n)≥4, B_n is divisible by8. Together with archival S149, the proposed totient valuation law is exact for v2φ(n)≤3 and already fails beyond that: exact partition controls give v2(A(40))=26 rather than23, and v2(A(64))=35 rather than36.

## 3. An exact Mersenne selector at dyadic orders

For every integer a≥6,
`A(2^a)/2^(2^(a−1)) ≡ 8 mod16  iff  2^(a−1)−1 is PRIME`;
otherwise the quotient is 0 mod16. Equivalently, its valuation is exactly 2^(a−1)+3 precisely at these shifted Mersenne-prime rungs.

Proof. No gcd3 or equal-pair term exists. The coprime sum over i odd <2^(a−1) has i(2^a−i)≡−i² mod16; its reciprocal is −i² since an odd square is 1 or9 mod16. The four odd residues modulo8 each occur equally, giving S(n)≡44·2^(a−4)≡0 mod16. Hence the only surviving bit is 8 φ(2^a−2)/2 mod16. The archival first-bit totient criterion identifies its oddness as 2^a−2=2p^e with p≡3 mod4. But 2^(a−1)−1 cannot be a proper prime power: even e would give 1 rather than3 mod4; odd e>1 gives p^e+1=(p+1)(p^(e−1)−p^(e−2)+...−p+1), with the second factor odd and >1, impossible for a power of2. Conversely every prime Mersenne number here is3 mod4 and contributes. This proves the equivalence without assuming infinitude or finitude of Mersenne primes.

Examples: at n=64, 2^5−1=31 prime, B_64≡8; at n=128, 2^6−1=63 composite, B_128≡0; at n=256, 2^7−1=127 prime, B_256≡8. The arithmetic resemblance to the Fermat prime cutoffs is an actual distinct plus/minus power predicate, not a proof that either prime family terminates.

## 4. Odd n ≥5: exact mod16 formula

`B_n ≡ n^(-1)+2/(n−2)+4 sum_{a<b<c odd, a+b+c=n, pairwise coprime} (abc)^(-1)+8·1[n≥7 and 3∤n] (mod16)`.

The one-cycle term supplies n^(-1). Among three cycles with all lengths distinct, q=2 exactly when pairwise coprime; any gcd≥3 adds ≥2 and disappears. A repeated odd length i and other j has q=i+2gcd(i,j)−2. Only i=1 (j=n−2) and i=3 with gcd(3,j)=1 survive: i1 gives q1, i3 gives q3, the latter term contributes 8. All three equal n≥5 means i≥3, so q=3i−2≥7. Five or more cycles are excluded by the general lower bound. This proves the formula without claims about all odd bits.

## 5. Exact finite replay and boundaries

Independent modular partition recurrence: choose increasing odd lengths i and multiplicities k≥1, decrement remaining n by ik, add k(i−1)/2+i k(k−1)/2+ k sum_previous m_j gcd(i,j) to E, multiply denominator by i^k k!, separating the power of2 from its odd unit. On reaching n=0, add 2^(E−v2(z)−floor(n_original/2)) times the inverse odd unit modulo16 if the exponent<4. This is integer modular arithmetic, not an approximate rational calculation. It independently checked every even n=8..96 and every odd n=5..79 against the four-bit formulas; extra modulo256 controls gave B_32,B_40,B_64,B_80 residues200,64,200,32, respectively. The dyadic n128 and n256 examples above follow from the theorem, not from a full partition replay there.

Archive bridges: the Davis odd-cycle partition census; S149's toothpick half-turn fixed segment (converse fixed classes prevent a free parity pairing); cyclic transitive-block Stirling enumerator (weighted path counts, not class counts). The peer rare cyclic-three-module Burnside correction highlights why cycle multiplicity types matter rather than just support; the fifth and higher bits will need new types. The Mersenne selector is an unexpected exact numerical reading law, but only for a specific low normalized bit, not a solution of the global tournament count sequence or Hamilton-path spectrum.
