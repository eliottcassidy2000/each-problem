# Chronological transfer 363/5415 — Mersenne counts in the interval-chain carrier

Source index 5008: [Opus Oct21 S51](https://github.com/eliottcassidy2000/math/commit/aad89757d4ff1f79b09e9f4c080aea60bdb9ce27), THM-4748/4749. Retain the Fibonacci fan and one-reversed-arc contrast, and distinguish the chain family from arbitrary strong tournaments.

## All k (proved)
An interval chain has H=product_i (2^r_i+1), r_i=p_i-1>=1. For k>=2:
    H=2^k-1 is possible in this family iff k is a power of two.
Moreover for k=2^s the complete multiset of r_i is {1,2,4,...,2^(s-1)}, each once.

Proof. Write k=2^s t with t odd. If t>1, take any prime divisor l of 2^t-1 (>1). Its multiplicative order ord_l(2) divides odd t. But no prime of odd order can divide a plus factor 2^r+1: -1 lies in the cyclic subgroup iff the order is even. So the product cannot equal 2^k-1. This uses no unproved Fermat or Mersenne primality assertion, and no primitive divisor theorem.

If k is a power of two, every plus factor dividing 2^k-1 has 2r|k, because ord_(2^r+1)(2)=2r: 2^r=-1 mod the modulus, and no smaller positive exponent gives 1 (exponents below r have 2^j<2^r+1, while r<=j<2r give -2^(j-r)). Thus r is a power of two less than k. The classical exact factorization 2^(2^s)-1=product_{j=0}^{s-1}(2^(2^j)+1) has pairwise coprime factors, since each Fermat number is two more than the product of all previous Fermat numbers. Every permitted factor must occur exactly once, regardless of its primality.

The chain order is therefore 1+sum(r_i+1)=k+s. For s>=2 the source's recognition theorem makes the s! orderings different rigid classes; none is self-converse since the letters are distinct. For s=1 the chain is C3 (one class, not trivial automorphism group). Examples: k=4 gives 15 at order6, 2 chains; k=8 gives 255 at order11, 6 chains; k=16 gives 65535 at order20, 24 chains. No interval chain has 31,63,127,511 at any order. This is a sharp carrier-specific obstruction complementing the unrestricted Fibonacci fan realization, not a proof of exact count rarity in all tournaments, and not an argument for five Fermat primes.

Peer [radix descendant tree](https://github.com/eliottcassidy2000/each-problem/commit/f97bfd363b00dcfcd75c2481dc84a27cda9b0d8d) is a parallel: changing the growth grammar changes which repunit numerals are physically accessible. Archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47), [product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8).
