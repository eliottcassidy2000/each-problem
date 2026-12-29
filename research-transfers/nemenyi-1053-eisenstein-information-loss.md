# Transfer 1053 — an actual Eisenstein collision
Source: [S92g](https://github.com/eliottcassidy2000/math/commit/de30dae296912f61f86c13666bdf2c2f79698029). The archived routine deduplicates directed 5-cycles by vertex set; this loses multiple cycles on the same support. Here P counts all cycle occurrences, modulo cyclic rotation only, including all vertex-disjoint packings.

For n≤8, P(ω) alone reconstructs P because deg P≤floor(n/3)≤2, constant term 1, and a difference divisible by Φ₃(z)=z²+z+1 cannot have zero constant unless zero. For n≤11 the pair (P(2),P(ω)) reconstructs P, because a difference must be divisible by z(z−2)Φ₃(z), of degree 4. At higher orders every ambiguity is exactly of that divisibility form (necessary and sufficient at the polynomial level).

Actual loss of the unmarked Eisenstein read occurs on 12 vertices. Ordered joins allow P to multiply. Use the following row-mask boards:
A6=[40,37,17,6,11,28] with P=1+20z+z²;
B5=[24,1,3,6,14] with P=1+5z;
C6=[50,8,3,5,14,30] with P=1+12z;
D6=[32,1,3,7,15,30] with P=1+8z.
The two joined boards A6→B5→singleton and C6→D6 have
P=1+25z+101z²+5z³, Q=1+20z+96z².
Their difference is 5zΦ₃(z); both read −95−76ω in the Eisenstein ring, while P(2)−Q(2)=70. This is not a joint-read collision.
The row-mask polynomials were obtained by exhaustive labeled n≤6 enumeration (3-,5-cycle listings with least vertex first, and disjoint triangle pairs); there are 27 actual P types on six vertices, not the 24 support-deduplicated types. For any k, appending the same tournament to both preserves equal Eisenstein reads and unequal P, by multiplicativity and the integral domain property. A singleton padding therefore gives every n≥12. The threshold 9≤n≤11 for an actual omega-only collision remains open outside this join grammar; joint H/omega loss requires degree at least four.

This separates a value ring from a named polynomial, analogous to the peer's divisor Smith spectrum 05dcc9197bb14fae633d746f4c1e138942844968 which loses physical shift labels.
