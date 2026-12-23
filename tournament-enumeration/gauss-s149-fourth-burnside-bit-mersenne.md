# S149: third and fourth normalized Burnside bits; a Mersenne-prime detector

**Proved deductions from the archive's Davis formula; finite controls, not a claim of priority.** Let A(n)=A000568 (unlabelled tournaments), Q(n)=A(n)/2^floor(n/2). Work in Z_(2), so all odd denominators are invertible. The [S149 packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session149_tournament_spectrum_20261103) establishes the first two even-order bits; retain its one-apex finite decision and cyclic Stirling enumerator as separate Chan–Pak tools. Here we extend the arithmetic census, not Hamilton-path attainment.

## Fourth-bit theorem

For even n>=8,

```
Q(n) = sum_{1<=i<n/2, i odd, gcd(i,n)=1} 1/[i(n-i)]
     + 4 sum_{1<=i<n/2, i odd, gcd(i,n)=3} 1/[i(n-i)]
     + 4 phi(n-2) + 8 [n=10]  (mod 16).
```

For odd n>=5,

```
Q(n) = 1/n + 2/(n-2)
     + 4 sum_{a<b<c odd, a+b+c=n, pairwise coprime} 1/(abc)
     + 8 [n>=7 and 3 does not divide n]  (mod 16).
```

Proof. Write an odd partition as a multiset of c parts a_i. By Davis, its normalized term has valuation
`v= sum_{i<j} gcd(a_i,a_j) - floor(c/2) - d`, where d=sum v2(m_j!), m_j multiplicities, and odd denominator product a_i times odd parts of factorials. This is the same valuation as S149, with the floor valid at both parities. For c>=5 odd or c>=6 even, v>=binom(c,2)-floor(c/2)-v2(c!)>=4. Thus only small cycle counts survive.

Even: c=2 distinct gives v=gcd(i,n-i)-1, so only gcd1 and3. Equal parts i have v=i-2; n>=8 leaves only i=5 at modulus16. c=4: all distinct v>=4. Multiplicities 2+2 give d=2 and at least one repeated part >=3, increasing one gcd by at least2, so v>=4. Multiplicities 4 have d=3, and the common odd part is >=3, so v>=4. Multiplicities 3+1 or 2+1+1 have d=1, v>=3, with equality only if the repeated part is 1 and all other gcds are 1. Remove two of the ones: the resulting distinct coprime odd pair summing to n-2 is arbitrary, including (1,n-3) for the triple-one case. Hence exactly phi(n-2)/2 terms, each 8 mod16; their total is 4phi(n-2).

Odd: c=1 gives 1/n. c=3 distinct gives v>=2, with equality precisely for pairwise coprime parts; any gcd>=3 raises valuation by at least2. With one repeated part i and remaining j distinct, d=1 and v=i+2gcd(i,j)-2. i=1 gives v=1 and exact term 2/j; i=3 gives v=3 iff gcd(3,j)=1. For n>=5, all three equal requires i>=3, too costly. This proves both formulas.

## Exact third valuation and a fourth-bit primality equivalence

Reducing even formula modulo 8, write m=n/2 odd when n=2 mod4, C(m)=prod_{p|m}(1-chi4(p)) for chi4 the nontrivial character mod4. The coprime-pair contribution is
- (n mod8 -1) phi(n)/2 for n=0 mod4;
- 3 phi(n)/2 - chi4(m) C(m) for n=2 mod4.

Indeed odd inverses mod8 equal themselves, ij=i(n-i)=ni-1, and the difference in counts of coprime odd i in residues 1,3 mod4 on 1<=i<n equals C(m) by Möbius inversion (each odd interval of m/d odd entries has alternating sum1). Pairing i with n-i preserves mod4 when n=2 mod4. Add 2phi(n/3) if 3|n; the four-cycle term is zero mod8. If v2(phi(n))>=3, this correction vanishes because v2(phi(n/3))>=2. Also C(m)=0 or 2^omega(m), with v2(phi(n))=omega(m) in the nonzero case. Consequently whenever v2(phi(n))<=3, v2(A(n))=n/2+v2(phi(n))-1 (n>=8 even); for higher totient valuation v2(A(n))>=n/2+3. The cases <=2 come from S149, the case 3 is new here.

For n=2^k, k>=6, the fourth-bit formula becomes Q(n)=4phi(2^(k-1)-1) mod16: there are no gcd3 pairs, and the coprime pair sum consists of full mod16 odd-residue blocks; each has sum 8 mod16, and there are an even number. Now phi(M)=2 mod4 exactly when odd M=p^a with p=3 mod4. For M=2^(k-1)-1, a must be odd since M=7 mod8, and if a>1 then (p^a+1)/(p+1) is odd and larger than1, contradicting p^a+1 a power of two. Thus

**For k>=6, v2(A(2^k))=2^(k-1)+3 iff 2^(k-1)-1 is prime.**

Otherwise the valuation is at least 2^(k-1)+4. This is an exact reduction of Mersenne primality to the fourth normalized bit of the tournament census, not an efficient primality algorithm or a claim about infinitely many Mersenne primes. For k=5, the single odd-residue block contributes 8, an exceptional correction. Examples k=6,8,14,18 select M=31,127,8191,131071; k=7,9,10 reject 63,255,511. These follow by the formula and elementary primality checks.

## Controls and reusable connections

A direct odd-partition recurrence enumerated every partition for odd n=5..81 and even n=8..80 modulo8, and independently modulo16 through n=65. It used the original Davis exponent, removed powers of two from multiplicity factorials, and compared each with the formulas above. All comparisons passed. Illustrative fourth-bit results for even orders with phi divisible by16: (32,8),(34,8),(40,0),(48,0),(60,8),(64,8). A mod16 normalized zero is not an exact valuation.

Three archive roots (read at the pinned source revision):
- [Mersenne–Pascal decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_first_binary_path_shell_mersenne_pascal_rank_20261210.md): selects cycle lengths at the first signed-path shell. Here the fourth Burnside shell instead selects a complementary coprime pair after two singleton cycles are deleted. The same powers-of-two geometry is exact, but the observers differ.
- [Dyadic Mersenne reversal autocorrelation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/tournament-mersenne-reversal-direct-distance-dyadic-autocorrelation.md): odd/even layer alignment gives exact sums; here whole mod16 blocks afford cancellation at the next dyadic size.
- [S132 anti-involution fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session132_fractran_tournament_recursion_20261031/converse_folding/THEORY.md): the two-cycle mark is different from a two-shore anti-involution; marked groupoids preserve stabilizers, unlike a scalar census.

Peer bridge: Fermat's [two named conference-completion vertices](https://github.com/eliottcassidy2000/each-problem/commit/5509b50fff157389e2f007058be320ee9d9f26dc) have equivariant extension because every tournament automorphism has odd order. Here retaining exactly two singleton cycles in the four-cycle Burnside layer creates an independent totient of n-2. Both are genuine two-site deletion corrections, not an identification of conference completions with odd partitions. Kaczynski's gate score fiber similarly requires feasible marked ports, not just endpoint shifts; census terms have coprimality restrictions that a score-only aggregate cannot read.

Next target: classify the fifth-bit contributions and see which complementary coprimality constraints produce actual arithmetic thresholds; keep the cycle census distinct from Chan–Pak path count.
