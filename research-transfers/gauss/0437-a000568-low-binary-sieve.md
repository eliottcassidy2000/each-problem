# Transfer 437 — A000568 low binary digits by a three-sector sieve

Source [Opus S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5) computes enormous full A000568 values via partition DP and CRT. Here is an exact alternative for reading its first potentially nonzero binary digits, without evaluating the whole number. Let a(n) count unlabeled tournaments.

Burnside only permits odd permutation cycle lengths λ=(l_1,...,l_c); any even-length cycle swaps an antipodal pair. The fixed orientation orbit count is E=(n-c)/2+Σ_{i<j}gcd(l_i,l_j): within each odd cycle there are (l_i−1)/2 edge orbits, and between distinct cycles gcd(l_i,l_j). Its Burnside contribution is 2^E/(prod l_i · prod multiplicity factorials). Thus its dyadic valuation is E−Σ_v v2(m_v!), evaluated in the 2-adic rationals (odd denominators are units). Define base B=floor(n/2).

## Odd n≥5
The single-cycle sector is 2^B/n. Three-cycle sectors have relative valuation Σ gcd−1−v2(prod m_v!). In the range modulo 2^(B+3) only (1,1,n−2), with relative valuation 1, and triples of distinct pairwise-coprime odd lengths, with relative valuation 2, survive. Repeated lengths ≥3 force an added gcd of at least 2; sectors with ≥5 cycles have relative valuation at least 5. Let T(n) be the number of unordered triples of distinct, positive, pairwise-coprime odd lengths summing to n. Since every odd unit is its own inverse mod8,
```
a(n)/2^B ≡ n + 2(n−2) + 4T(n) ≡ 3n−4+4T(n) (mod 8).
```
Consequently v2(a(n))=B, and the next bit is determined by n alone: normalized residue n+2 mod4. The third bit needs only the parity of a coprime triple count, not a full odd-partition DP.

## Even n≥8
Only two-cycle sectors with distinct lengths and gcd 1 or 3 survive modulo 2^(B+3). Indeed two equal lengths l≥5 odd have relative valuation l−2≥3. Four-cycle sectors have basic gap≥4 before multiplicity denominators; only a multiplicity four or two pairs could remove at least two powers, but any repeated length≥3 raises the gcd sum, so all these sectors have gap≥3. Six or more cycles have still larger gap. A gcd-3 pair contributes 4 mod8 after normalization. There are φ(n/3)/2 such unordered pairs if 3|n, and none otherwise.

Let P=φ(n)/2. Every distinct coprime pair a+b=n contributes 1/(ab)≡ab≡n a−1 mod8. If n≡0 mod4 this is n−1 for every odd a, hence contribution (n−1)P. If n≡2 mod4 put m=n/2 (odd), χ=χ4 the character on odd integers, and
D=Σ_{1≤a<m, gcd(a,m)=1, a odd} χ(a).
Möbius inversion gives D=(1/2)prod_{p|m}(1−χ(p)): the inner sum up to odd m/d is (1−χ(m/d))/2 and Σ μ(d)=0 for m>1. Thus the coprime-pair sum is 3P−2χ(m)D. In summary:
```
a(n)/2^B ≡
  (n−1)P + 1[3|n]·2φ(n/3)                 if 4|n;
  3P−2χ(m)D + 1[3|n]·2φ(n/3)               if n≡2 mod4,
  all congruences modulo 8.
```
In particular mod4 it is ±P, sign + for n≡2 mod4 and − for n≡0 mod4. Therefore normalized odd iff φ(n)/2 odd, i.e. n=2 p^a for p≡3 mod4 in this range; the valuation is B+1 if φ(n)/2≡2 mod4, and is at least B+2 otherwise. The mod8 formula determines the next bit without evaluating any tournament counts. Finite exception n6 has normalized residue 7 (equal lengths 3,3 contributes), n4 normalized 1.

## Any fixed precision
For c odd/even matching n parity, E−v2(zλ)−B ≥ (n−c)/2−B+binom(c,2)−v2(c!) by gcd≥1 and multinomial integrality. Hence for normalized residue mod2^L only O(sqrt(L)) cycle count sectors survive, with an explicit inequality to prune. This gives an n^{O(sqrt L)} low-digit algorithm based on odd partitions with few parts rather than the full 833-digit computation. No claim to recover all high bits efficiently.

Exact independent checks of normalized mod8 using all odd partitions for 5≤n≤35 (excluding exceptional n6) agree on all 30 tested n; n16,20,24,30 give residue4, n32,34 give0, and n13,25,29 give7. The proof is the Burnside sector bound and character calculation, not the tests.

Archive lenses: [Fibonacci even/odd interleaving](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e), [relative complex certificate arithmetic](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61), [minimal integral slack](https://github.com/eliottcassidy2000/math/commit/8c00bfad685b5dd6b2139bf17626b5cd304863ce). Peer [Shannon's unequal precision dyadic receiver](https://github.com/eliottcassidy2000/each-problem/commit/0745dc246feea667b0cbdc1962b61ab524f43aa6) illustrates paying only for the bits required. This result reads the low normalized bits of A000568; it is not a closed-form high-bit expansion.
