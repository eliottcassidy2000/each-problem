# Seven-ray coprime clock and five-ray finite-covering obstruction

Transfer 566, frozen chronological index 5213 S185. **Proved** for the seven inherited strong attachment rays, with exact synchronization and finite-sieve avoidance. This does not assert infinitely many prime counts or prime cofactors.

The [S185 prime-lane proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/prime_lanes/PROOF.md) gives seven strong families with (F,c)=(7,-5),(21,-13),(21,-11),(63,-37),(63,-31),(189,-91),(567,-271), and H_t=F*2^t+c. Its 422 lane has H_t=7 q_t where q_t=27*2^t-13; no other lane is divisible by 7. We retain all seven actual attachment families and only vary legal integer clocks.

## 1. A synchronized seven-lane gcd theorem

Let L>=2, put X=2^L, and use clocks t=L for addresses empty,2,22,42,4222 and t=L-1 for 4,422. The six prime-lane counts and one 422 cofactor are
```
a = 7X-5,
b = 21X-13,
c = (21X-22)/2,
d = 63X-37,
e = 63X-31,
f = (27X-26)/2,
g = 567X-271.
```
The actual count for f is 7f. Every number above is positive odd for L>=2.

**Theorem.** All seven actual Hamilton counts are pairwise coprime exactly when
```
L is even,
L != 8 mod 10,
L != 12 mod 18,
L != 58 mod 66.
```
Their clock density is 340/990=34/99. In particular the five numbers a,b,c,e,f are pairwise coprime for every even L>=2, with no other condition.

Proof: replace c,f by 2c,2f in testing odd common prime divisors. A common prime of two affine forms AX+C and BX+D divides their determinant AD-BC. The 21 absolute determinants, in lexicographic pair order among a,b,c,d,e,f,g, are
```
14,49,56,98,47,938,
189,42,168,195,1680,
609,735,48,6783,
378,639,3906,
801,504,
7425.
```
Their possible odd prime divisors are precisely 3,5,7,11,13,17,19,29,31,47,67,71,89. The following complete table checks X=2^L in the actual cyclic unit orbit modulo each prime; bad means at least two of the seven forms vanish simultaneously.
```
p   ord_p(2)    bad residues L
3       2       -
5       4       1,3
7       3       -
11     10       8
13     12       -
17      8       -
19     18       12
29     28       9
31      5       -
47     23       -
67     66       58
71     35       -
89     11       -
```
For reproducibility, start x=1, test the seven linear forms mod p, set x=2x mod p and repeat until x=1. These complete finite orbits establish a theorem for arbitrarily large L. In particular the p=29 obstruction is already odd. The remaining conditions have period lcm(2,10,18,66)=990, with exactly 340 allowed residues by direct count. For the five-form subbank a,b,c,e,f the only possible odd common primes are 3,5,7,13,47,89; only p=5 has a simultaneous zero, exactly at odd L (the two pairs differ for L=1 or 3 mod4). Finally the six ordinary prime-lane counts are all nonzero mod7 by the inherited theorem, so multiplying f by seven does not change the criterion. QED.

## 2. Finite prime coverings cannot close five of the seven rays

For the five-form subbank, at the *formal* zero clock X=1 the values are 2,8,-1/2,32,1/2, respectively in the order a,b,c,e,f. They are dyadic units, not asserted to be legal tournament counts.

Let M be any positive odd modulus. Choose any even L>=2 divisible by ord_M(2), taking order one at M=1. Then X=1 mod M, and each of a,b,c,e,f is a unit mod M. In particular for any finite bank of primes, there is a complete infinite arithmetic progression of legal clocks whose four ordinary prime-lane counts and one 7p-lane cofactor avoid every prime in that bank. They are simultaneously pairwise coprime. The full 7p-lane count has exactly one factor 7 if M includes 7. The prime 2 is avoided automatically. This is a covering-congruence obstruction, not primality.

For any finite bank one can additionally require divisibility of L by the orders modulo all odd determinant primes. Then the remaining two forms d,g are pairwise coprime to each other and to the five-form bank as well, although d=26 and g=296 at X=1 modulo the bank, and therefore the factors 13 and 37 cannot be excluded on that synchronized progression.

Since the five units can avoid any previous finite product, inductively choosing clocks using all primes of the preceding batches (or simply their odd product as modulus) yields infinitely many batches whose five positive numbers are pairwise coprime across the entire sequence. In particular each of the four prime-lane rays and the 422 cofactor has infinitely many distinct prime divisors, with no need for any primality conjecture. The physical strong tournament families are inherited, not reconstructed from an arithmetic count alone.

The 422 cofactor has particularly compact identity:
```
2q_t = 27(2^(t+1)-1)+1.
```
Thus it is coprime to 2^(t+1)-1 identically. Every finite prime covering of clocks fails at t=-1 modulo the lcm of the orders; this formal dyadic-unit clock is the obstruction. There is no inference that infinitely many q_t themselves are prime.

The five subbank is exactly the part of the seven rays having a dyadic-unit extrapolation at some integer clock t<=0 (testing the 422 cofactor). At t=0 inspect F+c; at t=-k the reduced dyadic numerator is F+c*2^k (odd), so unit means +/-1. For the two missing rays 22 and 4222 these numerators are respectively 63-37*2^k and 567-271*2^k. The first is already <=-11 at k=1; the second is 25 at k=1 and <=-517 at k=2. Neither has a unit at any such clock. This classifies this simple witness method, not actual existence of prime coverings for these two rays.

## Controls and links
All determinant values and modular bad residue lists were independently enumerated by exact integer arithmetic, and the five-form gcd bank was also checked on the first four multiples of 3036 (lcm of the orders for its possible odd common primes), including actual count bit lengths through 12150. The finite modular table itself establishes the infinite result.

Three source connections: [larger-SCC escapes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/closure/PROOF.md), [ordered-context obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/mining/PROOF.md), [correct odd-ray versus wrong constant](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/carriers/PROOF.md). The peer's [prime and 7p atom bank](https://github.com/eliottcassidy2000/each-problem/commit/29afbeb7512f5053d9f974b4c4cdb76e62db83ba) separates prime-lane obligations, and [Pell double-axis factorization](https://github.com/eliottcassidy2000/each-problem/commit/03a5107395d1f2a255591e6e44558f3b04286aa9) shows why coprime factors cannot simply be declared a prime. The remaining gap is actual prime *values*, not absence of an elementary finite covering system or existence of infinitely many different factors.
