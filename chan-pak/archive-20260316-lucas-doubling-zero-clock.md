# The Lucas doubling clock survives a composite rung

[Archive source](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41).

For m=2^r with r≥1, set N=L_m. Fibonacci doubling F_(2m)=F_m L_m implies the first zero index modulo N divides 2m. All proper divisors of 2m are at most m, and 0<F_j≤F_m<L_m for 1≤j≤m. Thus the first zero index is exactly 2m, without assuming N prime. The numerical chain 3,7,47,2207 runs through Lucas indices 2,4,8,16; the next term 4870847=1087·4481 is composite, but its first zero is still index 64.

The full state period is exactly 4m. For the Fibonacci matrix M, Cayley–Hamilton applied to M^m gives (M^m)²−L_m M^m+I=0 because m is even. Thus M^(2m)=−I mod N, so the restart unit at the first zero is −1, not +1, and N≥3. This derives the period/entry ratio from the literal matrix identity, not just a quadratic-character label or a prime-only argument.
