# Reversible, computable and compositional are separate properties

[Archive source](https://github.com/eliottcassidy2000/math/commit/86d0f97e2f0d28293d38ef2daec920974414567b).

The value 42 is the least positive integer divisible by one prime of each Eisenstein type: the least inert, ramified and split primes are 2,3,7. It is far from unique; every multiple of 42 qualifies, and 78=2·3·13 qualifies without being a multiple of 42. A literal finer classification is this: a squarefree positive integer has all three types iff it is 3ab, with coprime squarefree a,b>1 whose prime factors are respectively 2 mod 3 and 1 mod 3. This separates the prime labels before taking the product.

There is no automatic complexity classification from those labels. Even the identity on n-bit strings, bijective and structure-preserving, takes Ω(n) bit operations if its output must be explicitly written. Conversely an irreversible operation can be a homomorphism with a cheap iteration rule: the parity map from integers to Z/2 respects addition and is idempotent after fixing representatives 0,1. Distinguish input recovery, information retained in every composition, and cost under a specified access/output model. The CRT is exact as a coordinate change; reduction of an unbounded integer to those coordinates is not.
