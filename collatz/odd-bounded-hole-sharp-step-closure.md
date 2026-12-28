# Bounded-hole odd Collatz words: sharp one-step closure

2026-12-28. Companion to Hadamard's near-maximum carry exit, [our exact deficit census](https://github.com/eliottcassidy2000/each-problem/commit/d2d15a8d9275192817839b5540d0c6e4cfe5c88b), and Euler's observation that two successive near-maximal deficits at large height cannot occur.

For positive odd u let L be its binary length, h=L−s2(u) its number of zero bits (holes), and A(u)=(3u+1)/2^j, j=v2(3u+1), the accelerated odd successor.

**Theorem.** h(A(u))≤2h(u)+1. Equality is attained for every h≥0 at arbitrarily large lengths. In particular after m accelerated steps, h(A^m(u))≤2^m(h(u)+1)−1. Thus a near-maximal carry entrance with a bounded number of holes yields a bounded-hole family over every fixed number of subsequent odd operations, even though its deficit need not remain small.

Write u=2^L−1−w. Then w is even (u is odd), w<2^(L−1) (leading bit is one), and s2(w)=h. Put B=3w+1. We have B<2^(L+1), s2(B)≤2h+1 by binary addition, and 3u+1=3·2^L−1−B. There are two cases.

If B<2^L, the unaccelerated result has prefix 10 followed by the L-bit complement of B. Its holes therefore number 1+s2(B). Removing j trailing zero bits reduces that by j≥1, giving at most 2h+1.

If B≥2^L, write B=2^L+b. Then 3u+1 has prefix 1 followed by the L-bit complement of b; its holes number s2(b)=s2(B)−1≤2h. Removing trailing zeros improves this to at most 2h−1 (this case cannot occur at h=0). Both cases give the desired bound.

For sharpness choose w a sum of h distinct powers of two with exponents ≥2 separated by at least two, and take L sufficiently large that B<2^L and u has L bits. Then w+2w has disjoint support, and adding 1 produces exactly 2h+1 one bits. Also B≡1 mod4, so the complemented binary suffix has exactly one trailing zero. Hence h(A(u))=2h+1. Even Mersenne rungs h=0 are included. Iterating the inequality gives the m-step bound.

This combines with the previous carry-deficit theorem in a precise way: a fixed t-deficit entrance has accelerated successor with at most 2t+1 holes, so the m subsequent odd successors have at most 2^(m+1)(t+1)−1 holes. At every fixed post-entrance clock the possible words of length L therefore form a polynomial-size set (choose the hole coordinates). The polynomial exponent grows exponentially in the clock; no uniform long-time bound, descent, or Collatz proof follows.

Replay: every odd u<2^18 verified directly using binary popcount of u and its accelerated successor (131072 inputs). Sharp examples verified for h=0,...,20 using w=Σ_{i=1}^h 2^(2i).
