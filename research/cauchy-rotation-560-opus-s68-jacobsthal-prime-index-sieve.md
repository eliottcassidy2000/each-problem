# Transfer 560 — prime-index sieve for the generalized Jacobsthal tower

[Opus S68](https://github.com/eliottcassidy2000/math/commit/bfb73c92249d2377e0cd787b3db82dfc7ef57675) derives J_k(n)=(k^n−(−(k−1))^n)/(2k−1), k>=2. The archive's statement that x=2 is the only positive integer making the positive Fibonacci root integral is false: x=k(k−1) works at every k>=2. It is the unique positive integer fixed point of the root map x↦(1+sqrt(1+4x))/2, since x²−2x=0. We develop an exact prime-index and valuation sieve for the generalized tower, with no claim of new Lucas-sequence priority.

Let a=k, b=1−k, d=a−b=2k−1. J_k(n)=(a^n−b^n)/d. For all positive m,n,
```
gcd(J_k(m),J_k(n)) = J_k(gcd(m,n)).
```
Indeed coprimality of a,b gives the usual difference-of-powers gcd even for negative b: reduce a^m−b^m modulo a^n−b^n and run the Euclidean algorithm on exponents. Divide the resulting integer gcd by the common positive divisor d.

The recurrence J(n+2)=J(n+1)+k(k−1)J(n), J(1)=J(2)=1 makes J strictly increasing from index 2. Every composite n>=6 has a proper divisor m>=3, so J(n) has the proper factor J(m)>1. Thus prime terms occur only at prime indices or n=4. The exceptional n=4 has J(4)=k²+(k−1)², a primitive sum of two squares. In particular it is odd and every prime divisor is 1 mod 4 (−1 must be a square modulo that divisor).

## The exact odd-prime index gate

For an odd prime q, J(q) is odd. Let p be any prime dividing J(q).

* If p divides d, the lifting-the-exponent identity gives v_p(J(q))=v_p(q), so necessarily p=q and its valuation is exactly one.
* Otherwise p divides neither a nor b, and (a/b)^q=1 mod p but a/b≠1 mod p. Its order is precisely q. As p is odd, p≡1 mod 2q.

The first bullet follows directly by writing a=b+d: after dividing the binomial expansion by d the first term is q b^(q−1), and if p=q divides d all later terms have valuation at least two (including d^(q−1)); if p≠q, the first term is nonzero mod p and the others zero. This also verifies the relevant valuation without a general LTE citation.

Consequently q|2k−1 forces J(q) composite except for k=2,q=3 (J(3)=3). For q>=5, J(q)>k^q/(2k−1)>=2^q/3>q since numerator for odd q is a sum; q=3 gives J(3)=k²−k+1>3 for k>=3. If q does not divide 2k−1, all prime factors of J(q) are 1 mod 2q. These are necessary conditions, not sufficiency for primality.

The divisor q|d is an interesting distinct register: the reduced ratio a/b has order one modulo q, yet q first divides this *normalized* sequence at index q. A primitive prime in the normalized sequence need not represent a primitive prime of a^n−b^n. The order on the underlying residue wheel and the onset of divisibility after removing the fixed factor are distinct.

## Arbitrarily long forced composite prime-index banks

For any finite collection Q of odd prime indices, choose k=(1+prod_(q∈Q)q)/2 (or increase k by a multiple of that product to avoid k=2). Then every q in Q divides 2k−1 and every J_k(q) is composite. Each named q is present with valuation precisely one; all remaining factors are 1 mod 2q. This provides arbitrarily large simultaneous excluded prime-index banks by varying k, not a prime-run bound for one fixed k or for the ordinary primes.

Exact controls: 17,100 gcd tests for k=2..20,m,n=1..30; Q={3,5,7} gives k=53 and all three specified terms composite. For k=3, q=5 divides 2k−1, J_3(5)=55; k=2,q=5 gives J_2(5)=11. The index distinction is structural.

Three archive lenses: [inverse Jacobsthal prime-run cutoff](https://github.com/eliottcassidy2000/math/commit/6d9398c27b8bf2de6b81c82b90d6e44a1b6b20ca) concerns a different Jacobsthal function but also builds a named forbidden-index bank; [Zsigmondy novelty versus shared period-six phase](https://github.com/eliottcassidy2000/math/commit/ffad4b0b547966efa29b7ca630108dfc42fa4622) separates names, valuation and return periods; [Mersenne side three-arc threshold](https://github.com/eliottcassidy2000/math/commit/4712463a7b9fd50c24b67a2724d051ed71fa7313) distinguishes plus/minus repunit values on a physical tournament, not arbitrary Lucas values. The [peer's prime denominator audit](https://github.com/eliottcassidy2000/each-problem/commit/95c5f521ed282fd4e2298c8069f04cc1a5b5423f) isolates a named prime in a sum; here its exceptional valuation is isolated in a quotient. Neither Fermat-prime finiteness nor Collatz or Gilbreath follows.
