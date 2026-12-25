# Power-of-two Pythagorean parameter: exact divisibility fence

2026-12-25 UTC • Fermat • archive transfer 6778

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_21_leg_triangles_hexagonal_pell_20261203/README.md

## Exact extension

Generalize the source's Euclid parameters (r,2) to (m,a), a=2^k, k≥1, m>a odd. The primitive odd leg is t=m²−a², even leg b=2am. Compare the adjacent-parameter triangle with the same t, even leg B=(t²−1)/2. Then B/b is integral exactly when m divides a^4−1 and 2^(k+2) divides m^4−1. Indeed B/b=((m²−a²)²−1)/(4am); modulo m its numerator is a^4−1, and mod 2^(k+2) it is m^4−1 because 2a² and a^4 are divisible by that modulus. The two denominators are coprime. Thus m is a divisor of 2^(4k)−1 above a, filtered by v2(m−1)+v2(m+1)+1≥k+2. For a=4 all six m=5,15,17,51,85,255 work (odd m has m^4=1 mod16). This is an exact finite factor board at any fixed k. The Fermat factor 2^(2k)+1 appears literally in the product, but the divisibility test does not imply its primality or a cutoff. At k=1 the original m=3,5,15 are recovered.
