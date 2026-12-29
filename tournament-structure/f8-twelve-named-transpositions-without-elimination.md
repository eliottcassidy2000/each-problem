# Twelve explicit second-baseline transpositions at q=8, by a cubic decoder

Use the [two-baseline setup](https://github.com/eliottcassidy2000/each-problem/commit/00002f099231eeb4b6e3c69f8cb7170c8fccd3b3). The affine XOR bank and the identity transposition bank together have rank 37 on the 49-bit plaquette quotient. Work in F₈ with a³+a+1=0 and baseline columns y=ax. Here are exactly twelve additional physical row swaps, with no elimination needed to select them:

- seven swaps (0,a^(f+3)), f=0,…,6;
- three swaps (a^(f+2),a^(f−3)), f=4,5,6;
- two swaps (a^f,a^(f−1)), f=5,6.

Exponents are mod 7. In binary polynomial labels a=2 the list is (0,3),(0,6),(0,7),(0,5),(0,1),(0,2),(0,4),(5,2),(1,4),(2,3),(7,6),(5,7).

## Physical meaning

To prove injectivity, let every read vanish and pin row and column zero. The identity swaps make M symmetric and its diagonal zero. On the product fiber x y=t², t=a^f, let v_(f,j) be the bit at the unordered pair {t a^j,t a^(−j)}, j=0,1,2,3. The j=0 bit is zero. The seven root swaps kill each j=3 bit, since x=a^(f+3) satisfies ax²=t². Once those slope-a diagonal entries vanish, the swap of rows a^(f+i) and a^(f−1−i) gives v_(f,i)+v_(f,i+1) for i=0,1,2. The three i=2 swaps therefore kill v_(f,2) for f=4,5,6 and the two i=0 swaps kill v_(f,1) for f=5,6.

## Cubic interpolation on the remaining fibers

Put X_f=7 v_(f,1)+3 v_(f,2) in binary field labels: 7=a+a^(−1), 3=a²+a^(−2). For f<4 this lies in W={0,7,3,4}; at f=4 it lies in {0,7}; the others vanish. From the affine bank's disjoint-binary-support monomials, use just x, x²y, x³. On a symmetric pair the three evaluations are t s, t³s and t³s⁴ respectively, where s=a^j+a^(−j); for the last identity use 3≡−4 mod 7. The v bits are binary. Thus the three vanished reads are Σ t X_f=Σ t³ X_f=Σ t³ X_f⁴=0. Squaring the last gives Σ t⁶ X_f=0.

The polynomial P(z)=Σ_(f=0)^4 X_f z^f therefore vanishes at a,a³,a⁶. Their monic cubic is 3+3z+4z²+z³ in field labels, so P=(c+d z)(3+3z+4z²+z³). Here d∈{0,7}. If d=7, its first two coefficients differ by 3·7=2, outside W, impossible. If d=0, membership of c,3c,4c in W forces c=0: the candidates after imposing 3c∈W are {0,1,4,5}; after 4c∈W they are {0,1}; c∈W leaves only zero. Since 7 and 3 are linearly independent over F₂, all remaining bits vanish.

This selects the last twelve reads by a named cubic certificate, not greedy rank elimination. An independent bitset check gave affine rank 19, affine plus identity rank 37, and rank 49 after the listed twelve rectangles. It makes no claim about a canonical choice for larger q.
