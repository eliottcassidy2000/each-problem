# The actual full staircase antipode has a Tribonacci grammar — transfer 1146

Source opus:2026-03-22:S181, math commit bebb8572d03be3a68678209c6b6fe6b7cde8f200. The archive confuses the all-one vs all-zero pinned staircase convention and extrapolates 1+2^(n−2) from early terms. Here is the exact all-order rule, directly from Hamilton paths.

Fix backbone 1→2→…→n. The transitive tiling has every nonbackbone arc forward. Its antipodal (all-zero under this convention) tiling T_n has consecutive forward arcs and every other arc directed downwards: j→i for j≥i+2.

**Theorem.** Hamilton paths of T_n are in bijection with compositions of n having no adjacent parts both equal to 1. Their count h_n has generating function

    Σ_(n≥0) h_n z^n = (1−z²)/(1−z−z²−z³).

Thus h₀=h₁=h₂=1, h₃=3, h₄=5, h₅=9, h₆=17, h₇=31, and h_n=h_(n−1)+h_(n−2)+h_(n−3) for n≥3. The archived expression 1+2^(n−2) holds at n=3,4,5,6, but is strictly larger for every n≥7.

**Direct proof.** Break a Hamilton path at each downward step. Each maximal upward run is a consecutive integer interval in increasing order. The intervals partition [1,n]. Their order in the full path must be descending by interval location: if the next interval were higher, the connecting arc would have to be an upward consecutive edge, contradicting maximality of the upward run. Conversely concatenate the intervals of any composition in descending interval order, each internally increasing. The downward seam between adjacent intervals of lengths a,b has numerical difference a+b−1, so it is a valid downward arc exactly when a+b≥3. Precisely two adjacent singleton parts are forbidden. This proves the bijection without invoking the odd-cycle formula.

Let B=z²/(1−z) represent a part of size at least two. With an optional singleton at the start and after every larger part, the series is (1+z)/(1−B(1+z)), giving the theorem. More fully, marking every run by u gives (1+uz)/(1−u B(1+uz)), an exact joint register of Hamilton paths and number of downward seams (runs minus one on nonempty paths). The strict inequality against 1+2^(n−2) follows by checking n=7 and applying the Tribonacci recurrence; the sum of the three corresponding upper bounds is 3+7·2^(n−5)<1+2^(n−2) for n≥7.

## Odd cycles and arbitrary deletion cards
Every simple directed cycle starts at its smallest named vertex and moves upward consecutively until its first downward step. Because all earlier vertices on that run are already used, the downward step must return to the starting minimum to close the cycle. Thus directed simple cycles are exactly consecutive intervals of length ≥3, one per interval. The odd-cycle packing polynomial is therefore the interval-packing polynomial; marking its activity by λ gives series

    Σ_(n≥0) I_n(λ)z^n = 1/(1−z−λ z³/(1−z²)).

This immediately recovers the Hamilton generating function at λ=2, and keeps every packing order (there is no two-particle truncation).

Delete an arbitrary subset of vertices. In the remaining order, maximal consecutive surviving runs have lengths a₁,…,a_r. All cross-block arcs point from larger original labels to smaller labels, so the resulting board is exactly the ordinal sum of the smaller full-class boards in descending order, and its Hamilton count is ∏_i h_(a_i). For one deletion i the count is h_(i−1)h_(n−i). This is the entire physical deletion profile, not just a scalar mean.

For n≥4 the old outdegree scores have at most two repeated groups of size two (the boundary pairs), with others distinct. Any automorphism must preserve these groups and cannot swap a two-set because tournament automorphism groups have odd order. Hence Aut(T_n) is trivial, and the marked Hamilton-path tiling count of its class is exactly h_n. At n=3 the class is cyclic, Aut has order3, and the tiling count is 1. This settles the actual pinned convention and explains why counting the all-one transitive representative instead produced the mistaken constant 1 in the archive.

No statement about all class Hamilton maxima or the unrestricted Chan–Pak spectrum follows from this particular grammar.
