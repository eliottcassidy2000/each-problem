# Exact constant-antipodal-diameter and least-area radius for HN holes

2027-01-02. Read the complete actual [Pockets and holes at wheels and double roots, §37](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/pockets.tex), and Fermat's infimal-convolution slope identity plus Riemann's physical foot margins. This refines the radial geometry step only, not an independent replay of the HN proof or its classification.

Let d:S¹→(0,1] be the truncated distance along a ray to the closed dangerous set, lower semicontinuous with d(u)+d(−u)>1, as in §37. For an allowed Lipschitz slope L in chord distance, let h_L(u)=min_v{d(v)+L|u−v|}. This is the largest L-Lipschitz minorant of d. Fermat's two-angle identity computes the exact available opposite-radius sum from the pairs d(v),d(w), and Riemann obtains a finite sufficient L using physical cone/foot margins.

The following gives a canonical hole radius of **constant antipodal sum with no increase in the required Lipschitz slope**, and solves the minimum-area problem at that margin.

**Theorem.** Let g:S¹→(0,1] be L-Lipschitz, with g(u)+g(−u)≥c>1 for all u. Define the balanced clamp

    r(u)=min{g(u), max{c/2, c−g(−u)}}.

Then r is L-Lipschitz, 0<c−1≤r(u)≤g(u), and r(u)+r(−u)=c identically. It uniquely minimizes area among continuous positive radial functions R bounded by g with R(u)+R(−u)≥c everywhere. In particular it is also the unique minimizer among those having slope cap L. Its exact area is

    Area(H)=π c²/4 + ∫_{S¹} (c/2−g(u))_+² du,

where du is angular length. Thus the cost above the unconstrained circle is the square of the actual short-cap deficit, not just the minimum radius.

Proof. Feasibility makes the interval [c−g(−u),g(u)] nonempty and positive. The formula is precisely the closest point of this interval to c/2. Opposite directions exchange the roles of the caps, so their clamps sum to c. Pointwise min/max of L-Lipschitz functions remains L-Lipschitz. For any pair of feasible radii a,b, minimizing a²+b² under a≤g(u), b≤g(−u), a+b≥c, a,b>0 first uses a+b=c (reducing a positive component strictly reduces the norm unless sum is already c), and then minimizes the completed square 2(a−c/2)²+c²/2 on the interval above. Hence the unique minimum pair is the clamp. Integrate over the circle; continuity converts any distinct positive-radius competitor to strict area inequality on an open arc. For the displayed area, at most one cap in each antipodal pair can be below c/2. The two deviations of the clamped radii from c/2 are opposite, both of magnitude (c/2−min{g(u),g(−u)})_+. Pairing their square integrals yields the formula.

## Consequence for the actual slope threshold

Choose L with min_u[h_L(u)+h_L(−u)]>1 and a desired c strictly below that minimum with c>1. Take ε>0 smaller than both the uniform positive minimum of h_L and half the spare opposite-sum margin, and set g=h_L−ε. The clamp has exactly c as its sum, stays strictly below d (hence its closed radial disk misses F_T), is positive, has diameter≤2, and supplies the uniform exterior-opposite separation ≥c. This is a Jordan radial hole because r is continuous and positive. Its radial angle map has degree one. The slope is still L; requiring exact constant antipodal diameter or least area does not consume further regularity.

More generally among *all* L-Lipschitz radial functions under a given strict danger margin d−ε, h_L−ε is the largest allowable cap. The clamp is therefore the least-area feasible radius in the entire L-slope class at margin c. The condition c≤min(h_L+h_L∘antipode)−2ε is necessary and sufficient. The two-angle formula for the latter minimum, previously derived by Fermat, gives a complete one-parameter existence/area read.

This is NOT a convex constant-width theorem: opposite radial chords through the named x have length c, but support-function widths of the boundary need not be constant. Nor does the area optimization change the proof's classification or guarantee new uniform foot distances.

Three archive lenses:
- [finite rational-time bank](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c): separate exact feasibility, stability margin and read cost;
- [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd): use the same geometric coordinate in both opposite conditions;
- [value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): the joint physical one-sided deficit controls the correct price.
