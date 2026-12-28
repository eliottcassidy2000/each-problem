# Quadratic chain compression: exact multi-step fibers

[Source S90cb](https://github.com/eliottcassidy2000/math/commit/6aaeba7387114d09c61ef7046e8c016f372621a0) claims one lost bit per quadratic step. On positive integers the three listed quadratic maps are injective (strict monotonicity); the assertion is not an explanation of prime-chain failure. Over finite fields real many-to-one fibers are measurable. Here is the complete deck, extending the preceding orbit law.

Let f(x)=x²−2 over F_p for odd prime p, r≥1, and for N=p−1,p+1 put g_N=gcd(2^r,N), h_N=N/g_N. The size of f^r inverse fiber of target x is:
- x=2: (g_(p−1)+g_(p+1))/2.
- x=−2: 2^(r−1) if either h_N is even, 0 otherwise.
- For each torus of order N: exactly (h_N−1−1_(2|h_N))/2 other targets have fiber g_N, with all remaining targets absent.

Proof: represent x=z+z^(-1) in the split or norm-one torus, identifying inverses. f^r sends w to w^(2^r)+w^(-2^r). For z≠±1 the fiber exists iff z is in the power image; solutions to w^(2^r)=z and z^(-1) are disjoint and pair by inversion, leaving g_N. The image has size h_N, with singleton 1 and possibly −1, so the count follows. At z=1 in either torus there are g_N preimages including both fixed points under inversion (±1), giving (g_N+2)/2; subtract the duplicate two targets-in-domain ±2 across the tori. At z=−1, the power equation holds iff h_N even, hence v2(N)>r. For r≥1 at most one of p±1 has this property, and its 2^r preimages pair freely. This proves the stated deck.

Under uniform input, exact information loss in bits is sum over positive fibers (size/p) log₂(size), not r. Insert the deck above; as r grows it stabilizes once r reaches max(v2(p−1),v2(p+1)). The total loss is bounded by log₂p. The same formulas hold for 2x²−1 by the affine scaling y=2x. Replay: 340 complete histogram comparisons, all odd primes through 149 and r=1..10. Thus even on the proper finite domain the sign-bit slogan overcharges repeated inverses; it is not a prime-factor mechanism.

This exact register is complementary to the prime-factor clocks and to the marked set of states in the team’s Collatz reverse compiler. No ordinary Collatz or Fermat finiteness inference.