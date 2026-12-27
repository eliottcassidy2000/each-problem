# Balanced root slots: discard inessential crossings, then optimize the complete blocks

Use the [balanced five-sector ratio](https://github.com/eliottcassidy2000/each-problem/commit/bff63919a5c459008ea609cef289b02a73e83e7c). Write X for the balanced r×r crossing board, M for its positive permanent, \(w_i=r-i+1\), and \(d_j^-\) for inshore indegrees. A crossing is essential if it participates in some perfect matching.

## 1. Removing every inessential crossing cannot worsen the minimum

Stronger: fixing the inshore orientation, deleting all inessential crossings weakly decreases \(a_r/a_{r+1}\). It keeps M, and the split-double term \(r-|X|/r\) increases by exactly 1/r per deleted edge. To charge this, fix an inessential edge \(e=(i,j)\) and any perfect matching. Delete the matching edges \((i,w)\) and \((p,j)\), where \(w=M(i)\) and \(p=M^{-1}(j)\); insert e. This gives a partial matching of size r−1 with unmatched pair \((p,w)\) and exactly one inessential edge. It uniquely recovers the original perfect matching by deleting e and restoring those two edges. Its contribution \(w_p(1+d_w^-)\) is at least one. Hence each deleted crossing removes at least M weighted units from the partial-matching numerator, and these banks for distinct e are disjoint. Any residual partial matchings using several deleted edges only increase the saving. Dividing by rM proves the assertion. Strongness is preserved because a perfect matching still exists, so the last outshore vertex still has a crossing.

Equality for a fixed inshore orientation is possible with a deleted edge only if every associated unmatched row is the final outshore row and every associated unmatched column has indegree zero. Thus it must connect the row of a forced matching edge (to the unique zero-indegree inshore vertex) to the column of the forced matching edge at the final outshore row. Both forced edges are singleton components in the allowed-edge graph. At most one inessential arc can realize equality. Consequently a perturbation of a complete block board by acyclic cross-block arcs cannot improve it; a genuine improvement must change its allowed matching components.

## 2. The exact no-failed-completion class

Every size-(r−1) matching extends iff the graph is a disjoint union of complete balanced square blocks, after independently ordering rows and columns. To prove necessity, fix a perfect matching as diagonal and read each non-diagonal edge as i→j on its r matched names. Any simple directed path i→…→j together with the untouched diagonal edges is a size-(r−1) matching. Its unmatched pair can be filled only by j→i. Thus any edge has its reverse, and every length-two path has its closing edge; connected components are complete. Sufficiency follows by unique completion within the only deficient block. This characterizes the scope of the no-failed-completion optimization, not just a sufficient family.

For a size list s_b, the best row layout has consecutive blocks in transitive order. To see this, let \(\pi(i)\) be 1+d⁻ of the column matched to row i in a uniform perfect matching. Minimizing orientation into lighter weights gives a transitive I ordering, with contiguous rank intervals for tied weights inside each complete block. The conditional weighted term is the base \(\sum_i i(r+1-i)\) plus \(\tfrac12\mathbb E\sum_i (i-\pi(i))^2\). For these rank intervals the only term depending on row allocation is \(-2\sum_i i\,\mathbb E\pi(i)\). Rearrangement assigns increasing rows to the increasing block rank means; this precisely makes the blocks consecutive. Then the block's excess contribution is \(s(s^2-1)/12\). This also covers row layouts in which complete blocks were interleaved.

The exact ratio minimized over that class of crossing boards is thus the minimum over positive partitions \(\sum s_b=r\) of
\[
 2+\frac{(r+1)(r+2)}6+r-\frac{37}{12}+
 \frac1{12r}\sum_b s_b(s_b-6)^2 .
\]
For r≥15 the last numerator is exactly (0,7,14,15,10,5) for r mod 6. Indeed the shortest signed distance on the 6-cycle costs 7 per positive step and 5 per negative step. Each block of size s pays at least the distance to its residue (check the finitely many s≤8; s≥9 pays at least 81). Sum and use the triangle inequality. The shortest signed walk is realized by size-7 or size-5 blocks, and the rest can be filled by size-6 blocks for every r≥15. This recovers the independently reported six-block optimum and adds that neither interleaving rows nor adding any inessential arcs can improve it.

## 3. A contrasting essential perturbation

Remove exactly one crossing from the complete r×r board (r≥2). Put W=r(r+1)/2 and let w be the weight of the row of the missing entry. For the hole column the ratio B/M is W/(r−1); for every other column it is \(((r−2)W+w)/(r−1)^2\), by counting its only missing cell in the relevant minors. Thus the hole column takes smallest indegree in an optimizing orientation, and w=1 (hole in the last row) minimizes the remaining weighted sum. Substitution gives the optimized one-hole ratio
\[
 2+\frac{(r+1)^2}{4}+\frac{5-r}{4(r-1)}.
\]
These edges are allowed for r≥3, so this is an essential perturbation: it strictly improves the complete board at r≥6, ties at r=5, and cannot beat the large-size six-block construction by itself. The all-essential non-complete blocks are the remaining class for the sharp linear and constant terms. No result here realizes an arbitrary positive Hamilton count.

Archive comparisons: [precolored torus seam completion](https://github.com/eliottcassidy2000/math/commit/1b0c37248610d301872ac7af9af1c5ed5c4ae524) keeps the precise leftover labels; [the cubic palette's bipartite support](https://github.com/eliottcassidy2000/math/commit/3577ae1a1364037240a197178e0843b84de74acc) separates the span of a component from its missing integral witnesses; [Möbius–sinc block localization](https://github.com/eliottcassidy2000/math/commit/4305f7f27c55b5ae10ee497cfe7f253e445ec77a) distinguishes a local block cost from the aggregate.
