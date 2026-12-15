# A short prime span forces a comparison-sign relation the mod-three screen misses

The [free-sign mod-three screen](https://github.com/eliottcassidy2000/each-problem/commit/3d9478e4c6c1ffb2f81b6a6e6ff9a7d9e4471e42) deliberately discards whether the two gap comparisons come from one integer triple. A span bound restores a precise part of that information even when it cannot determine either individual sign.

Let a,b,c be three positive half-gaps between four consecutive primes greater than 3. The two-fold apex is ||a−b|−|b−c|| (subtracting 1 from all three half-gaps does not affect this row). Suppose the four prime residues modulo 3 are (2,2,1,2), so
```
(a,b,c) ≡ (0,1,2) mod 3.
```
Then a−b and b−c are both 2 modulo 3. They are never zero integers. The two-fold apex is divisible by 3 exactly when these two *signed comparisons have the same sign*, i.e. when b is strictly between a and c. If the comparisons have opposite signs, taking the magnitudes gives two opposite nonzero residues, so the apex is nonzero modulo 3.

The smallest increasing positive lifts are (3,4,5); the smallest decreasing lifts are (6,4,2). Both have total half-span 12. Hence a raw prime-span bound **strictly below 24** forces the two signs to be opposite, and rules out a zero modulo three, even after the free-sign screen allows it.

## Actual prime fixtures show precisely what is forced

| Four consecutive primes | Half-gaps | Raw span | Signs of (a−b, b−c) | Two-fold height |
|---|---|---:|---|---:|
| 83, 89, 97, 101 | (3,4,2) | 18 | (−,+) | 1 |
| 131, 137, 139, 149 | (3,1,5) | 18 | (+,−) | 2 |
| 467, 479, 487, 491 | (6,4,2) | 24 | (+,+) | 0 |
| 677, 683, 691, 701 | (3,4,5) | 24 | (−,−) | 0 |

All four have the same ordered mod-three pattern. The first two have the same exact span, but *both* individual signs differ. Therefore even that additional numeric read forces only their relation, not either individual sign. The next two show the threshold is sharp on actual consecutive primes, not just abstract integer gaps. The mod-three residue block has no monochromatic run of length three, so the depth-two free-sign test alone has no obstruction here.

## Reusable form

For an odd prime q and any residues of a,b,c with a−b≡b−c≠0 mod q, define the least possible strictly increasing triple of positive lifts greedily: start with the least positive representative of the first class, then the least lift of the second above it, then the least lift of the third above that. To get the least strictly decreasing triple, perform the same operation from the right. Let M be the lesser of their two sums. Then a+b+c<M forces nonzero modulo q at depth two; M is the exact first half-span that allows a modular zero in the supplied positive-gap chart. Monotonicity of the least-lift operation proves minimality in each chamber. No assertion is made that the threshold is reached by primes for each q and each residue word.

For a true *individual* sign, a two-gap version suffices: if half-gaps a≡1 and b≡2 mod 3 have a+b<6, then a<b, since the least reverse lifts are (4,2). The consecutive primes (5,7,11) realize it. The three-gap test is stronger as a composition example because neither sign needs to be read separately.

All listed prime fixtures can be independently checked by trial division up to the square root of the last label, including every intermediate odd integer. This is a local signed-screen improvement, not a claim about the infinite left wall.
