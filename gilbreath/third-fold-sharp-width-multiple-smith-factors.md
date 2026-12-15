# Sharp simultaneous widths for several third-fold Smith factors

Use the weighted interval forest for a positive-real Gilbreath chamber through fold three. Let e₁≥⋯≥e_a denote its a largest p-adic Smith exponents; the number of half-gaps is m. The [one-factor width](https://github.com/eliottcassidy2000/math/blob/788f56ebfc50d185fc03c2d2838ca555e4e5fc19/research/gilbreath-third-fold-sharp-prime-power-torsion-width.md) extends as follows.

- For **odd p**, prescribed e_i≥k_i≥1 require and suffice at
  `m = 2 + Σ_i (2(p+1)k_i−1)`,
  where the prescribed powers are in decreasing order. Thus every odd-primary group has an exact additive minimum in the number of second-fold slots.
- For **p=2**, if all a factors must contain 2^k, the exact minimum is
  `2 + a·(m_min(2,k)−2)`,
  where m_min(2,1)=7 and m_min(2,k)=5k+1 for k≥2.

These formulas allow additional smaller Smith exponents in the lower bound; the extremizers have exactly the indicated nonunit p-parts. They are chamber-width statements, not unconditional prime attainability.

## Why different unmatched rows cannot share an arm

In the [weighted interval forest](https://github.com/eliottcassidy2000/math/blob/5d75c1a6ca27732a0503c4a60ea68414148c56c1/research/gilbreath-third-fold-smith-forest-sharp-prime-width.md), a nonempty row has at least two nonzero coefficients, by annihilating the positive magnitude witness. **Every column has degree at most two.** If one column interval met three nonempty disjoint row intervals in order, it would contain the middle row interval. That row would have at most one possible nonzero coefficient. This argument uses the actual interval incidence, not an arbitrary bipartite forest.

Take a minimum p-valuation matching M leaving exactly a rows unmatched. At each unmatched row pick two distinct forward edges, and continue each alternating arm through a matching edge at a matched column and then a forward edge at the next row. Every arm ends at an unmatched column. The forest forbids loops; at a matched column there is at most one incoming forward edge because its total degree is at most two. Similarly a matched row can be entered only along its unique matched edge. Thus all 2a arms are internally vertex-disjoint, except that the two from one source share that source. They can meet only at their unmatched terminal columns, with at most two arms per terminal.

Contract each arm to an edge in the bipartite graph from the a unmatched sources to the unmatched sinks. This graph has source degree two and sink degree at most two. Alternate its edges in two colors (paths or even cycles). Each color provides a disjoint set of a augmentations taking M to a full matching. If the last a Smith valuations sum to K, each color therefore pays net p-valuation at least K, by the determinantal-divisor formula. In particular the total of the forward-edge valuations over both colors is at least 2K.

## Lower bounds on consumed slots

Give a forward edge with valuation e a cost p^e in slots, and give every reverse matched edge cost at least one. For odd p, an arm with d forward edges thus consumes at least Σ(p^e+1)−1, and p^e+1≥(p+1)e, with equality only at e=1. The latter holds also at e=0, strictly. When both arms from a root meet their nominal lower cost, the two root coefficients have equal magnitude p. Either there is another nonzero coefficient in the root row (an extra slot outside our chosen arms), or the two root columns must have equal positive magnitude. In the latter case they cannot be directly adjacent: they would be identified into one column by a third-fold tie. At least one slot in the root interval is therefore uncharged. If either arm already exceeds its lower cost, charge one unit of that slack instead. This gives **one extra unit per source** beyond the combined arm floor; the charges are disjoint because root intervals and arm interiors are disjoint.

The resulting total is at least 2(p+1)K−a second-fold slots. Since m is this slot count plus two and K≥Σk_i, this gives the odd-prime formula.

For equal k at any p, each individual augmenting arm already has net cost at least k: it takes the size-(r−a) matching to size r−a+1, and that determinantal-divisor increment is at least k. Use the one-arm optimization F_p(k) from the single-factor proof. Each arm costs at least F_p(k)−1. When p=2 and k is even or k=1, an optimal ordered partition uses just equal parts, so the same extra-slot argument applies separately to each source; at odd k≥3 different initial parts can eliminate the seam charge. This yields exactly a copies of the single-factor minimum slot budget.

## Concatenate without wasting a separator

For each requested exponent use the optimal single-factor chamber, described as a first-fold row x that starts and ends at zero. Join these rows at a single shared zero. Multiply the positive second-fold magnitudes of each component by a positive integer scale chosen so that the two second-fold cells facing each join have **unequal** magnitudes. Scaling does not change the signed coefficient row weights; unequal facing magnitudes prevent the third-fold contraction from identifying two components' columns. The interval forest is therefore a disjoint union at the level relevant to Smith factors, even though the first-fold zero at the join is shared. Integrating the nonnegative joined row from a positive half-gap yields a genuine integral chamber. There is no extra separator slot between components.

For example, factors 3 and 9 require exactly 24 half-gaps: their single-factor widths are 9 and 17, and joining saves the two endpoint slots. For two factors each divisible by 8 the exact width is 30, not 32. The proof gives these exact minimums before any wheel or consecutive-prime requirement.
