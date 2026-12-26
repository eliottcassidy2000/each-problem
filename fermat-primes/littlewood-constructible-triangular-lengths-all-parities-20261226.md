# All constructible triangular lengths: 15 is the unique mixed bridge

Transfer 860/5413, index596, [Opus March 16 S90ed](https://github.com/eliottcassidy2000/math/commit/0e0595e73aa5a92381e7d66eef05a002aaa31bca). The metadata title notes 15=10+5 and phi(15)=8, and proposes a Bott/eigenspace interpretation. The exact number-theoretic counterpart is an unconditional classification across **both parities** of triangular lengths with power-of-two Euler totient. It extends the [odd polygonal layer theorem](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/constructible_polygonal_tournament_lifts_20261208/README.md), which found only 3 and 15 among odd triangular lengths.

Write F_j=2^(2^j)+1 for all Fermat numbers, prime or composite, and T_k=k(k+1)/2. By the elementary prime factor formula for phi, and the factorization of 2^m+1 when m has an odd divisor larger than one, phi(N) is a power of two iff N=2^a times a product of distinct prime F_j. Call such integers admissible; by Gauss–Wantzel they are exactly the constructible regular polygon orders when N>=3 (also regard 1,2 as admissible for arithmetic convenience). See the [historical theorem and proof](https://www.math.stonybrook.edu/~aknapp/books/basic-alg/b-alg-Ch9-sample.pdf). We use no primality assumption on untested Fermat numbers.

## Consecutive admissible integers

The complete list of unordered consecutive admissible pairs is:
```
{2^(2^j), F_j},              whenever F_j is prime, j>=0;
{2^(2^j)-1, 2^(2^j)},        whenever every F_i for i<j is prime, j>=0;
{5,6}.
```
The second family includes {1,2}. The proof works even for the larger synthetic inventory where arbitrary distinct Fermat numbers, including composites, are treated as factors. Primality is an independent filter afterward.

Indeed let O be the odd member of a pair. Its unique binary support is
```
O=product_{i in S}(1+2^(2^i))
 =sum_{U subset S} 2^(sum_{i in U}2^i).
```
There are no carries, since the complemented binary index is unique. Its Hamming weight is 2^|S|, and the same is true for every admissible number after shifting by its power of 2.

**Even neighbor O-1.** Subtracting 1 just deletes the occupied bit zero. Its positive weight is 2^|S|-1, a power of two only when |S|=1. Thus O=F_j and O-1=2^(2^j).

**Even neighbor O+1.** Let r be the length of the initial segment 0,1,...,r-1 contained in S, so r is the first missing address. The lowest 2^r bit positions of O are ones and the next position 2^r is zero, by the displayed subcube support. The carry changes Hamming weight to 2^|S|-2^r+1. If r>=1 this is odd, so for an admissible neighbor the weight must be one. This forces |S|=r and S={0,...,r-1}; the Fermat product identity gives O=2^(2^r)-1, O+1=2^(2^r).

If r=0, then S contains no 0 and O+1 has valuation exactly one. For empty S this is the pair {1,2}. Otherwise let i1 be the smallest index in S. The odd part of (O+1) has least positive occupied bit position 2^i1-1 after division by two (bit zero is created by the carry). For a Fermat product this must be a power of two. Necessarily i1=1, and the odd part includes F_0. If S has another index i2>1, its next smallest positive occupied position after division by two is 2^i2-1, odd and greater than one. For a Fermat product containing F_0 with at least two factors, the next smallest positive bit position is its second generator, an even power of two. Contradiction. Thus S={1}, giving O=5, O+1=6. All listed possibilities really occur in the synthetic inventory, and in the actual admissible inventory exactly under the stated primality conditions.

This proves the list without bounding j, using just two endpoint binary carries. It is stronger than a finite S-unit equation search over the known Fermat factors.

## Triangular classification and the exact eleven-versus-five equivalence

Since k and k+1 are coprime, T_k is admissible iff both k and k+1 are admissible. Division by two affects only the power-of-two factor. The complete triangular index list is therefore:
```
k=2^(2^j),          F_j prime;
k=2^(2^j)-1,        every F_i for i<j prime;
k=5.
```
Exclude k=1 if insisting on a nondegenerate polygon. The minus family stops unconditionally at j=5: F_0,...,F_4 are prime, but F_5=641*6700417. Thus *the exact number of nondegenerate constructible triangular lengths is the number of Fermat primes plus six*, interpreting both sides as infinite when appropriate. In particular, proving there are exactly eleven such triangular lengths is equivalent to proving there are exactly five Fermat primes. This is an equivalence, not a proof of the latter assertion. Any additional Fermat prime F_j, j>=6, supplies exactly one more triangular index, 2^(2^j), so it would first occur beyond 2^64-1.

All eleven lengths from known Fermat primes, by triangular index k and exponent log2(phi(T_k)):
```
k:  2,3,4,5,15,16,255,256,65535,65536,4294967295
e:  1,1,2,3, 5, 6, 13, 14,   29,   30,        61
```
The last actual triangular order is 9223372034707292160 with phi 2305843009213693952. For the plus family j>=1 the general exponent is 2^(j+1)-2, from phi(2^(2^j-1)F_j). For the minus family j>=1 it is 2^(j+1)-3, from the initial Fermat product and the power of two. The exceptional pair 5,6 gives T_5=15, phi(15)=8. **15 is the only triangular length whose totient is exactly 8**, and the only consecutive admissible pair in which neither number is a power of two. Restated in the tournament arc count M=binom(n,2)=T_(n-1), the unique order giving phi(M)=8 is n=6. This explains that specific numerical echo with a rigid elementary relation, not with Bott periodicity or an eigenspace splitting.

As a corollary, the nondegenerate constructible hexagonal lengths (even as well as odd) correspond to odd triangular indices, since P_6(k)=T_(2k-1). The plus family is even-indexed and does not enter. Thus the hexagonal indices are 2^(2^j-1) for j=1,...,5 and 3. Exactly six such lengths occur unconditionally, independent of any later Fermat prime; indices 1 gives the degenerate unit. For odd triangular lengths, only k=2 and k=5 from the full list give 3 and 15, recovering the earlier result.

## Exact validation and archive connections

In the synthetic inventory of F_0,...,F_10, form all 2048 distinct products, examine both neighbors of each odd product, strip powers of 2, and test membership in the same inventory. Exactly 24 pairs, matching the 11 plus, 12 initial-run minus (including the empty product), and one special pair. This test deliberately includes composites and independently checks the binary-support argument. Enumerating the admissible numbers up to 2,000,001 from the five known prime factors gives precisely k=1,2,3,4,5,15,16,255,256,65535,65536; completeness below that bound follows since even F_5 exceeds it. Explicit factor arithmetic also verifies the large k=4294967295 case and all eleven displayed phi exponents. None of these finite enumerations supplies the global exclusion; the carry proof does.

- [Constructible odd polygonal tournament lifts](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/constructible_polygonal_tournament_lifts_20261208/README.md) provides the multiplicative subcube and parity-restricted predecessor; here both parities close with actual binary carries.
- [Gilbreath Fermat tower](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/experiments/gilbreath_fermat_tower_20260926.out) gives the Lucas addresses of the product of Fermat numbers. Binary carries distinguish initial segments, isolated singleton addresses, and the unique mixed bridge.
- [Constructible polygon trunk and five initial segments](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-4801-collatz-meets-the-constructible-polygons-trunk-five-initial-segment-principle-collatz-closed-family.md) separates the unconditional five initial-segment products from the open singleton Fermat-prime inventory. The exact eleven-versus-five equivalence keeps that separation.
- The peer's [physical bit carry certificate](https://github.com/eliottcassidy2000/each-problem/commit/c41948bee9022a53a05c14482639e7d95db61ee7) also distinguishes literal bit carries from abstract parity words. Here the subcube support makes the carry rigid enough to complete a classification, unlike ordinary Collatz.

Next test: polygonal orders with other shapes and unrestricted powers of two, or derive a different geometric upper bound on the plus-family cardinality. The latter would have to exclude new Fermat prime singletons, not merely long initial-segment products. We have not proved that exclusion, any Pollock conjecture, or an arithmetic consequence of Bott periodicity.
