# Transfer 881 — Primitive perfect-cuboid local survival at 2, 3, 7: exact infinite-precision densities

Source: https://github.com/eliottcassidy2000/math/commit/ea454f21f4d383dc13fdf52d8116426c1ac2eb9d (S90cs), finite mod-42 and mod-168 sieves. The finite residue squares are only the initial screen. We compute the full primitive p-adic measure at these primes without assuming independent four-square tests.

Write good(a,b,c) for the condition that all three pairwise square sums and the triple sum are squares, with at least one edge a p-adic unit. Haar measure is normalized on Z_p^3; densities below are unconditional measures of the primitive good subset.

For odd p=3 mod4, the probability P_h that U²+V² is a square modulo p^h on uniform U,V is
P_h=1/2+1/(2p^(2ceil(h/2))) for h>=1, and P_h=1 for h<=0. Proof: when at least one coordinate is a unit, the sum is nonzero modulo p and the F_(p²) norm has p+1 preimages of every nonzero residue. Precisely half those norm values are squares, each lifting by Hensel. If both coordinates vanish mod p, divide by p² and recur. Limit P_infinity=1/2. A zero value has zero measure and does not affect the limit.

At p=3 a primitive triple has exactly one unit since 1+1 is not a square mod3. Thus there are 6 primitive mod3 triples, all with two edges divisible by 3; their other square sums are automatic unit squares. The remaining diagonal requires the scaled two-edge norm to be square. At precision h>=1 the primitive measure is (6/27)P_(h-2); limit **1/9**.

At p=7 the nonzero squares are 1,2,4. Two nonzero squares can sum to a square only when equal, and three equal nonzero squares sum to a nonsquare. Therefore there are 18 axis triples and 36 with exactly two nonzero equal-square edges. In the second type all four sums are nonzero squares modulo 7 and every lift satisfies the conditions. In the axis type exactly the two-small-edge norm remains. The primitive finite measure is (36+18P_(h-2))/343; limit **45/343**. This gives genuine p-adic solutions, e.g. lifts of (1,1,0) over Z7, and nonzero edge lifts exist; not a global perfect cuboid.

At p=2 at most one edge is odd from pair mod4, and the others must be divisible by 4 from mod8. All sums containing the odd edge are then unit squares (1 mod8). Let P be the Haar probability U²+V² is a square over Z2. Both odd fail mod4; one odd requires the other divisible by4 (probability 1/4), both even rescale (probability 1/4). Thus P=1/4+P/4=1/3. Primitive measure is 3*(1/2)*(1/4)^2*(1/3)=**1/32**. The joint CRT/Haar primitive measure at {2,3,7} is their product 5/10976. Relative to the locally primitive universe divide by product(1-p^-3) if a conditional density is desired.

The exact remaining diagonal creates a recursive local compatibility register, analogous to Littlewood's split and inert Smith sectors. The product is positive, so these local tests by themselves cannot rule out any global integer cuboid. No claim of independence between the four diagonal constraints or a global density of perfect cuboids.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/3a23ffecba550afe2415e98fca95dcebac698422 — kind-pasteur-2026-03-20-S3: session close — overnight marathon complete
- https://github.com/eliottcassidy2000/math/commit/3eef6e8e70105283092f703a7316564360f31568 — opus-2026-07-03-S54: checkpoint - decomp hard-case resonance exploration script + session-state
- https://github.com/eliottcassidy2000/math/commit/81c3913665ff6e7ffb2659d7450b149e242f1cd3 — codex-2026-06-01-S505: explore LRC H recursion
