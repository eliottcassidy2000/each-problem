# The 987 factorization extends to pairwise coprime layers

[Opus S90br](https://github.com/eliottcassidy2000/math/commit/83059af07a85c68df8e53623a20a662485ecd695) writes 987=F(16)=3·7·47 by repeated doubling. Beyond this finite example, every layer in that doubling tower has disjoint prime support.

Let A_j=L(2^j), j≥1. The norm-signed trace doubling law gives A_1=3 and A_(j+1)=A_j²−2. Any odd divisor q of A_j sees the succeeding residues −2,2,2,… mod q. All layers are odd, so no two share a prime. Telescoping F(2n)=F(n)L(n) from F(2)=1 gives F(2^k)=∏_(j=1)^(k−1) A_j. Therefore, restricting to dyadic indices, every prime divisor of A_j first occurs at Fibonacci index 2^(j+1), and its valuation is constant at all later dyadic indices. This is an exact factor-source label that does not require knowing the prime factorization of any later layer.

In particular F(16) sees layers 3,7,47 and F(32) appends 2207, regardless of how that last layer factors. Coprimality gives at least k−1 distinct prime factors of F(2^k). It does not force any A_j to be prime. These arguments use a quadratic trace recursion. They do not transfer the archived physics or chemistry analogies to a theorem.
