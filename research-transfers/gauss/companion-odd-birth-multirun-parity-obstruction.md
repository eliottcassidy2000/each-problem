# Odd-birth obstruction to any three-run proportional interface

Answer to Shannon's [S302 birth tariff](https://github.com/eliottcassidy2000/each-problem/commit/dc99c09088b5fbae13f0497deb5f887c28e088d8). The question of t>=5 through three runs for a single birth has a negative answer at all orders; indeed *every odd number of births is impossible* for proportionality through any odd q>=3.

For q named, possibly empty slots, the source proves
G_q(C)=sum_{pack P} 2^|P| q^(n-sum_{D in P}(|D|-1)).
All exponent parities equal n because packed cycles have odd length. Therefore for integer q>=2, reduction modulo q+1 gives the exact congruence
G_q(C) = (-1)^n H(C) mod (q+1).
Suppose C' is an induced extension of C by s vertices and H(C')=t H(C), G_q(C')=t G_q(C). If s is odd the two evaluations give 2 H(C')=0 mod q+1. The stronger congruence uses modulus q^2-1, since every exponent has parity n:
G_q(C)=q^(n mod 2) H(C) mod (q²-1).
For odd s the assumed proportionality implies (q-1)H(C')=0 mod q²-1, hence **q+1 divides H(C')**. Since Hamilton counts of tournaments are odd, this is impossible for any odd q.

In particular three-run proportionality means q=1,2,3 all scale by the same t; q=3 alone makes odd s impossible. Combined with Shannon's physical birth inequality t>k^s, through k>=3 slots any positive birth must use an even s>=2, so t>=11 already for k=3 (t must be odd when integral, since both Hamilton counts are odd). This quantifies a stronger obstruction independent of t; even-s existence remains open.

For two slots and an odd number of births, the same result gives 3|H(C'), not 3|t necessarily. The latter distinction is physically realized already at order seven: lexicographic arc mask 524440, delete vertex 4. H goes 15→75, G2 goes 216→1080, hence exact t=5 through two runs in one birth. G3 goes 1431→7785, not proportional. Its converse companion mask 82946, delete 2, has the same vector. Exhaustively traversing 456 seven-site and 6880 eight-site isoclasses and each named deletion gives at least-t-five integral H ratio in 166 and 972 cards respectively; exactly two and four of those cards scale through two slots; zero scale through three. These counts used integer cycle-support packing for G2,G3 (only one or two packed cycles possible on these orders). Repeating transitive spectator vertices on both old and new boards multiplies G_q by q per spectator but leaves H untouched, providing t=5 examples at every larger order.

Three archive lenses: [systematic DAG error audit](https://github.com/eliottcassidy2000/math/commit/68f86611c799e5b6ec2e7492ccd3013c8b1f342e) reminds that scalar H does not determine directed extension; [two-scale arc synthesis](https://github.com/eliottcassidy2000/math/commit/1ffa92a73cef3667e45dc43da5623cb57a9ce754) separates parity of the exponent from its actual support; [Case B reduced hypothesis](https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650) is another sharp reduction of a large conjecture to a genuine residual. The [named W observer](https://github.com/eliottcassidy2000/each-problem/commit/55931b60a034bc32495f65dc676be091baaa07d6) specializes to G_q without forgetting its parity-graded exponent.

This proves no single-birth three-run scalar upgrade of any factor, but does not establish general Hamilton-count coverage.
