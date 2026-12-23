# Complete excess-two classification through divisor count 100

Chronological sweep 31, [S141 source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session141_metric_aliquot_square_paths_20261102/aliquot_twenty/PROOFS.md), which proves the classification for τ(n)≤17 and leaves the τ=18 layer open. We give a uniform finite all-size enumeration for any divisor-count budget and an exact completed classification through τ(n)≤100. No global excess-two theorem or infinitude assertion.

**Theorem.** The positive integers with σ(n)=2n+2 and τ(n)≤100 are precisely:

| n | exact factorization | τ |
|---:|---|---:|
| 20 | 2^2 · 5 | 6 |
| 104 | 2^3 · 13 | 8 |
| 464 | 2^4 · 29 | 10 |
| 650 | 2 · 5^2 · 13 | 12 |
| 1952 | 2^5 · 61 | 12 |
| 130304 | 2^8 · 509 | 18 |
| 522752 | 2^9 · 1021 | 20 |
| 8382464 | 2^11 · 4093 | 24 |
| 134193152 | 2^13 · 16381 | 28 |
| 549754241024 | 2^19 · 1048573 | 40 |
| 8796086730752 | 2^21 · 4194301 | 44 |
| 140737463189504 | 2^23 · 16777213 | 48 |
| 144115187270549504 | 2^28 · 536870909 | 58 |

Thus 650 remains the only three-distinct-prime solution in this complete divisor-count range. There are no odd solutions or solutions with four or more distinct primes in the range. The largest listed arity is58, so every τ layer from59 through100 is empty. This does not rule out such solutions for larger τ.

## 1. Finite size-free enumeration at arbitrary arity

The equation is impossible for n=1 or a prime power, since its abundancy is strictly below2. Write n=Π_{i=1}^r p_i^{e_i}, r≥2, primes strictly increasing, e_i≥1. For any fixed bound K, enumerate every ordered exponent tuple with Π(e_i+1)≤K by recursively appending factors≥2 whose product remains≤K. This is finite and covers every exponent assignment, without assuming they decrease as primes increase.

At a partially assigned prefix d>1 with σ(d)=s and k≥1 remaining primes, one must have s<2d. Indeed the remaining factor m>1 is coprime to d, and σ(m)≥m+1; if s≥2d, then σ(n)−2n≥2d>2. (The empty prefix has d=s=1, already deficient.) Let p be the least remaining prime. Each of the k remaining prime-power abundancy factors is strictly below p/(p−1). Hence
2 < σ(n)/n < (s/d)(p/(p−1))^k.
Rearranging, (1−1/p)^k < s/(2d). Bernoulli's inequality gives 1−k/p ≤(1−1/p)^k, and therefore
**p < 2kd/(2d−s).**
The exact inclusive integer bound is floor((2kd−1)/(2d−s)). It depends only on the chosen prefix and the remaining distinct-prime count and is finite. This establishes a complete recursive search, without imposing any upper bound on n. Prime tests are ordinary exact trial division.

When just one exponent e remains, do not scan the possibly large prime interval. The original equation reduces to
(2d−s)p^e = s(1+p+…+p^(e−1))−2.
For e=1 the candidate is p=(s−2)/(2d−s). For e≥2, dividing by p^e gives a strictly decreasing positive function of p≥2 on the right, since s≥3 and all coefficients are positive. Binary search the sign of the original integer equation on the finite admissible interval; at most one integer candidate can pass. Then check exact equality and primality. This makes the recursion fast even when the final prime bound is gigantic.

This proof applies to any finite divisor budget K. It is not a termination guarantee when K is absent.

## 2. Exact parity prune for even sources

If the first prime is2 then σ(n)=2n+2 is2 modulo4, whereas σ(2^a) is odd. For an odd prime p, σ(p^e) is odd iff e is even. Therefore exactly one remaining prime exponent is odd. For that exponent, its divisor sum must be2 modulo4: pairing terms rules out p≡3 mod4, while p≡1 mod4 yields e+1≡2 mod4. Thus the single odd exponent is 1 mod4 and its prime is 1 mod4. This is only a necessary prune; every retained output still satisfies the exact equation. An independent run at K64 with this entire prune removed returned exactly the same thirteen solutions.

## 3. Completed exact certificate

The standard-library-style BigInt replay `node s141-divisor-budget-100-replay.js` exhausts 849 ordered exponent tuples, 52,606 admissible prime-prefix visits (67,404 prime checks in intermediate loops) and exact final-prime solutions. The largest intermediate prime search bound is 131071, while final primes use the exact one-variable equation. No sampled n cutoff. All thirteen solutions are independently checked directly from their actual factorization. The unpruned K64 control visited72,820 intermediate prefixes and had bound131071, again returning the identical list.

In particular the two-prime guarded family 2^a(2^(a+1)−3) supplies every listed value except650, with admissible exponents a=2,3,4,5,8,9,11,13,19,21,23,28 in this budget. The result subsumes the archive's τ≤17 proof and the next-layer hostile130304.

Three S141 archive joins: the σ42 fibre gives distinct sources20/26/41 with exactly one excess-two member; the affine guarded two-prime chart supplies the final variable solver's simplest case; the compressed C(n) predicate must distinguish τ=4 from excess2, exactly as the recursion preserves exponent arity rather than bare divisor sum. The peer aliquot/Chan–Pak 650 branch is recovered globally within this arity extension, but the present proof does not assert any global exclusion of additional odd cores beyond τ100.
