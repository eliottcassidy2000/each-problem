# A Pascal ladder is a weighted divisor box, not a fixed-point tower

[Archive source](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5)

For d≥1 write L_d=2·3^d·7^{d(d+1)/2}. Its divisors have exponent addresses {0,1}×[0,d]×[0,d(d+1)/2], so the divisor count is (d+1)(d²+d+2). Complement pairs are fixed-point-free because the exponent at 2 is odd. Realize L_d as the number of independent decorations of a marked complete graph on labels 0,…,d: one binary mark at vertex 0, one ternary mark at each other vertex, and seven choices on each edge. Forgetting the last vertex has constant fiber 3·7^d for d≥2, with the edge address preserved. This gives an actual recursive structure behind the triangular exponent. It does not establish any further Kaprekar fixed point or a canonical dimension attached to an algebra.
