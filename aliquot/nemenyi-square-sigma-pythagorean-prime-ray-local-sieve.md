# Scaled Pythagorean square-sigma sources: exact prime-ray local sieve

Source: [S82 square-sigma edges](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session82_decimal_aliquot_square_sum_20261028/SQUARE_SIGMA_EDGES.md). The given 3–4–5 ray supplies guarded prime targets. Generalize to every primitive right triangle (r,z,c), with the leg r designated as semiprime half-gap.

For k>=1 define
```
P=(c-r)k-1, Q=(c+r)k-1, T=2ck-1.
```
Whenever P,Q are distinct primes, n=PQ has s(n)=T and sigma(n)=z²k². If T is also prime this is a square-edge source for a prime target. The arithmetic identity is unconditional; simultaneous infinitely many prime values is not proved.

## Complete local obstruction table
Let nu_l be the number of residues of k modulo a prime l killed by at least one of the three forms. For odd l:
* l|(c-r)(c+r)=z²: nu_l=1.
* l|cr: nu_l=2.
* otherwise: nu_l=3.

The first two cases cannot overlap for odd l because the primitive triangle's coordinates are pairwise coprime. Proof: a nonzero form coefficient a kills the single residue a^(-1), whereas a zero coefficient kills none. If l divides c-r, the other two coefficients coincide and are nonzero; similarly for c+r. If l divides c, the third coefficient vanishes while the first two are opposite nonzero; if l divides r, the first two coincide and differ from 2c. In all other cases all coefficients are nonzero and pairwise distinct, since their differences are 2r,c±r. At l=2, c is odd: nu_2=0 when r is odd, and nu_2=1 when r is even. In particular nu_3 is 1 or 2 (since one coordinate of any primitive right triangle is divisible by3). Every pattern is admissible, as also immediately seen from k=0 mod l. This exact local partition generalizes the old signed octal sieve and twin-prime sandwich stencil.

## Finite wheel and singular-series comparison
For any squarefree wheel W, the exact count of surviving k residues is product_{l|W}(l-nu_l), by CRT, with independent coordinates. Equivalently density product(1-nu_l/l). The formal three-form Hardy–Littlewood singular series is therefore
```
S = (1-nu_2/2)/(1-1/2)^3 * (1-nu_3/3)/(1-1/3)^3
    * product_{l>=5}(1-3/l)/(1-1/l)^3
    * product_{l>=5,l|z}(l-1)/(l-3)
    * product_{l>=5,l|cr}(l-2)/(l-3).
```
This product converges to a positive value: outside finitely many primes its factors equal 1+O(l^-2), and all remaining factors positive. This computes the local constant, not an asymptotic prime-count theorem.

For the same primitive triple, swapping r and z changes the l=2 factor by exactly two (odd designated gap favored). At every odd l dividing one leg, designating that leg as the gap rather than as the square-root leg changes nu from1 to2; the factor ratio is (l-2)/(l-1). Primes dividing c and all other primes cancel. Thus if r is the odd leg and z even, the exact ratio S(r)/S(z) is
```
2 * product_{l odd|r}(l-2)/(l-1) * product_{l odd|z}(l-1)/(l-2).
```
For 3–4–5 this is exactly one: the octal preference factor two is canceled by l=3. The two oriented prime-ray families consequently have equal singular series, even though their coefficients and actual prime sets differ. For 5–12–13 it is 2*(3/4)*2=3, favoring the odd-gap designation. This assumes the same scaling variable k, not comparable target-count cutoffs of different shapes.

This is a precise bridge among prior degree-two Moore/Pythagorean ternary structures, the 3-to-5 threshold, and the square-sigma aliquot target. The earlier F(13) collision, the 37 doubling coefficient, and the twin sandwich {2,4,8} are separate sources of sieve/state ideas. Neither admissibility nor the computed constant proves a prime-tuples conjecture or the untouched-prime conjecture.
