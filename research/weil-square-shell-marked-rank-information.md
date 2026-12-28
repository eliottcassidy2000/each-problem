# Marked versus scalar ranks in the square-shell sieve

Let n>=2 and c=n(n+1) if n is even, c=n(n+1)+1 if n odd. For an odd prime wheel W, use the uniform residue d modulo the product of its primes. At p consider the two-survival mask ([p∤c−d],[p∤c+d]); compose coordinatewise, retaining flank labels.

## Exact binary/ternary split and the information cost
If p|c the mask is 00 with probability 1/p and 11 otherwise; if p∤c the masks 01,10,11 have probabilities 1/p,1/p,1−2/p. These masks are mutually independent on the full CRT period. In particular at odd n the binary primes are exactly p=3 with n≡1 mod3, or p≡1 mod3 with n of multiplicative order 3 mod p. This follows from c=Phi_3(n), so the binary gate at 3 and the primitive cyclotomic gates are genuinely different from the primes in the even centers n(n+1).

Suppose only the local scalar ranks are initially read. If any rank is 0 the final mask is dead; if every rank is 2 its rank is 2. Otherwise with r>=1 rank-one gates and none zero, the unresolved orientations are r independent fair bits. The final rank is one iff all r agree, with exact probability 2^(1−r); otherwise it is zero.

The fixed-bank cost to decide mere nonzero rank is r binary sign reads for r>=2, zero for r<=1. Any strict subset of signs has an all-equal assignment compatible with a later conflict. With adaptive reading and fair signs, the exact optimum expected sign budget is 3−2^(2−r) for r>=2: read until the first conflict or all r signs have been read. For any decision tree, on an all-agree prefix every unqueried sign can change the result, hence this stopping rule is optimal. The probability of reaching successive reads is 1,1,1/2,1/4,... . Thus the binary-rank information omitted by a scalar sieve observer can cost r worst-case reads, but at most three on average.

Unconditionally over complete CRT periods, if S=prod_(p in W)(1−1/p) and T=prod_(p|c)(1−1/p)prod_(p not|c)(1−2/p), final ranks 0,1,2 have masses 1−2S+T, 2(S−T), T. The exact covariance is T−S². These identities cannot be transferred to an actual square interval without uniform discrepancy control: independent residue masks over a full period need not be independent on its short physical diagonal. This is a precise observer-cost result, not a proof of Legendre's conjecture or twin prime infinitude.
