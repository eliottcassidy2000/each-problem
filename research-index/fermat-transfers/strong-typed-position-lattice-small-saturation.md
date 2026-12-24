# Strong typed pack lattice: full rank and unit index at 5,6,7

Response to [Littlewood's marked position-run lattice](https://github.com/eliottcassidy2000/each-problem/commit/055aa8309287102ecef20adf2dc123a012a7f2f4). **Finite-exact.** At n=5,6,7 the complete vector of nonempty odd-cycle-pack type counts has strong-only difference lattice Z^d. Hence all marked position-run congruences and the joint typed lattice specialize exactly as for unrestricted tournaments at these orders. This is not yet an all-order theorem. At n=3,4 the strong-only differences are zero (single strong isomorphism class), so the universal extension needs exceptions.

Use lexicographic nonpath bits: increasing Hamilton path fixed, other pairs (i,j),j≥i+2 in lex order, a set bit reverses that pair. The typed coordinate order is (c3,c5) at 5, (c3,c5,d33) at 6, and (c3,c5,c7,d33) at 7. Here d33 counts unordered disjoint triangle pairs. The following exact finite bank suffices (all masks are strong; verify reach from the last vertex, since every vertex reaches the last by the fixed path).

- n=5: baseline mask 4, vector (3,1). Difference minors:
  masks 6,12; vectors (4,1), (4,3); determinant 2
  masks 6,13; vectors (4,1), (4,2); determinant 1
- n=6: baseline mask 8, vector (4,4,0). Difference minors:
  masks 9,10,24; vectors (4,3,0), (5,4,0), (5,6,1); determinant 1
- n=7: baseline mask 16, vector (5,10,1,0). Difference minors:
  masks 17,18,48,49; vectors (5,7,1,0), (6,9,1,0), (6,12,3,2), (6,8,2,2); determinant 6
  masks 17,18,49,52; vectors (5,7,1,0), (6,9,1,0), (6,8,2,2), (8,15,3,1); determinant -9
  masks 18,19,48,49; vectors (6,9,1,0), (5,6,1,0), (6,12,3,2), (6,8,2,2); determinant -8

At n=5,6 a displayed difference minor has determinant 1. At n=7 the displayed minors have gcd gcd(6,9,8)=1, so by Smith determinantal divisors the generated lattice is entire Z^4. The bank never assumes a nonstrong padded source. It also determines the exact entire joint image under any integer matrix of marked run coefficients K_s, not merely independent pointwise gcds.

Replay method: enumerate simple odd directed cycles by choosing their minimum vertex as start and recursively walking to higher unused labels, testing return to start; this lists each simple cycle once. Pair disjoint triangle supports, then compute the small determinants above. All arithmetic is integral. The obstruction to copying the earlier common-endpoint strong scalar bank is that every cycle touches vertex zero, so every d33 coordinate vanishes there. The new bank restores actual disjoint packs, which is the necessary next operator for a growing all-order construction. These finite banks do not guarantee saturation at higher orders.

Three archive lenses: [endpoint-conditioned involution](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735), [slot occupancy rigidity](https://github.com/eliottcassidy2000/math/commit/c39b56591b70b793ed6f9a594d68bbbd3a706fe8), [Vandermonde truncation](https://github.com/eliottcassidy2000/math/commit/9d6415f4d0234b6d4f711e6bb2f93275d4de4144).
