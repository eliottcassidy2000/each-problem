# One-shallow-16-gate family: sharp all-height Gap×Debt lower bound

Archive [oracle S20](https://github.com/eliottcassidy2000/math/commit/f068cbcfb08c0b2835e77b951a29aadeb224d47a) recovers the S19 gap-debt target and requests the one-gate shallow case. Here exactly solve the family
V_{s,v}=([1,15]\{s})∪{v}, 1≤s≤15, v=16m, m≥1.
Debt counts all distinct unprotected endpoint values; gap ratio is longest closed good component length divided by 1/16. The exact infimum of their product is attained:
min =679/1716,
at s=6 and precisely v divisible by 27456. This proves strict loneliness (positive good interval) throughout this single-gate family, not for arbitrary lower-speed profiles.

## Exact component clipping

Let F_s be the closed good set for the fourteen lower speeds at the *fixed* threshold 1/16; it is a union of nonwrapping intervals [a,b] plus isolated points. Every endpoint has reduced denominator dividing 16w for some w≤15, so at v=16m its phase vx has denominator dividing w≤15. Thus vx mod1 is either zero or in [1/15,14/15], strictly between the gate's two cuts. No base endpoint is a gate boundary; it survives exactly when the phase is nonzero.

For a positive component [a,b], the gate's good intervals in scaled coordinate are [j+1/16,j+15/16]. The number intersecting [va,vb] is
C=⌊vb−1/16⌋−⌈va−15/16⌉+1 = ⌈vb⌉−⌊va⌋.
The equalities follow from the denominator restriction, including an integral endpoint. Every nonempty intersection has positive length (no boundary coincidence). So C≥v(b−a), equality iff both va,vb integral. Every such component has exactly two distinct unprotected endpoints. Isolated base points contribute one endpoint iff surviving. Writing μ_s=Leb(F_s) and D for the full debt, D≥2v μ_s, with equality iff every base endpoint has integral scaled coordinate. This is stronger than a generic asymptotic density estimate.

Let g_s be the longest base component. If v g_s≥2, the scaled interval contains a complete gate good interval; the longest physical gap is exactly 7/(8v), and the product is ≥28 μ_s. Equality holds exactly if v is divisible by the least common multiple of the base endpoint denominators and 16. This condition is attainable at arbitrarily large v.

## Finite base and short-height ledger

Merge the forbidden arcs of the fourteen base speeds on the common denominator L=5765760=16·lcm(1,...,15), strictly-overlapping intervals merged and touching endpoints retained. Table of 28 μ_s, skip order:
7/4,91/120,13/12,329/520,1691/1560,679/1716,1007/1144,7784/6435,18907/11440,380/429,3407/1872,426/715,3713/2640,2828/6435,1205/2288.
The unique least ratio is at skip 6. Its exact endpoint-denominator lcm (including 16) is 27456.

For v g_s<2 there are only 258 cases. Exact integer replay: for each component [a/L,b/L], put x=va,y=vb, θ=L/16, and test first, next and last gate interval indices ⌊x/L⌋,⌊x/L⌋+1,⌊y/L⌋. The maximum of the clipped lengths min(y,jL+L−θ)−max(x,jL+θ), zero if negative, yields max length in units 1/(vL). Any full intermediate interval has the same length as that next interval. Count all distinct base endpoints with v a mod L∈[θ,L−θ]; add the count of both families jL+θ,jL+L−θ within each component. No overlaps, no boundary coincidence, no repeated counts. All 258 products strictly exceed 679/1716 by exact integer cross multiplication. The smallest short product is 37/88 at (s,v)=(6,64). This finishes the exact all-height minimum and equality condition. The computed lcm 27456 ensures v g_6≥2, so every stated equality case is indeed attained.

The previous [one-spare ladder](https://github.com/eliottcassidy2000/each-problem/commit/b94a4fe552a45a7c1454406bf6743446b06e2b7c) had clipping in t rather than vt; here the crucial stronger fact is denominators of every lower-speed endpoint divide 16w with w<16. Once other speeds may exceed 15 that denominator restriction fails, and neither component-count lower bound nor sharp constant transports automatically.

Archive lenses: [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [named boundary tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [arc-count crossover](https://github.com/eliottcassidy2000/math/blob/478e52f6e4520b7a9dc3f04f4e123813e594f67e/05-knowledge/results/lrc14_arccount_crossover_opus_S168.out). Compare Gauss's signed residue margin: both exploit a denominator bound to force a strict distance from a physical cut, not merely a heuristic conserved product.
