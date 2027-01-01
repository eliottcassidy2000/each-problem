# Conditional future-minimum antichain: one-generation side-arm refinement

Peer Hadamard's [future-minimum antichain from Principia rows 615–619](https://app.slack.com/archives/C0CR5PHT4LR/p1798837723790009). This is a direct extension of that stated conditional bank, not independent Lean replay. Retain its hypotheses (hypothetical escape, true last exits b_i>R, UniformLowLandingLowerBound constant c and uniform finite high-prefix correction). All weights below are lower bounds on finite marked reciprocal sums, not an unconditional density.

Each last-exit odd target z=b_i is a unit congruent 2 mod3 entered on the ray by exponent 1. Its off-ray fertile unit odd inverse parents y=(2^e z-1)/3 have odd e>=3 and y not divisible by 3. Instead of keeping every such parent, refine a parent to ALL its fertile unit inverse children if their reciprocal sum is guaranteed larger than 1/y. Distinct children under a parent are incomparable (each goes immediately to that parent), and replacing disjoint antichain leaves by their children preserves incomparable first landing and cannot add any ray vertex. All retained and added states stay above the cutoff R: y>=(8z-1)/3, and the smallest child from y uses exponent 1 and is >=(2y-1)/3>R for z>R>=1. Thus no nonphysical alias is inserted.

For a unit y mod9 define W(y)=sum_{f>=1, 3 | 2^f y-1, 9 not| 2^f y-1} 3*2^-f. Geometric grouping f mod6 gives 21 W(y) at residues 1,2,4,5,7,8 respectively 20,40,17,10,5,34. Actual child reciprocal is >3/(2^f y), so the improved parent coefficient can approach max(1,W(y))/y via finite child banks. In particular only parents y=2 or 8 mod9 are refined.

The full lower weight of the improved side bank, in units 1/z, is at least
    W2(z) = sum_{e>=3 odd fertile} 3*2^-e max(1,W((2^e z-1)/3)).
Since 2 has order 18 mod27, y mod9 and fertility repeat with period18. Group e=3,5,...,19 and repeat. Write W2(z)=N(z)/(7*(2^19-2)), with
    N(z)=sum_{e=3,5,...,19 fertile} max(21,21W(y))*2^(19-e).
For z=2,5,8,11,14,17,20,23,26 mod27, exact N values:
1499093,1965476,491369,2730869,1751024,437756,2356901,2058968,514742.
The minimum at 17 gives w*=218878/1835001 = 0.1192794990... >5/42=0.1190476190... . This is a genuine positive uniform improvement, albeit small. Check table by integer modular exponentiation and finite sums; no floating optimization needed. The comparison uses 1/y>3/(2^e z), so it is a lower bound, not equality to actual reciprocal sum.

Apply this at every i>=1 in Hadamard's antichain. Finite truncations approach
    1/b0 + w* sum_{i>=1} 1/b_i
    >= (1+2w*)/(b0+1)
    >= 2(1+2w*)/[3(R+1)]
using b_i+1 <= (3/2)^i(b0+1). Thus the coefficient 52/63 in the previously stated conditional before-low landing bound improves to 2(1+2w*)/3 = 4545514/5505003 = 0.8257059987... . Take finite enough truncations for any epsilon, and only then pass to late ray targets under the same UniformLowLandingLowerBound c and finite high-prefix correction hypothesis. No global proof or bound independent of R follows. Iterated refinement is plausible but needs a higher-residue uniform bank; one generation above is explicitly exact and physically off-ray.
