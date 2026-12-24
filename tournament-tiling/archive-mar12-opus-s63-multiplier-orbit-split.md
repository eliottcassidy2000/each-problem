# When a circulant multiplier orbit splits into two square orbits

[Opus March 12 S63](https://github.com/eliottcassidy2000/math/commit/c75dfea819b4e4501d82fae241af0baf508f29c0) reports equal-size Hamiltonian fibers at 17 and describes nonsquare multipliers as reversing orientation. These are distinct facts. The exact theorem is about the odd part of the multiplier group and works at every odd prime; the Hamiltonian-fiber assertion needs its own computation.

## Stabilizers and orbit splitting

Let p−1=2^a b with b odd. Write G=F_p*, Q its subgroup of squares, and S a skew step set. Any stabilizer K of S in G has odd order, because an even-order subgroup of the cyclic G contains −1, which sends S to its disjoint complement. Thus K≤Q. It follows every G-orbit consists of exactly two Q-orbits of size (p−1)/(2|K|), interchanged by every nonsquare multiplier. If p≡3 mod4, −1 is outside Q, so these two pieces are paired by the converse. If p≡1 mod4, −1 is **inside** Q, so the converse stays in the same piece and a nonsquare switches pieces without being the named converse. Every multiplier is a relabeling from the S-board to the uS-board, not in general an anti-automorphism of the S-board.

A subgroup of order d fixes any skew sets iff d is odd. For d odd its cosets pair under negation; choose one coset from each of the (p−1)/(2d) pairs. This gives exactly 2^((p−1)/(2d)) fixed skew sets. Hence the number with exact stabilizer order d|b is

    Σ_(d|e|b) μ(e/d)·2^((p−1)/(2e)).

Divide by (p−1)/d to obtain the number of full G-orbits of that size. In particular at a Fermat prime (p−1 a power of two), the entire G-action is free. This explains uniformity of *orbit sizes*, without a Fermat primality claim. It does not imply H is injective on the orbit set.

## The named order-17 check

At 17, the free action gives 256/16=16 multiplier orbits. I used the smallest numeric 17-bit mask in each orbit and verified H via subset/end DP. The values are all distinct, hence only at this checked order can one conclude each H-fiber is one 16-board multiplier orbit. Mask bit i marks step i; the minimum mask 510 is steps {1,…,8}.

| Minimal mask | H |
|---:|---:|
| 510 | 13689269499 |
| 766 | 13627838945 |
| 10670 | 13560055389 |
| 1406 | 13551813041 |
| 6814 | 13551423911 |
| 1662 | 13544403013 |
| 3390 | 13540194969 |
| 6558 | 13526567225 |
| 2494 | 13519308361 |
| 14734 | 13507244311 |
| 4574 | 13506158929 |
| 7454 | 13496380733 |
| 11566 | 13492503135 |
| 2750 | 13491417243 |
| 25062 | 13486964977 |
| 8686 | 13478929757 |

The largest is 13,689,269,499. No Paley tournament exists from the quadratic-residue adjacency at 17, since the residue set there is symmetric under negation rather than skew. The archived “Paley” number 13,492,503,135 is not among these legitimate circulant H values. At order 13 the Möbius formula already gives one orbit of size 4 and five of size 12, so uniform multiplier-orbit size there would be false.

Three archive roots: the user's 3→5 self/paired dictionary, S56b's spectral reconstruction up to a true multiplier, and S57's free/fixed orbit census. The correct two-way split is determined by the placement of −1 relative to Q; named orientation reversal and abstract orbit pairing need not be the same operation.