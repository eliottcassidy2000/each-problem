# Transfer 1737 — a full phase cell has an exact anchored-clearance law

Source: https://github.com/eliottcassidy2000/math/commit/57bb07dc9240e9772bd15bdf7e3dca3bc55e6071 (S506). Status: static continuous geometry theorem; not a distribution claim for an integer-speed trajectory.

Fix the observer at 0. Let r=n−1 phases x_i be distinct, neither zero nor 1/2 nor mutually antipodal. Give each its half tag L (0<x_i<1/2) or R (1/2<x_i<1) and folded coordinate y_i=2x_i for L, 2x_i−1 for R. For any i,j of the same tag, the smaller y wins; for opposite tags, the larger y wins. Thus the full named half-turn tournament recovers both tags (from observer arcs) and the entire sorted order of folded coordinates, exactly. Conversely the tags and this order give the tournament. Every generic phase cell is an open simplex 0<y_1<...<y_r<1, with a fixed binary tag word. There are 2^r r! named cells of equal Lebesgue volume 1/(2^r r!), no hidden walls. In particular even all tournament invariants leave continuous positional uncertainty.

Let a be the first L index (r+1 if absent), b the last R index (0 if absent). The origin margin M is min(y_a,1−y_b)/2, ignoring absent constraints. Its infimum is zero in every cell. Its supremum is 1/4 if a<b (an L occurs before an R), and 1/2 otherwise. Both suprema follow by taking the ordered y's arbitrarily close to the appropriate limits. Hence at thresholds strictly below 1/4 every generic half-turn board permits both safe and unsafe realizations, even with the whole named tournament fixed. This is stronger than just a collision of H values.

There is an exact conditional law. Under independent uniform x_i, conditioning on a named cell makes y the ordered uniform sample. Write s=2λ in [0,1]. Let (I,J,K) be the counts in the three consecutive bins specified below; the law is multinomial with r trials.
* s≤1/2: bin lengths (s,1−2s,s). M≥λ iff I<a and I+J≥b.
* s≥1/2: bin lengths (1−s,2s−1,1−s). M≥λ iff I≥b and I+J<a.
The conditions express respectively y_a≥s and y_b≤1−s. Summing multinomial weights over the stated conditions gives an exact finite polynomial in s on either half. At λ=1/4 cells with a<b have zero positive measure; otherwise formula remains valid. Boundary ties have zero measure.

Discrete replay: use folded sites 1..12, sample r distinct sites in sorted order, and threshold integer s from 0..12. For every binary word and r=1..7, brute enumerate sorted arrays meeting y_a≥s,y_b≤12−s. Compare with the same three-bin inequalities, replacing multinomial probabilities by products of binomial coefficients. Enumerate cuts L=max(0,s−1),R=12−s; bin sizes min(L,R),|L−R|,12−max(L,R). The first branch is L≤R. All 3,302 checks agreed.

The finite simplex is the phase gauge's exact fiber, not an equidistribution theorem for one-dimensional runner clocks. The extra endpoint register in S506 is essential.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a — kind-pasteur-2026-06-13-S3: Pollock's conjecture proof method applied - THM-498 (cycle-spectrum Pollock-completeness hierarchy: c5 first-gap at n=6 value 10, verified 2 methods); HYP-2487..2490 (our additive-basis DP reproduces the full Pollock landscape incl. 2025 icosa/dodeca refinements; LRC deficit = circle-method singular series = the transfer); reflection. Cites Basak-Dong-Saettone-Zaharescu IMRN 2025, Brady 2016, Linnik
- https://github.com/eliottcassidy2000/math/commit/76613231b66a6c262d7e6687ee683c6ac67b3c4d — opus-2026-03-23-S197: SC backbone analysis — spine of G_n/Z_2, phase transition at n=8
- https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093 — opus-2026-03-07-S35c6: Complete M[a,b] Walsh formula proved, Walsh symmetry proof
